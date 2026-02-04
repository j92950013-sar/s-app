# 11 — SECURITY & COMPLIANCE

## Encryption
- **In transit:** TLS 1.3 (HTTPS everywhere)
- **At rest:** S3 SSE-S3 (AES-256), RDS encryption enabled
- **Passwords:** bcrypt with salt rounds = 12
- **PAN/Aadhaar:** Only last 4 digits of Aadhaar stored; PAN stored encrypted (AES-256-GCM)
- **JWT:** RS256 algorithm, 1hr access token, 30-day refresh token (rotatable)

## RBAC (Role-Based Access)
```typescript
// middleware/rbac.middleware.ts
const PERMISSIONS = {
  agent: ['kyc:create', 'kyc:read:own', 'kyc:update:own', 'referral:read', 'commission:read:own'],
  senior_agent: ['kyc:create', 'kyc:read:all', 'kyc:review', 'referral:read', 'commission:read:own'],
  team_leader: ['kyc:create', 'kyc:read:all', 'kyc:review', 'referral:read:all', 'commission:read:all'],
  investor: ['portfolio:read', 'documents:read:own', 'profile:read:own', 'profile:update:own'],
};
```

## SEBI Compliance
- Category III AIF registration required
- Min ₹1 Cr investment per investor
- Max 1,000 investors per scheme
- Quarterly portfolio disclosure
- Annual audit by SEBI-registered auditor
- KYC as per SEBI KYC norms (CVLKRA registration)

## PMLA Compliance
- Source of funds verification (Questionnaire Domain 4)
- PEP (Politically Exposed Person) screening
- Transaction monitoring for suspicious patterns
- Record retention: 5 years post-investor exit

## DPDP Act 2023
- Consent collection before data processing
- Data minimization (only collect what's needed)
- Right to erasure (soft delete with 30-day purge)
- Data Processing Agreement displayed in KYC Step 8
- No biometric data stored permanently (liveness check result only, not raw biometric)

## Audit Trail
Every action logged in `audit_log` table: user_id, action, resource, old_value, new_value, IP, GPS, timestamp.
