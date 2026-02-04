# 06 — INVESTOR APP

## 6.1 Navigation Architecture

```
RootStack (NativeStack)
├── AuthStack (NativeStack) — shown when not authenticated
│   ├── WelcomeScreen
│   ├── PhoneLoginScreen
│   ├── OTPVerifyScreen
│   └── SetPasswordScreen (first login only)
│
├── MainTabs (BottomTabs) — shown when authenticated
│   ├── PortfolioTab
│   │   └── PortfolioScreen
│   ├── DocumentsTab
│   │   └── DocumentsScreen
│   ├── StatementsTab
│   │   └── StatementsScreen
│   └── ProfileTab
│       └── ProfileScreen
│
├── ModalStack:
│   ├── NAVHistoryScreen
│   ├── DocumentViewerScreen (full-screen image/PDF viewer)
│   ├── NotificationsScreen
│   ├── EditProfileScreen
│   ├── NomineeDetailsScreen
│   ├── ReferralScreen (share referral link)
│   ├── HelpScreen
│   └── ChangePasswordScreen
```

## 6.2 Screen Details

### PortfolioScreen (Home)
```
┌─────────────────────────────────┐
│ CITADEL Fund         🔔 (1)    │
├─────────────────────────────────┤
│                                 │
│ Welcome, Amit                   │
│ Investor Code: CIT-INV-00023   │
│                                 │
│ ┌───────────────────────────┐   │
│ │ CITADEL Alpha Fund        │   │
│ │                           │   │
│ │ Current Value             │   │
│ │ ₹1,12,45,000             │   │  ← Large, prominent
│ │                           │   │
│ │ Invested: ₹1,00,00,000   │   │
│ │ Returns:  ₹12,45,000     │   │
│ │          (+12.45%)  📈    │   │  ← Green up arrow
│ │                           │   │
│ │ NAV: ₹112.45             │   │
│ │ As of: 01 Feb 2026       │   │
│ └───────────────────────────┘   │
│                                 │
│ NAV History (6 months)          │
│ ┌───────────────────────────┐   │
│ │     📈 Line Chart         │   │  ← react-native-gifted-charts
│ │   /‾‾‾\    /‾‾‾‾\        │   │
│ │  /     \__/      \___    │   │
│ │ Sep Oct Nov Dec Jan Feb  │   │
│ └───────────────────────────┘   │
│ [View Full History →]           │
│                                 │
│ Investment Details              │
│ ┌───────────────────────────┐   │
│ │ Status:     Active  🟢    │   │
│ │ Scheme:     Alpha Fund    │   │
│ │ Lock-up:    Until 2029    │   │
│ │ Mgmt Fee:   2.00% p.a.   │   │
│ │ Perf Fee:   20% > 8%     │   │
│ └───────────────────────────┘   │
│                                 │
├─────────────────────────────────┤
│  📊    📄    📑    👤          │
│ Port.  Docs  Stmt  Profile     │
└─────────────────────────────────┘
```

### DocumentsScreen
**Purpose:** View all KYC documents and agreements.

**Sections:**
1. **Investment Documents** — Subscription Agreement, Confirmation Letter
2. **KYC Documents** — PAN, Aadhaar, Address Proof (images stored during KYC)
3. **Tax Documents** — TDS certificates, Form 64C

**Each item:** Document name, upload date, "View" button → `DocumentViewerScreen`

### StatementsScreen
**Purpose:** Monthly/quarterly account statements.

**Layout:** List of statements grouped by year, each downloadable as PDF.

### ProfileScreen
**Purpose:** Investor profile management.

**Sections:**
1. **Personal Info** — Name, phone, email, DOB (some fields locked after KYC)
2. **Address** — Current address (editable, requires re-verification)
3. **Nominee Details** — Name, relationship, PAN, contact
4. **Bank Details** — Linked bank for redemption payouts
5. **Referral** — Share referral link, view referred investors
6. **Security** — Change password, biometric lock toggle
7. **Help & Support** — FAQ, contact, feedback

### ReferralScreen (Modal)
```
┌─────────────────────────────────┐
│ ← Refer & Earn                  │
├─────────────────────────────────┤
│                                 │
│ Invite friends to invest in     │
│ CITADEL Alpha Fund and earn     │
│ ₹25,000 credit toward your     │
│ management fee!                 │
│                                 │
│ Your Referral Link:             │
│ ┌───────────────────────────┐   │
│ │ citadelfund.in/r/AMT7K9  │   │
│ │ [Copy]  [Share]           │   │
│ └───────────────────────────┘   │
│                                 │
│ Share via:                      │
│ [WhatsApp] [Email] [SMS] [More]│
│                                 │
│ Your Referrals                  │
│ ┌───────────────────────────┐   │
│ │ Suresh Gupta   Active ✅  │   │  ← ₹25K credited
│ │ Neha Kapoor    Pending ⏳  │   │  ← KYC in progress
│ └───────────────────────────┘   │
│                                 │
│ Total Credits Earned: ₹25,000  │
│                                 │
└─────────────────────────────────┘
```

## 6.3 Zustand Stores (Investor App)

```typescript
// stores/useAuthStore.ts — same as Agent App

// stores/usePortfolioStore.ts
interface PortfolioState {
  investment: Investment | null;
  navHistory: NAVPoint[];
  fees: FeesSummary | null;
  isLoading: boolean;
  fetchPortfolio: () => Promise<void>;
  fetchNAVHistory: (months?: number) => Promise<void>;
}

// stores/useDocumentStore.ts
interface DocumentState {
  documents: InvestorDocument[];
  statements: Statement[];
  fetchDocuments: () => Promise<void>;
  fetchStatements: (year?: number) => Promise<void>;
}

// stores/useProfileStore.ts
interface ProfileState {
  profile: InvestorProfile | null;
  referrals: Referral[];
  fetchProfile: () => Promise<void>;
  updateProfile: (data: Partial<InvestorProfile>) => Promise<void>;
  fetchReferrals: () => Promise<void>;
}
```

## 6.4 Key Differences from Agent App

| Feature | Agent App | Investor App |
|---------|-----------|--------------|
| Primary action | KYC onboarding | Portfolio viewing |
| Offline support | Yes (WatermelonDB) | No (always online) |
| Camera | Document scanner + OCR | Not needed |
| Maps/GPS | Yes (session tagging) | No |
| MLM tree | Full tree + commission engine | Simple referral link |
| Payments | No (agents don't pay) | Razorpay integration |
| Biometric | Agent app lock | Optional app lock |
| Complexity | High | Low-medium |
| Priority | Build first | Build second |
