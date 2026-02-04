# 02 — TECHNOLOGY STACK

## 2.1 Frontend — React Native (Both Apps)

### Core Framework
```bash
# React Native + Expo
npx create-expo-app@latest citadel-agent --template blank-typescript
npx create-expo-app@latest citadel-investor --template blank-typescript

# Or monorepo approach (recommended)
npx create-expo-app@latest citadel --template blank-typescript
```

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native` | 0.76+ | Mobile framework |
| `expo` | ~52.0 | Build toolchain, OTA updates |
| `typescript` | ~5.6 | Type safety |
| `react` | 18.3+ | UI library |

### Navigation
```bash
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs @react-navigation/drawer
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated
```

| Package | Version | Purpose |
|---------|---------|---------|
| `@react-navigation/native` | ^7.0 | Navigation core |
| `@react-navigation/native-stack` | ^7.0 | Stack navigator (auth flows, KYC steps) |
| `@react-navigation/bottom-tabs` | ^7.0 | Tab navigator (main app sections) |
| `@react-navigation/drawer` | ^7.0 | Side drawer (agent settings/profile) |
| `react-native-screens` | ^4.4 | Native screen optimization |
| `react-native-safe-area-context` | ^5.0 | Safe area insets |
| `react-native-gesture-handler` | ^2.21 | Touch gestures |
| `react-native-reanimated` | ^3.16 | Animations |

### State Management
```bash
npm install zustand @react-native-async-storage/async-storage
```

| Package | Version | Purpose |
|---------|---------|---------|
| `zustand` | ^5.0 | Global state management (2KB, hook-based) |
| `@react-native-async-storage/async-storage` | ^2.1 | Persistent storage for Zustand |
| `immer` | ^10.1 | Immutable state updates (Zustand middleware) |

### Camera & Document Scanning
```bash
npm install react-native-vision-camera @dariyd/react-native-document-scanner
npm install react-native-image-picker react-native-compressor
```

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native-vision-camera` | ^4.6 | Camera access (photo, video) |
| `@dariyd/react-native-document-scanner` | ^1.0 | Edge detection + perspective correction |
| `react-native-image-picker` | ^7.1 | Gallery/camera image selection |
| `react-native-compressor` | ^1.9 | Image compression before upload (WhatsApp-level) |

### OCR (On-Device)
```bash
npm install @react-native-ml-kit/text-recognition react-native-tesseract-ocr
```

| Package | Version | Purpose |
|---------|---------|---------|
| `@react-native-ml-kit/text-recognition` | ^2.0 | Google ML Kit OCR (fast, primary) |
| `react-native-tesseract-ocr` | ^2.0 | Tesseract OCR (accuracy fallback) |
| `rn-mlkit-ocr` | ^1.0 | Alternative ML Kit with selective language models |

### Face Liveness & Recognition
```bash
npm install react-native-face-ai
# OR for open-source alternative:
npm install @kby-ai/face-recognition-react-native
```

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native-face-ai` | ^1.0 | On-device face liveness + anti-spoofing (FaceAI SDK) |
| Alternative: AWS Rekognition | API | Cloud face matching (selfie vs document photo) |

### Digital Signature
```bash
npm install react-native-signature-canvas react-native-webview
```

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native-signature-canvas` | ^1.4 | WebView-based signature pad |
| `react-native-webview` | ^14.0 | WebView dependency for signature canvas |

### Offline Database
```bash
npm install @nozbe/watermelondb
```

| Package | Version | Purpose |
|---------|---------|---------|
| `@nozbe/watermelondb` | ^0.27 | SQLite-based offline DB with sync primitives |

### Networking & API
```bash
npm install axios @tanstack/react-query
```

| Package | Version | Purpose |
|---------|---------|---------|
| `axios` | ^1.7 | HTTP client |
| `@tanstack/react-query` | ^5.62 | Server state management, caching, auto-retry |

