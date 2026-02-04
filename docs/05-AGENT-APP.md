# 05 — AGENT APP

## 5.1 Navigation Architecture

```
RootStack (NativeStack)
├── AuthStack (NativeStack) — shown when not authenticated
│   ├── WelcomeScreen
│   ├── PhoneLoginScreen
│   ├── OTPVerifyScreen
│   ├── RegisterScreen (new agents only)
│   └── ReferralCodeScreen (optional: enter referrer code)
│
├── MainDrawer (Drawer) — shown when authenticated
│   ├── MainTabs (BottomTabs)
│   │   ├── DashboardTab
│   │   │   └── DashboardScreen
│   │   ├── KYCTab
│   │   │   └── KYCListScreen
│   │   ├── ReferralTab
│   │   │   └── ReferralTreeScreen
│   │   └── EarningsTab
│   │       └── EarningsScreen
│   │
│   ├── DrawerItems:
│   │   ├── ProfileScreen
│   │   ├── BankDetailsScreen
│   │   ├── SettingsScreen
│   │   ├── HelpScreen
│   │   └── LogoutAction
│   │
│   └── ModalStack (presented modally from any tab):
│       ├── KYCFlowStack (NativeStack — the 8-step KYC wizard)
│       │   ├── Step1_SessionSetup
│       │   ├── Step2_BasicInfo
│       │   ├── Step3_DocumentCapture
│       │   ├── Step4_OCRReview
│       │   ├── Step5_Questionnaire
│       │   ├── Step6_Liveness
│       │   ├── Step7_FaceMatch
│       │   └── Step8_ConsentSignature
│       │
│       ├── KYCDetailScreen (view completed/pending session)
│       ├── CommissionDetailScreen
│       ├── DownlineAgentScreen
│       ├── InvestorDetailScreen
│       ├── NotificationsScreen
│       └── PayoutDetailScreen
```

## 5.2 Screen Details

### DashboardScreen
**Purpose:** Agent's home screen — quick stats and actions.

**Layout:**
```
┌─────────────────────────────┐
│ ≡  CITADEL Agent    🔔 (3)  │  ← Header: drawer toggle + notification badge
├─────────────────────────────┤
│ Good morning, Rahul         │
│ Agent Code: CIT-AG-00001    │
│ Rank: ⭐ Gold               │
├─────────────────────────────┤
│ ┌──────────┐ ┌──────────┐  │
│ │ Pending  │ │ Approved │  │  ← Quick stat cards (2x2 grid)
│ │    3     │ │    27    │  │
│ └──────────┘ └──────────┘  │
│ ┌──────────┐ ┌──────────┐  │
│ │ This Mo. │ │ Total    │  │
│ │ ₹1.25L   │ │ ₹12.5L  │  │  ← Earnings cards
│ └──────────┘ └──────────┘  │
├─────────────────────────────┤
│  [  + Start New KYC  ]     │  ← Primary CTA button (navy blue)
├─────────────────────────────┤
│ Recent Sessions             │
│ ┌───────────────────────┐   │
│ │ Amit Patel   Pending  │   │  ← FlatList of recent sessions
│ │ 2 hours ago           │   │
│ ├───────────────────────┤   │
│ │ Priya Singh  Approved │   │
│ │ Yesterday             │   │
│ └───────────────────────┘   │
├─────────────────────────────┤
│  🏠    📋    🌳    💰      │  ← Bottom tabs
│  Home   KYC  Tree  Earn    │
└─────────────────────────────┘
```

**Data:**
- Fetch: `GET /kyc/sessions?limit=5&sort=-updated_at`
- Fetch: `GET /referral/commissions?from=start_of_month`
- Fetch: `GET /notifications?unread_only=true&limit=1` (for badge count)

**Components:**
- `StatCard` — Reusable stat display (icon, label, value, optional trend)
- `SessionListItem` — Compact session row (name, status badge, time)
- `CTAButton` — Full-width primary action button

---

