# 15 — FILE STRUCTURE

## 15.1 Monorepo Structure

```
citadel/
├── apps/
│   ├── agent/                          # Agent App (React Native)
│   │   ├── app.json
│   │   ├── App.tsx
│   │   ├── babel.config.js
│   │   ├── tsconfig.json
│   │   ├── package.json
│   │   ├── metro.config.js
│   │   ├── index.js
│   │   ├── android/                    # Android native (auto-generated)
│   │   ├── ios/                        # iOS native (auto-generated)
│   │   │
│   │   └── src/
│   │       ├── app/
│   │       │   ├── App.tsx             # Root component with providers
│   │       │   └── Providers.tsx       # NavigationContainer, QueryClient, etc.
│   │       │
│   │       ├── navigation/
│   │       │   ├── RootNavigator.tsx   # Auth check → AuthStack or MainDrawer
│   │       │   ├── AuthStack.tsx       # Welcome, Login, OTP, Register
│   │       │   ├── MainDrawer.tsx      # Drawer + MainTabs
│   │       │   ├── MainTabs.tsx        # Bottom tabs: Dashboard, KYC, Tree, Earnings
│   │       │   ├── KYCFlowStack.tsx    # 8-step KYC wizard (modal stack)
│   │       │   └── types.ts           # Navigation type definitions
│   │       │
│   │       ├── screens/
│   │       │   ├── auth/
│   │       │   │   ├── WelcomeScreen.tsx
│   │       │   │   ├── PhoneLoginScreen.tsx
│   │       │   │   ├── OTPVerifyScreen.tsx
│   │       │   │   └── RegisterScreen.tsx
│   │       │   │
│   │       │   ├── dashboard/
│   │       │   │   └── DashboardScreen.tsx
│   │       │   │
│   │       │   ├── kyc/
│   │       │   │   ├── KYCListScreen.tsx
│   │       │   │   ├── KYCDetailScreen.tsx
│   │       │   │   ├── steps/
│   │       │   │   │   ├── Step1_SessionSetup.tsx
│   │       │   │   │   ├── Step2_BasicInfo.tsx
│   │       │   │   │   ├── Step3_DocumentCapture.tsx
│   │       │   │   │   ├── Step4_OCRReview.tsx
│   │       │   │   │   ├── Step5_Questionnaire.tsx
│   │       │   │   │   ├── Step6_Liveness.tsx
│   │       │   │   │   ├── Step7_FaceMatch.tsx
│   │       │   │   │   └── Step8_ConsentSignature.tsx
│   │       │   │   └── components/
│   │       │   │       ├── DocumentCaptureCard.tsx
│   │       │   │       ├── OCRFieldRow.tsx
│   │       │   │       ├── QuestionCard.tsx
│   │       │   │       ├── LivenessOverlay.tsx
│   │       │   │       ├── FaceMatchResult.tsx
│   │       │   │       ├── SignaturePad.tsx
│   │       │   │       └── StepProgressBar.tsx
│   │       │   │
│   │       │   ├── referral/
│   │       │   │   ├── ReferralTreeScreen.tsx
│   │       │   │   ├── DownlineAgentScreen.tsx
│   │       │   │   └── components/
│   │       │   │       ├── TreeNode.tsx
│   │       │   │       └── RankBadge.tsx
│   │       │   │
│   │       │   ├── earnings/
│   │       │   │   ├── EarningsScreen.tsx
│   │       │   │   ├── CommissionDetailScreen.tsx
│   │       │   │   ├── PayoutDetailScreen.tsx
│   │       │   │   └── components/
│   │       │   │       ├── CommissionCard.tsx
│   │       │   │       ├── PayoutCard.tsx
│   │       │   │       └── EarningsSummaryChart.tsx
│   │       │   │
│   │       │   ├── profile/
│   │       │   │   ├── ProfileScreen.tsx
│   │       │   │   ├── BankDetailsScreen.tsx
│   │       │   │   └── SettingsScreen.tsx
│   │       │   │
│   │       │   └── notifications/
│   │       │       └── NotificationsScreen.tsx
│   │       │
│   │       ├── stores/
│   │       │   ├── useAuthStore.ts
│   │       │   ├── useKYCStore.ts
│   │       │   ├── useReferralStore.ts
│   │       │   ├── useEarningsStore.ts
│   │       │   ├── useNotificationStore.ts
│   │       │   └── useSyncStore.ts
│   │       │
│   │       ├── services/
│   │       │   ├── api/
│   │       │   │   ├── client.ts            # Axios instance with interceptors
│   │       │   │   ├── auth.ts              # Auth API calls
│   │       │   │   ├── kyc.ts               # KYC API calls
│   │       │   │   ├── referral.ts          # Referral/MLM API calls
│   │       │   │   ├── commissions.ts       # Commission API calls
│   │       │   │   ├── notifications.ts     # Notification API calls
│   │       │   │   └── upload.ts            # S3 presigned upload
│   │       │   │
│   │       │   ├── ocr/
│   │       │   │   ├── mlkitOCR.ts          # Google ML Kit wrapper
│   │       │   │   ├── tesseractOCR.ts      # Tesseract fallback
│   │       │   │   ├── ocrPipeline.ts       # Full OCR pipeline
│   │       │   │   ├── extractFields.ts     # Master extraction router
│   │       │   │   ├── autoFill.ts          # OCR → Form field mapping
│   │       │   │   ├── confidence.ts        # Confidence scoring
│   │       │   │   └── extractors/
│   │       │   │       ├── panExtractor.ts
│   │       │   │       ├── aadhaarFrontExtractor.ts
│   │       │   │       ├── aadhaarBackExtractor.ts
│   │       │   │       ├── dlFrontExtractor.ts
│   │       │   │       ├── passportExtractor.ts
│   │       │   │       └── voterIdExtractor.ts
│   │       │   │
│   │       │   ├── camera/
│   │       │   │   ├── documentScanner.ts   # Document scanner wrapper
│   │       │   │   ├── imageCompressor.ts   # Image compression
│   │       │   │   └── permissions.ts       # Camera/location permissions
│   │       │   │
│   │       │   ├── liveness/
│   │       │   │   ├── faceDetection.ts     # Face liveness SDK wrapper
│   │       │   │   └── faceMatch.ts         # Face comparison logic
│   │       │   │
│   │       │   ├── location/
│   │       │   │   └── gps.ts              # GPS capture + reverse geocode
│   │       │   │
│   │       │   ├── sync/
│   │       │   │   ├── watermelonSetup.ts   # WatermelonDB schema + models
│   │       │   │   ├── syncEngine.ts        # Pull/push sync logic
│   │       │   │   └── networkMonitor.ts    # NetInfo listener
│   │       │   │
│   │       │   └── notifications/
│   │       │       ├── fcmSetup.ts          # Firebase messaging setup
│   │       │       └── notificationHandler.ts
│   │       │
│   │       ├── components/
│   │       │   ├── ui/                      # Atomic design components
│   │       │   │   ├── Button.tsx
│   │       │   │   ├── Input.tsx
│   │       │   │   ├── Card.tsx
│   │       │   │   ├── Badge.tsx
│   │       │   │   ├── Modal.tsx
│   │       │   │   ├── Skeleton.tsx
│   │       │   │   ├── EmptyState.tsx
│   │       │   │   ├── ErrorBoundary.tsx
│   │       │   │   └── LoadingOverlay.tsx
│   │       │   │
│   │       │   ├── layout/
│   │       │   │   ├── ScreenWrapper.tsx    # Safe area + keyboard avoiding
│   │       │   │   ├── Header.tsx
│   │       │   │   └── TabBar.tsx
│   │       │   │
│   │       │   └── shared/
│   │       │       ├── StatusBadge.tsx      # KYC status badge (color-coded)
│   │       │       ├── Avatar.tsx
│   │       │       ├── StatCard.tsx
│   │       │       └── DatePicker.tsx
│   │       │
│   │       ├── hooks/
│   │       │   ├── useAuth.ts
│   │       │   ├── useKYC.ts
│   │       │   ├── useOCR.ts
│   │       │   ├── useLocation.ts
│   │       │   ├── useNetwork.ts
│   │       │   ├── useRefresh.ts           # Pull-to-refresh hook
│   │       │   └── useDebounce.ts
│   │       │
│   │       ├── utils/
│   │       │   ├── format.ts              # Currency, date, number formatting
│   │       │   ├── validation.ts          # Zod schemas
│   │       │   ├── storage.ts             # AsyncStorage helpers
│   │       │   ├── constants.ts           # App constants
│   │       │   └── logger.ts              # Console + Sentry logger
│   │       │
│   │       ├── theme/
│   │       │   ├── colors.ts
│   │       │   ├── typography.ts
│   │       │   ├── spacing.ts
│   │       │   └── index.ts
│   │       │
│   │       └── types/
│   │           ├── api.ts                 # API response types
│   │           ├── models.ts              # Domain model types
│   │           ├── navigation.ts          # Navigation param types
│   │           └── env.d.ts               # Environment variable types
│   │
│   └── investor/                          # Investor App (React Native)
│       ├── (same structure as agent, simpler)
│       └── src/
│           ├── navigation/
│           │   ├── RootNavigator.tsx
│           │   ├── AuthStack.tsx
│           │   └── MainTabs.tsx
│           ├── screens/
│           │   ├── auth/
│           │   ├── portfolio/
│           │   ├── documents/
│           │   ├── statements/
│           │   └── profile/
│           ├── stores/
│           ├── services/api/
│           ├── components/
│           ├── hooks/
│           ├── utils/
│           ├── theme/                     # Same theme as agent app
│           └── types/
│
├── packages/
│   └── shared/                            # Shared code between apps
│       ├── src/
│       │   ├── types/                     # Shared TypeScript types
│       │   │   ├── user.ts
│       │   │   ├── kyc.ts
│       │   │   ├── commission.ts
│       │   │   └── investment.ts
│       │   ├── utils/                     # Shared utilities
│       │   │   ├── format.ts
│       │   │   └── validation.ts
│       │   └── theme/                     # Shared design tokens
│       │       ├── colors.ts
│       │       └── typography.ts
│       ├── package.json
│       └── tsconfig.json
│
├── server/                                # Backend (Node.js + Express)
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── .env.example
│   │
│   └── src/
│       ├── index.ts                       # Express app entry
│       ├── app.ts                         # Express configuration
│       │
│       ├── config/
│       │   ├── database.ts               # PostgreSQL connection (pg pool)
│       │   ├── redis.ts                  # Redis connection
│       │   ├── s3.ts                     # AWS S3 client
│       │   ├── razorpay.ts              # Razorpay instance
│       │   └── env.ts                   # Environment validation (Zod)
│       │
│       ├── db/
│       │   ├── schema.ts                # Drizzle ORM schema
│       │   ├── migrations/              # SQL migrations
│       │   │   ├── 0001_create_extensions.sql
│       │   │   ├── 0002_create_enums.sql
│       │   │   ├── 0003_create_users.sql
│       │   │   ├── 0004_create_kyc_sessions.sql
│       │   │   ├── 0005_create_documents.sql
│       │   │   ├── 0006_create_questionnaire.sql
│       │   │   ├── 0007_create_commissions.sql
│       │   │   ├── 0008_create_payouts.sql
│       │   │   ├── 0009_create_investments.sql
│       │   │   ├── 0010_create_notifications.sql
│       │   │   └── 0011_create_audit_log.sql
│       │   └── seed.ts                  # Development seed data
│       │
│       ├── routes/
│       │   ├── auth.routes.ts
│       │   ├── kyc.routes.ts
│       │   ├── document.routes.ts
│       │   ├── questionnaire.routes.ts
│       │   ├── referral.routes.ts
│       │   ├── commission.routes.ts
│       │   ├── payout.routes.ts
│       │   ├── investor.routes.ts
│       │   ├── notification.routes.ts
│       │   ├── sync.routes.ts
│       │   └── upload.routes.ts
│       │
│       ├── controllers/
│       │   ├── auth.controller.ts
│       │   ├── kyc.controller.ts
│       │   ├── document.controller.ts
│       │   ├── referral.controller.ts
│       │   ├── commission.controller.ts
│       │   ├── payout.controller.ts
│       │   ├── investor.controller.ts
│       │   └── notification.controller.ts
│       │
│       ├── services/
│       │   ├── auth.service.ts
│       │   ├── kyc.service.ts
│       │   ├── ocr.service.ts           # Server-side OCR processing (if needed)
│       │   ├── commission.service.ts     # Commission calculation engine
│       │   ├── rank.service.ts           # Rank evaluation engine
│       │   ├── payout.service.ts         # RazorpayX payout logic
│       │   ├── otp.service.ts            # OTP send/verify (Twilio/MSG91)
│       │   ├── notification.service.ts   # Push notification (FCM)
│       │   ├── s3.service.ts             # S3 upload/presigned URL
│       │   └── email.service.ts          # SES email sending
│       │
│       ├── middleware/
│       │   ├── auth.middleware.ts        # JWT verification
│       │   ├── rbac.middleware.ts        # Role-based access control
│       │   ├── rateLimit.middleware.ts   # Rate limiting
│       │   ├── validate.middleware.ts    # Zod request validation
│       │   ├── audit.middleware.ts       # Audit log middleware
│       │   └── error.middleware.ts       # Global error handler
│       │
│       ├── jobs/
│       │   ├── queue.ts                 # BullMQ queue setup
│       │   ├── commission.job.ts        # Calculate commissions
│       │   ├── payout.job.ts            # Process payouts
│       │   ├── rankCheck.job.ts         # Check rank promotions
│       │   ├── notification.job.ts      # Send notifications
│       │   ├── ocrProcess.job.ts        # Server-side OCR (if docs uploaded without client OCR)
│       │   └── monthlySnapshot.job.ts   # Monthly tree snapshots
│       │
│       ├── utils/
│       │   ├── jwt.ts                   # JWT helpers
│       │   ├── crypto.ts               # Encryption helpers
│       │   ├── logger.ts               # Winston logger
│       │   └── errors.ts               # Custom error classes
│       │
│       └── types/
│           ├── express.d.ts            # Express request augmentation
│           └── env.d.ts
│
├── docs/                                # This documentation
│   ├── 00-INDEX.md
│   ├── 01-PROJECT-OVERVIEW.md
│   ├── 02-TECH-STACK.md
│   ├── ... (all 15 MD files)
│   └── 15-FILE-STRUCTURE.md
│
├── .github/
│   └── workflows/
│       ├── ci.yml                      # Lint, test, type-check
│       └── deploy.yml                  # Build & deploy
│
├── package.json                        # Root workspace config
├── turbo.json                         # Turborepo config (or nx.json)
├── tsconfig.base.json
├── .eslintrc.js
├── .prettierrc
└── README.md
```