### Location & Maps
```bash
npm install react-native-geolocation-service @react-native-community/geolocation
```

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native-geolocation-service` | ^5.3 | GPS location capture (KYC session tagging) |
| `react-native-maps` | ^1.18 | Map display (optional: agent location on dashboard) |

### Push Notifications
```bash
npm install @react-native-firebase/app @react-native-firebase/messaging
```

| Package | Version | Purpose |
|---------|---------|---------|
| `@react-native-firebase/messaging` | ^21.0 | FCM push notifications |
| `@notifee/react-native` | ^9.1 | Local notification display + scheduling |

### Payments (Investor App)
```bash
npm install react-native-razorpay
```

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native-razorpay` | ^2.3 | Razorpay checkout (UPI, cards, net banking) |

### UI Components & Styling
```bash
npm install react-native-paper react-native-vector-icons react-native-svg
npm install react-native-linear-gradient react-native-fast-image
npm install react-native-modal react-native-toast-message
npm install react-native-skeleton-placeholder
```

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native-paper` | ^5.12 | Material Design 3 components (customized for banking) |
| `react-native-vector-icons` | ^10.2 | Icon library (Ionicons, MaterialIcons) |
| `react-native-svg` | ^15.9 | SVG rendering (charts, icons) |
| `react-native-linear-gradient` | ^2.8 | Gradient backgrounds |
| `react-native-fast-image` | ^8.6 | Cached image loading |
| `react-native-modal` | ^13.0 | Custom modal dialogs |
| `react-native-toast-message` | ^2.2 | Toast notifications |
| `react-native-skeleton-placeholder` | ^5.2 | Loading skeletons |

### Charts & Visualization (Investor App)
```bash
npm install react-native-chart-kit react-native-gifted-charts
```

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native-gifted-charts` | ^1.4 | Beautiful charts (NAV, returns, portfolio) |
| `d3-shape` | ^3.2 | D3 shape primitives for custom charts |

### Utilities
```bash
npm install date-fns lodash uuid react-native-device-info
npm install @react-native-community/netinfo react-native-permissions
npm install react-native-fs react-native-share
```

| Package | Version | Purpose |
|---------|---------|---------|
| `date-fns` | ^4.1 | Date manipulation |
| `lodash` | ^4.17 | Utility functions |
| `uuid` | ^11.0 | UUID generation |
| `react-native-device-info` | ^13.0 | Device info (for audit logs) |
| `@react-native-community/netinfo` | ^11.4 | Network state detection (offline sync trigger) |
| `react-native-permissions` | ^5.2 | Camera, location, storage permissions |
| `react-native-fs` | ^2.20 | File system access |
| `react-native-share` | ^11.0 | Share referral links |
| `react-native-clipboard/clipboard` | ^1.14 | Clipboard for referral codes |

### Form Handling
```bash
npm install react-hook-form @hookform/resolvers zod
```

| Package | Version | Purpose |
|---------|---------|---------|
| `react-hook-form` | ^7.54 | Performant form management |
| `@hookform/resolvers` | ^3.9 | Validation resolver bridge |
| `zod` | ^3.23 | Schema validation (form + API payloads) |