### KYCListScreen
**Purpose:** All KYC sessions with filters and search.

**Filters:** `All` | `Draft` | `In Progress` | `Pending Review` | `Approved` | `Rejected`

**Search:** By investor name or phone number.

**List Item:**
```
┌─────────────────────────────────┐
│ 👤 Amit Kumar Patel             │
│ +91 98989 89898                 │
│ Step 4/8 · In Progress          │  ← Progress indicator
│ 2 hours ago · 📍 Kolkata        │
│ [Continue →]                    │  ← Action button (only for draft/in_progress)
└─────────────────────────────────┘
```

**Actions:**
- Tap item → `KYCDetailScreen`
- "Continue" → Resumes KYC flow at `current_step`
- Pull-to-refresh
- FAB: `+ New KYC` → Starts `KYCFlowStack`

---

### KYC Flow (8 Steps) — Detailed

#### Step 1: Session Setup
```
┌─────────────────────────────────┐
│ ← KYC Setup          Step 1/8  │
├─────────────────────────────────┤
│                                 │
│ 📍 Location captured            │
│ Lat: 22.5726, Lng: 88.3639     │
│ Salt Lake, Kolkata, WB 700091   │
│                                 │
│ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  │
│                                 │
│ Investor Phone*                 │
│ ┌──────────────────────────┐    │
│ │ +91  │ 9876543210       │    │  ← Phone input with country code
│ └──────────────────────────┘    │
│                                 │
│ ⚠ Duplicate check will run     │
│                                 │
│ [Next →]                        │
└─────────────────────────────────┘
```

**Logic:**
1. Auto-capture GPS on screen mount (ask permission if needed)
2. Agent enters investor phone
3. On "Next": API call to check for duplicate phone in `kyc_sessions`
4. If duplicate found → show warning with option to continue or cancel
5. Create session: `POST /kyc/sessions`
6. Navigate to Step 2

#### Step 2: Basic Info
```
┌─────────────────────────────────┐
│ ← Basic Info          Step 2/8 │
├─────────────────────────────────┤
│                                 │
│ Full Name*                      │
│ ┌──────────────────────────┐    │
│ │ Amit Kumar Patel         │    │
│ └──────────────────────────┘    │
│                                 │
│ Email                           │
│ ┌──────────────────────────┐    │
│ │ amit@example.com         │    │
│ └──────────────────────────┘    │
│                                 │
│ Date of Birth*                  │
│ ┌──────────────────────────┐    │
│ │ 20 March 1985       📅  │    │  ← Date picker
│ └──────────────────────────┘    │
│                                 │
│ Gender                          │
│ ○ Male  ● Female  ○ Other      │
│                                 │
│ [← Back]        [Next →]       │
└─────────────────────────────────┘
```

**Note:** These fields will be auto-filled by OCR in Step 4 if agent skips ahead, but manual entry is available here for agents who prefer to type first.

#### Step 3: Document Capture
```
┌─────────────────────────────────┐
│ ← Documents           Step 3/8 │
├─────────────────────────────────┤
│                                 │
│ Required Documents              │
│                                 │
│ ┌───────────────────────────┐   │
│ │ 📸 PAN Card              │   │  ← Tap to capture
│ │ ✅ Captured               │   │  ← Green check when done
│ └───────────────────────────┘   │
│ ┌───────────────────────────┐   │
│ │ 📸 Aadhaar Front         │   │
│ │ ⬜ Not captured           │   │
│ └───────────────────────────┘   │
│ ┌───────────────────────────┐   │
│ │ 📸 Aadhaar Back          │   │
│ │ ⬜ Not captured           │   │
│ └───────────────────────────┘   │
│ ┌───────────────────────────┐   │
│ │ 📸 Address Proof         │   │
│ │ ⬜ Not captured           │   │
│ └───────────────────────────┘   │
│                                 │
│ Optional Documents              │
│ ┌───────────────────────────┐   │
│ │ 📸 Driving License Front │   │
│ │ 📸 Passport              │   │
│ │ 📸 Voter ID              │   │
│ └───────────────────────────┘   │
│                                 │
│ Min 3 documents required        │
│                                 │
│ [← Back]        [Next →]       │
└─────────────────────────────────┘
```

