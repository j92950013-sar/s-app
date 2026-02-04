# CITADEL — Hedge Fund Investor Onboarding Platform

## Complete Technical Documentation Index

**Project:** CITADEL — Mobile KYC & Investor Onboarding for SEBI Category III AIF
**Apps:** Agent App (field agents) + Investor App (investors/users)
**No Super Admin Panel** — will be built separately later

---

### Documentation Files

| # | File | Description |
|---|------|-------------|
| 01 | `01-PROJECT-OVERVIEW.md` | Vision, scope, user roles, business model, two-app architecture |
| 02 | `02-TECH-STACK.md` | Every package, library, service with version numbers and install commands |
| 03 | `03-DATABASE-SCHEMA.md` | Full PostgreSQL schema — tables, indexes, ltree, enums, relationships |
| 04 | `04-API-ENDPOINTS.md` | Complete REST API spec — every endpoint, request/response, auth |
| 05 | `05-AGENT-APP.md` | Agent app — every screen, navigation tree, component hierarchy |
| 06 | `06-INVESTOR-APP.md` | Investor app — every screen, navigation tree, component hierarchy |
| 07 | `07-KYC-WORKFLOW.md` | End-to-end KYC flow — document capture, OCR auto-fill, suitability |
| 08 | `08-OCR-ENGINE.md` | OCR implementation — ML Kit, Tesseract, regex patterns per document |
| 09 | `09-MLM-REFERRAL.md` | MLM tree engine — ltree, commissions, ranks, anti-gaming, payouts |
| 10 | `10-OFFLINE-SYNC.md` | WatermelonDB, offline-first architecture, sync protocol, conflict resolution |
| 11 | `11-SECURITY-COMPLIANCE.md` | SEBI AIF, PMLA, DPDP Act, encryption, JWT, audit trail |
| 12 | `12-UI-DESIGN-SYSTEM.md` | Design tokens, colors, typography, old banking aesthetic, components |
| 13 | `13-DEPLOYMENT-DEVOPS.md` | AWS infrastructure, Docker, CI/CD, EAS Build, environment config |
| 14 | `14-NOTIFICATIONS-OTP.md` | Push notifications, OTP via SMS, WhatsApp Business API, email |
| 15 | `15-FILE-STRUCTURE.md` | Complete monorepo folder structure — every file and directory |

---

### Key Decisions

- **No Aadhaar e-KYC verification** — Documents captured as images only
- **OCR auto-fill** — ML Kit extracts text → regex parses fields → pre-fills forms
- **Agent-verified** — All OCR data reviewed/corrected by agent before submission
- **Two separate apps** — Agent App (React Native) + Investor App (React Native)
- **Shared backend** — Single Node.js API serves both apps
- **PostgreSQL ltree** — For MLM referral tree traversal
- **WatermelonDB** — Offline KYC sessions with sync
- **Zustand** — Client state management with AsyncStorage persistence
- **No super admin** — Admin panel deferred to Phase 2

### Tech Stack Summary

```
Frontend:  React Native 0.76+ | Expo SDK 52 | TypeScript 5.x
Backend:   Node.js 20 LTS | Express 5 | PostgreSQL 16 | Redis 7
Storage:   AWS S3 (documents) | WatermelonDB (offline) | AsyncStorage (state)
OCR:       Google ML Kit Text Recognition | Tesseract (fallback)
Auth:      JWT + Refresh Tokens | OTP via MSG91/Twilio
Payments:  Razorpay (investor payments) | RazorpayX (commission payouts)
Deploy:    AWS ECS Fargate | RDS | ElastiCache | CloudFront | EAS Build
```
