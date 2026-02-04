# 10 — OFFLINE-FIRST ARCHITECTURE

## 10.1 WatermelonDB Setup

```typescript
// services/sync/watermelonSetup.ts
import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { schema } from './schema';
import { migrations } from './migrations';
import KYCSession from './models/KYCSession';
import Document from './models/Document';
import QuestionnaireResponse from './models/QuestionnaireResponse';

const adapter = new SQLiteAdapter({
  schema,
  migrations,
  jsi: true,          // Use JSI for performance
  onSetUpError: error => {
    console.error('WatermelonDB setup error:', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: [KYCSession, Document, QuestionnaireResponse],
});
```

### Schema
```typescript
// services/sync/schema.ts
import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'kyc_sessions',
      columns: [
        { name: 'server_id', type: 'string', isOptional: true },
        { name: 'session_code', type: 'string', isOptional: true },
        { name: 'agent_id', type: 'string' },
        { name: 'investor_name', type: 'string' },
        { name: 'investor_phone', type: 'string' },
        { name: 'investor_email', type: 'string', isOptional: true },
        { name: 'investor_dob', type: 'string', isOptional: true },
        { name: 'investor_pan', type: 'string', isOptional: true },
        { name: 'investor_address', type: 'string', isOptional: true },
        { name: 'investor_city', type: 'string', isOptional: true },
        { name: 'investor_state', type: 'string', isOptional: true },
        { name: 'investor_pincode', type: 'string', isOptional: true },
        { name: 'status', type: 'string' },
        { name: 'current_step', type: 'number' },
        { name: 'gps_latitude', type: 'number', isOptional: true },
        { name: 'gps_longitude', type: 'number', isOptional: true },
        { name: 'suitability_score', type: 'number', isOptional: true },
        { name: 'liveness_passed', type: 'boolean', isOptional: true },
        { name: 'face_match_passed', type: 'boolean', isOptional: true },
        { name: 'consent_given', type: 'boolean' },
        { name: 'is_synced', type: 'boolean' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'documents',
      columns: [
        { name: 'server_id', type: 'string', isOptional: true },
        { name: 'session_id', type: 'string', isIndexed: true },
        { name: 'document_type', type: 'string' },
        { name: 'local_uri', type: 'string' },
        { name: 's3_key', type: 'string', isOptional: true },
        { name: 'ocr_raw_text', type: 'string', isOptional: true },
        { name: 'ocr_structured', type: 'string', isOptional: true }, // JSON string
        { name: 'ocr_confidence', type: 'number', isOptional: true },
        { name: 'agent_verified', type: 'boolean' },
        { name: 'is_uploaded', type: 'boolean' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'questionnaire_responses',
      columns: [
        { name: 'session_id', type: 'string', isIndexed: true },
        { name: 'question_id', type: 'string' },
        { name: 'domain', type: 'string' },
        { name: 'answer_value', type: 'string' },
        { name: 'score', type: 'number' },
        { name: 'created_at', type: 'number' },
      ],
    }),
  ],
});
```

## 10.2 Sync Protocol

```typescript
// services/sync/syncEngine.ts
import { synchronize } from '@nozbe/watermelondb/sync';
import { database } from './watermelonSetup';
import api from '../api/client';

export async function syncWithServer() {
  await synchronize({
    database,
    pullChanges: async ({ lastPulledAt }) => {
      const response = await api.post('/sync/pull', {
        last_pulled_at: lastPulledAt ? new Date(lastPulledAt).toISOString() : null,
      });
      
      const { changes, timestamp } = response.data;
      return { changes, timestamp: new Date(timestamp).getTime() };
    },
    pushChanges: async ({ changes, lastPulledAt }) => {
      await api.post('/sync/push', {
        changes,
        last_pulled_at: lastPulledAt ? new Date(lastPulledAt).toISOString() : null,
      });
    },
    migrationsEnabledAtVersion: 1,
  });
}
```

## 10.3 Network Monitor + Auto-Sync

```typescript
// services/sync/networkMonitor.ts
import NetInfo from '@react-native-community/netinfo';
import { syncWithServer } from './syncEngine';

let isSyncing = false;

export function startNetworkMonitor() {
  NetInfo.addEventListener(state => {
    if (state.isConnected && state.type === 'wifi' && !isSyncing) {
      isSyncing = true;
      syncWithServer()
        .catch(err => console.error('Auto-sync failed:', err))
        .finally(() => { isSyncing = false; });
    }
  });
}
```

## 10.4 Offline Document Upload Queue

When offline, documents are stored locally. When back online, they upload in background:

```typescript
// services/sync/uploadQueue.ts
import { database } from './watermelonSetup';
import { uploadToS3 } from '../api/upload';

export async function processUploadQueue() {
  const docs = await database.get('documents')
    .query(Q.where('is_uploaded', false))
    .fetch();
  
  for (const doc of docs) {
    try {
      const { uploadUrl, s3Key } = await getPresignedUrl(doc.document_type);
      await uploadToS3(uploadUrl, doc.local_uri);
      
      await database.write(async () => {
        await doc.update(record => {
          record.s3_key = s3Key;
          record.is_uploaded = true;
        });
      });
    } catch (error) {
      console.error(`Upload failed for doc ${doc.id}:`, error);
    }
  }
}
```