**Capture Flow (per document):**
1. Tap document row → Opens document scanner (`@dariyd/react-native-document-scanner`)
2. Native scanner: auto edge detection → perspective correction → crop
3. Returns cropped image URI
4. Compress: `react-native-compressor` (max 1000px width, quality 0.8)
5. Show preview with "Retake" / "Accept" buttons
6. On Accept: Upload to S3 via presigned URL
7. Trigger OCR: `POST /kyc/sessions/:id/documents/:docId/confirm`
8. Show processing spinner → OCR results ready for Step 4

#### Step 4: OCR Review & Auto-Fill
```
┌─────────────────────────────────┐
│ ← Verify Details       Step 4/8│
├─────────────────────────────────┤
│                                 │
│ 🔍 Data extracted from PAN Card│
│ ┌───────────────────────────┐   │
│ │ [PAN Card Image Thumb]    │   │  ← Tappable to view full image
│ └───────────────────────────┘   │
│                                 │
│ Name (from PAN) ✅ 96.8%       │
│ ┌──────────────────────────┐    │
│ │ AMIT KUMAR PATEL         │    │  ← Pre-filled, editable
│ └──────────────────────────┘    │
│                                 │
│ Father's Name ✅ 91.2%         │
│ ┌──────────────────────────┐    │
│ │ RAJESH PATEL             │    │
│ └──────────────────────────┘    │
│                                 │
│ DOB ⚠ 88.5%                    │  ← Yellow warning for <90% confidence
│ ┌──────────────────────────┐    │
│ │ 1985-03-20          📅  │    │
│ └──────────────────────────┘    │
│                                 │
│ PAN Number ✅ 98.1%             │
│ ┌──────────────────────────┐    │
│ │ ABCDE1234F               │    │
│ └──────────────────────────┘    │
│                                 │
│ ─ ─ ─ (Aadhaar Front OCR) ─ ─ │
│ ... (similar fields)            │
│                                 │
│ ─ ─ ─ (Aadhaar Back OCR) ─ ─  │
│ Address (from Aadhaar) ⚠ 82%  │
│ ┌──────────────────────────┐    │
│ │ 123 PARK STREET          │    │  ← Multi-line, editable
│ │ KOLKATA WB 700016        │    │
│ └──────────────────────────┘    │
│                                 │
│ ☑ I verify all details above   │
│   are correct                   │
│                                 │
│ [← Back]      [Confirm →]      │
└─────────────────────────────────┘
```

**Logic:**
- Fields pre-filled from OCR results
- Color-coded confidence: ✅ Green (≥90%), ⚠ Yellow (75-89%), ❌ Red (<75%)
- Red fields MUST be manually corrected
- Agent checkbox confirmation required
- On Confirm: `PATCH /kyc/sessions/:id/documents/:docId/verify` for each doc
- Also updates session: `PATCH /kyc/sessions/:id` with verified data

#### Step 5: Suitability Questionnaire
Multi-section form with progress indicator per domain.
28 questions split across 6 domains (see `07-KYC-WORKFLOW.md` for full questions).

#### Step 6: Liveness Detection
Full-screen camera with face oval guide. Uses `react-native-face-ai` for passive liveness detection.

#### Step 7: Face Match
Compares selfie from Step 6 with face extracted from document photo (PAN/Aadhaar).

