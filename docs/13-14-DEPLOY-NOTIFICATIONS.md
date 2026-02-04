# 13 — DEPLOYMENT & DEVOPS

## Docker Compose (Development)
```yaml
# server/docker-compose.yml
version: '3.8'
services:
  api:
    build: .
    ports: ['3000:3000']
    env_file: .env
    depends_on: [postgres, redis]
    volumes: ['./src:/app/src']

  postgres:
    image: postgres:16-alpine
    ports: ['5432:5432']
    environment:
      POSTGRES_DB: citadel
      POSTGRES_USER: citadel
      POSTGRES_PASSWORD: citadel_dev_pw
    volumes: ['pgdata:/var/lib/postgresql/data']

  redis:
    image: redis:7-alpine
    ports: ['6379:6379']

volumes:
  pgdata:
```

## Dockerfile
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

## AWS Architecture
```
Route53 → CloudFront → ALB → ECS Fargate (API containers)
                                    ↓
                              RDS PostgreSQL 16 (Multi-AZ)
                              ElastiCache Redis 7
                              S3 (document storage)
```

## EAS Build (Mobile)
```json
// apps/agent/eas.json
{
  "cli": { "version": ">= 12.0.0" },
  "build": {
    "development": {
      "distribution": "internal",
      "android": { "buildType": "apk" },
      "ios": { "simulator": true }
    },
    "production": {
      "android": { "buildType": "app-bundle" },
      "ios": { "autoIncrement": true }
    }
  }
}
```

## Environment Variables
```bash
# .env.example
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://citadel:password@localhost:5432/citadel
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-256-bit-secret
JWT_REFRESH_SECRET=your-other-256-bit-secret
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=xxx
AWS_SECRET_ACCESS_KEY=xxx
S3_BUCKET=citadel-documents
RAZORPAY_KEY_ID=rzp_test_xxx
RAZORPAY_KEY_SECRET=xxx
RAZORPAYX_ACCOUNT_NUMBER=xxx
TWILIO_SID=xxx
TWILIO_AUTH_TOKEN=xxx
TWILIO_PHONE=+1234567890
FCM_SERVER_KEY=xxx
SENTRY_DSN=xxx
```

---

# 14 — NOTIFICATIONS & OTP

## OTP Flow
```
1. Client: POST /auth/otp/send { phone: "+919876543210" }
2. Server: Generate 6-digit code, store in otp_codes table (5 min expiry)
3. Server: Send SMS via Twilio/MSG91
4. Client: User enters OTP
5. Client: POST /auth/otp/verify { phone, code }
6. Server: Verify code, check expiry, check attempts (max 3)
7. Server: Return JWT tokens or temp_token for registration
```

## Push Notifications (FCM)
```typescript
// server/services/notification.service.ts
import admin from 'firebase-admin';

export async function sendPush(fcmToken: string, title: string, body: string, data?: Record<string, string>) {
  await admin.messaging().send({
    token: fcmToken,
    notification: { title, body },
    data: data || {},
    android: { priority: 'high' },
    apns: { payload: { aps: { sound: 'default', badge: 1 } } },
  });
}
```

## Notification Triggers

| Event | Recipients | Channel | Message |
|-------|-----------|---------|---------|
| KYC Submitted | Agent | Push | "KYC for {name} submitted for review" |
| KYC Approved | Agent + Investor | Push + SMS | "KYC approved. Investment account ready" |
| KYC Rejected | Agent | Push | "KYC for {name} rejected: {reason}" |
| Commission Credited | Agent | Push | "₹{amount} commission credited for {investor}" |
| Payout Completed | Agent | Push + SMS | "₹{amount} paid to {bank}. UTR: {utr}" |
| Rank Promoted | Agent | Push | "Congratulations! Promoted to {rank}" |
| New Downline | Agent | Push | "{name} joined your team via referral" |
| NAV Updated | Investor | Push | "NAV updated to ₹{nav}. Current value: ₹{value}" |
| Statement Ready | Investor | Push + Email | "Your {month} statement is ready" |

## WhatsApp Business API (Future)
- Use Meta WhatsApp Business API for transactional messages
- Template messages for: KYC status updates, payout confirmations, NAV updates
- Requires business verification and template approval
- Fallback to SMS if WhatsApp delivery fails