### Biometric Auth (Agent App)
```bash
npm install react-native-biometrics
```

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native-biometrics` | ^3.0 | Fingerprint/Face ID for agent app lock |

---

## 2.2 Backend — Node.js

### Core
```bash
npm init -y
npm install express cors helmet morgan compression dotenv
npm install -D typescript @types/node @types/express ts-node nodemon
```

| Package | Version | Purpose |
|---------|---------|---------|
| `express` | ^5.0 | Web framework |
| `typescript` | ^5.6 | Type safety |
| `cors` | ^2.8 | CORS middleware |
| `helmet` | ^8.0 | Security headers |
| `morgan` | ^1.10 | Request logging |
| `compression` | ^1.7 | Response compression |
| `dotenv` | ^16.4 | Environment variables |

### Database
```bash
npm install pg pg-pool drizzle-orm
npm install -D drizzle-kit @types/pg
```

| Package | Version | Purpose |
|---------|---------|---------|
| `pg` | ^8.13 | PostgreSQL client |
| `drizzle-orm` | ^0.36 | Type-safe ORM (lightweight, SQL-like) |
| `drizzle-kit` | ^0.28 | Migration generator |

### Authentication
```bash
npm install jsonwebtoken bcryptjs express-rate-limit
npm install -D @types/jsonwebtoken @types/bcryptjs
```

| Package | Version | Purpose |
|---------|---------|---------|
| `jsonwebtoken` | ^9.0 | JWT token creation/verification |
| `bcryptjs` | ^2.4 | Password hashing |
| `express-rate-limit` | ^7.4 | Rate limiting (brute force protection) |

### File Upload & Storage
```bash
npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner multer sharp
```

| Package | Version | Purpose |
|---------|---------|---------|
| `@aws-sdk/client-s3` | ^3.700 | AWS S3 SDK v3 |
| `@aws-sdk/s3-request-presigner` | ^3.700 | Presigned upload URLs |
| `multer` | ^1.4 | Multipart form file handling |
| `sharp` | ^0.33 | Server-side image processing/thumbnails |

### Caching & Queues
```bash
npm install ioredis bullmq
```

| Package | Version | Purpose |
|---------|---------|---------|
| `ioredis` | ^5.4 | Redis client |
| `bullmq` | ^5.30 | Job queue (OCR processing, commission calc, notifications) |

### Validation & Utilities
```bash
npm install zod uuid nanoid date-fns lodash
```

| Package | Version | Purpose |
|---------|---------|---------|
| `zod` | ^3.23 | Request/response validation |
| `nanoid` | ^5.0 | Short unique IDs (referral codes) |

### OTP & Communication
```bash
npm install twilio # or MSG91 SDK
npm install nodemailer @aws-sdk/client-ses
```

| Package | Version | Purpose |
|---------|---------|---------|
| `twilio` | ^5.4 | SMS OTP delivery |
| `nodemailer` | ^6.9 | Email sending |
| `@aws-sdk/client-ses` | ^3.700 | AWS SES for transactional emails |

### Payments (Commission Disbursement)
```bash
npm install razorpay
```

| Package | Version | Purpose |
|---------|---------|---------|
| `razorpay` | ^2.9 | Razorpay Orders API + RazorpayX Payouts API |

### Logging & Monitoring
```bash
npm install winston pino
```

| Package | Version | Purpose |
|---------|---------|---------|
| `winston` | ^3.17 | Structured logging |
| `pino` | ^9.5 | High-performance JSON logging (alternative) |

---

## 2.3 Infrastructure — AWS

| Service | Purpose |
|---------|---------|
| **ECS Fargate** | Container orchestration (backend) |
| **RDS PostgreSQL 16** | Primary database (Multi-AZ) |
| **ElastiCache Redis 7** | Session cache, job queue broker |
| **S3** | Document image storage (encrypted at rest) |
| **CloudFront** | CDN for static assets |
| **SES** | Transactional email |
| **Rekognition** | Face comparison (selfie vs document) — optional |
| **CloudWatch** | Logs, metrics, alarms |
| **Secrets Manager** | API keys, DB credentials |
| **WAF** | Web application firewall |
| **Route 53** | DNS management |
| **ACM** | SSL certificates |

---

## 2.4 Third-Party Services

| Service | Purpose | Cost Model |
|---------|---------|------------|
| **MSG91 / Twilio** | OTP SMS delivery | Pay-per-SMS (~₹0.15/SMS) |
| **Razorpay** | Payment gateway (investor payments) | 2% per transaction |
| **RazorpayX** | Payout API (commission disbursement to agents) | ₹5-10 per payout |
| **Firebase Cloud Messaging** | Push notifications | Free |
| **Sentry** | Error tracking (frontend + backend) | Free tier / $26/mo |
| **Expo EAS** | Build service (APK/IPA generation) | Free tier / $99/mo |

---

## 2.5 Development Tools

| Tool | Purpose |
|------|---------|
| **ESLint + Prettier** | Code formatting and linting |
| **Husky + lint-staged** | Pre-commit hooks |
| **Jest + React Native Testing Library** | Unit + integration tests |
| **Detox** | E2E testing (mobile) |
| **Postman / Insomnia** | API testing |
| **pgAdmin / DBeaver** | Database management |
| **Redis Insight** | Redis monitoring |
| **GitHub Actions** | CI/CD pipeline |