#### Step 8: Consent & Signature
```
┌─────────────────────────────────┐
│ ← Consent & Signature  Step 8/8│
├─────────────────────────────────┤
│                                 │
│ Declaration                     │
│ ┌───────────────────────────┐   │
│ │ I, Amit Kumar Patel,     │   │
│ │ hereby declare that all  │   │
│ │ information provided is  │   │
│ │ true and correct. I      │   │
│ │ authorize CITADEL Fund   │   │
│ │ to process my KYC data   │   │
│ │ as per SEBI regulations  │   │
│ │ and DPDP Act 2023...     │   │
│ │ [Read Full Terms ↗]      │   │
│ └───────────────────────────┘   │
│                                 │
│ ☑ I agree to Terms & Conditions│
│ ☑ I consent to data processing │
│ ☑ I confirm identity is genuine│
│                                 │
│ Signature                       │
│ ┌───────────────────────────┐   │
│ │                           │   │  ← SignatureCanvas component
│ │    ~~Signature Here~~     │   │
│ │                           │   │
│ └───────────────────────────┘   │
│ [Clear]                         │
│                                 │
│ [← Back]     [Submit KYC →]    │
└─────────────────────────────────┘
```

---

### ReferralTreeScreen
**Purpose:** Visualize MLM downline tree with stats.

**Layout:**
```
┌─────────────────────────────────┐
│ My Network                      │
├─────────────────────────────────┤
│ Your Referral Code: R8K2M5      │
│ [Copy] [Share via WhatsApp]     │
├─────────────────────────────────┤
│ ┌───────────────────────────┐   │
│ │ You (Gold ⭐)             │   │
│ │ 12 direct · 47 total     │   │  ← Root node
│ └─────────┬─────────────────┘   │
│     ┌─────┴─────┐               │
│  ┌──┴──┐    ┌──┴──┐            │
│  │Priya│    │Karan│            │  ← Expandable tree nodes
│  │ 🥈  │    │ 🥉  │            │
│  └──┬──┘    └──┬──┘            │
│     │          │                │
│  ... (expandable)               │
│                                 │
├─────────────────────────────────┤
│ Level Summary                   │
│ Level 1: 12 agents  ₹5.2Cr AUM│
│ Level 2: 21 agents  ₹8.1Cr AUM│
│ Level 3: 14 agents  ₹3.5Cr AUM│
├─────────────────────────────────┤
│  🏠    📋    🌳    💰          │
│  Home   KYC  Tree  Earn        │
└─────────────────────────────────┘
```

### EarningsScreen
**Purpose:** Commission overview, payout history, bank details.

**Sections:**
1. **Earnings Summary** — Total earned, this month, pending, paid
2. **Commission Breakdown** — By type (pie chart)
3. **Recent Commissions** — FlatList with details
4. **Payout History** — List of completed/pending payouts
5. **Bank Details** — Linked bank account, UPI ID
6. **Request Payout** — Button to initiate payout (minimum ₹1,000)

---

## 5.3 Zustand Stores (Agent App)

```typescript
// stores/useAuthStore.ts
interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (tokens: Tokens, user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

// stores/useKYCStore.ts
interface KYCState {
  activeSession: KYCSession | null;
  currentStep: number;
  documents: Document[];
  ocrResults: Record<string, OCRResult>;
  questionnaireResponses: QuestionnaireResponse[];
  startSession: (session: KYCSession) => void;
  setStep: (step: number) => void;
  addDocument: (doc: Document) => void;
  setOCRResult: (docType: string, result: OCRResult) => void;
  clearSession: () => void;
}

// stores/useReferralStore.ts
interface ReferralState {
  tree: TreeNode | null;
  stats: ReferralStats | null;
  commissions: Commission[];
  rank: RankInfo | null;
  fetchTree: (depth?: number) => Promise<void>;
  fetchCommissions: (params: CommissionQuery) => Promise<void>;
}

// stores/useNotificationStore.ts
interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  fetchNotifications: () => Promise<void>;
  markRead: (id: string) => void;
  markAllRead: () => void;
}

// stores/useSyncStore.ts
interface SyncState {
  lastSyncedAt: string | null;
  isSyncing: boolean;
  pendingUploads: number;
  syncNow: () => Promise<void>;
  setSyncStatus: (status: boolean) => void;
}
```
