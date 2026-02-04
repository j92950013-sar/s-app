# CITADEL - Hedge Fund Investor Onboarding Platform

Mobile-first investor onboarding platform for a SEBI Category III Alternative Investment Fund (hedge fund) in India with an MLM agent network.

## Project Structure

```
citadel/
├── apps/
│   ├── agent/          # Agent App (React Native)
│   └── investor/       # Investor App (React Native) - To be built
├── packages/
│   └── shared/         # Shared types, theme, utilities
├── server/             # Backend API (Node.js) - To be built
└── docs/               # Complete technical documentation
```

## Apps

### Agent App (Priority: Build First)
Field agents perform KYC onboarding with:
- 8-step KYC flow (GPS, document scanning, OCR, questionnaire, liveness, signature)
- Offline-first architecture (WatermelonDB)
- MLM referral tree visualization
- Commission tracking & payout management

### Investor App (Phase 2)
Investors track their investments:
- Portfolio dashboard (NAV, returns, charts)
- Document management
- Account statements
- Simple referral links

## Tech Stack

### Frontend
- **Framework:** React Native 0.76+ with Expo SDK 52
- **Language:** TypeScript 5.6
- **State Management:** Zustand + AsyncStorage
- **Server State:** React Query
- **Navigation:** React Navigation 7
- **Offline DB:** WatermelonDB
- **Design:** Custom design system (old banking aesthetic)

### Backend (To be built)
- **Runtime:** Node.js 20 LTS
- **Framework:** Express 5
- **Database:** PostgreSQL 16 (with ltree for MLM)
- **Cache:** Redis 7
- **ORM:** Drizzle
- **Cloud:** AWS (ECS Fargate, RDS, S3)

## Getting Started

### Prerequisites
- Node.js 20 LTS
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Studio

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the Agent app:
```bash
npm run agent
```

3. Run on device/simulator:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go for physical device

## Current Status

### ✅ Completed
- [x] Monorepo setup with workspaces
- [x] Shared package with types and theme
- [x] Design system (colors, typography, spacing)
- [x] UI components (Button, Input, Card, ScreenWrapper)
- [x] Navigation architecture (Auth Stack, Main Drawer, Bottom Tabs)
- [x] Zustand stores (Auth, KYC)
- [x] Authentication screens (Welcome, Login, OTP, Register)
- [x] Dashboard screen with stats
- [x] KYC List, Referral Tree, Earnings screens (placeholders)
- [x] Profile screen

### 🚧 Next Steps
- [ ] Complete 8-step KYC flow screens
- [ ] Implement document scanning & OCR integration
- [ ] Build referral tree visualization
- [ ] Build earnings/commission screens
- [ ] Set up API services with Axios
- [ ] Implement offline sync with WatermelonDB
- [ ] Build backend API
- [ ] Build Investor app

## Design Philosophy

**Old-world banking aesthetic** - Think J.P. Morgan letterhead, not fintech neon:
- White backgrounds with navy accents
- Serif fonts (Georgia) for headings
- Sans-serif (System/Roboto) for body text
- No gradients, no rounded bubbly shapes
- Sharp corners (max 4px border-radius)
- Minimal shadows

## Documentation

Complete technical documentation is available in the [docs](./docs/) directory:

1. [Project Overview](./docs/01-PROJECT-OVERVIEW.md)
2. [Tech Stack](./docs/02-TECH-STACK.md)
3. [Database Schema](./docs/03-DATABASE-SCHEMA.md)
4. [API Endpoints](./docs/04-API-ENDPOINTS.md)
5. [Agent App](./docs/05-AGENT-APP.md)
6. [Investor App](./docs/06-INVESTOR-APP.md)
7. [KYC Workflow](./docs/07-KYC-WORKFLOW.md)
8. [OCR Engine](./docs/08-OCR-ENGINE.md)
9. [MLM Referral](./docs/09-MLM-REFERRAL.md)
10. [Offline Sync](./docs/10-OFFLINE-SYNC.md)
11. [Security & Compliance](./docs/11-SECURITY-COMPLIANCE.md)
12. [UI Design System](./docs/12-UI-DESIGN-SYSTEM.md)
13. [Deployment & DevOps](./docs/13-14-DEPLOY-NOTIFICATIONS.md)
14. [File Structure](./docs/15-FILE-STRUCTURE.md)

## License

Private - All Rights Reserved
