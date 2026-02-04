# 01 — PROJECT OVERVIEW

## 1.1 Vision

CITADEL is a mobile-first investor onboarding platform for a **SEBI-registered Category III Alternative Investment Fund (AIF)** operating as a hedge fund in India. The platform enables field agents to onboard high-net-worth investors through a rigorous KYC process, with an MLM-style referral compensation model incentivizing agent recruitment and investor acquisition.

## 1.2 Two-App Architecture

### Agent App (Primary)
- Used by field agents who travel to investor locations
- Handles complete KYC: document capture → OCR auto-fill → suitability questionnaire → liveness check → digital signature → submission
- Offline-capable: agents work in areas with poor connectivity
- MLM dashboard: referral tree visualization, commission tracking, rank progression
- GPS-tagged sessions for audit compliance

### Investor App (Secondary)
- Used by onboarded investors to track their investment
- View portfolio: NAV, returns, statements
- Access documents: subscription agreement, KYC confirmation
- Communication: chat with assigned relationship manager
- Profile management: update contact info, nominee details
- Referral: share referral link to invite other investors (passive referral)

### Shared Backend
- Single Node.js + Express API serves both apps
- PostgreSQL database with role-based access control (RBAC)
- JWT authentication with role claims (`agent`, `investor`, `admin`)
- S3 document storage with presigned URLs
- Redis for session management and rate limiting

## 1.3 User Roles (In-Scope)

| Role | App | Description |
|------|-----|-------------|
| `agent` | Agent App | Field agent who performs KYC onboarding |
| `senior_agent` | Agent App | Experienced agent who can review submissions |
| `team_leader` | Agent App | Manages a team of agents, earns override commissions |
| `investor` | Investor App | Onboarded investor with active AIF investment |
| `prospect` | Investor App | Registered but not yet fully onboarded |

**Out of scope (Phase 2):** `super_admin`, `compliance_officer`, `fund_manager`

## 1.4 Business Model

### Investment Structure
- **Fund Type:** SEBI Category III AIF (hedge fund)
- **Minimum Investment:** ₹1 Crore (standard) / ₹25 Lakhs (accredited investors)
- **Lock-up Period:** 3 years (typical)
- **Management Fee:** 2% annually on committed capital
- **Performance Fee:** 20% above hurdle rate (carried interest)
- **Fund Currency:** INR

### Agent Compensation (MLM)
- **Direct Referral Commission:** 0.5% of investor's committed capital (one-time)
- **Override Commission:** Differential commission from downline agents (up to 5 levels)
- **Recruitment Bonus:** ₹5,000 per activated agent in downline
- **Rank Achievement Bonus:** One-time lump sum on rank promotion
- **Monthly Pool Bonus:** Top 1% of performers share 1% of total monthly AUM

### Investor Referral (Non-MLM)
- Investors can share a referral link
- ₹25,000 credit toward management fee per successful referral
- No multi-level structure for investor referrals

## 1.5 Core Flows

### Agent KYC Flow (8 Steps)
```
1. Create Session → Generate session ID, capture GPS, timestamp
2. Investor Basic Info → Name, phone, email, DOB (manual entry)
3. Document Capture → Camera scan with edge detection + perspective correction
4. OCR Auto-Fill → ML Kit extracts text → regex maps to form fields → agent verifies
5. Suitability Questionnaire → 28 questions across 6 domains (financial fitness)
6. Liveness Detection → Face capture with anti-spoofing
7. Face Match → Compare selfie vs. document photo
8. Consent & Signature → Digital signature pad → terms acceptance → submit
```

### Investor Onboarding Flow (Post-KYC)
```
1. Agent submits KYC → Status: pending_review
2. Backend validates → OCR confidence check, duplicate detection
3. Compliance review → Manual review by senior agent (Phase 2: compliance officer)
4. KYC Approved → Investor account created, credentials sent via SMS
5. Investor logs in → Sets password, views subscription agreement
6. Payment → ₹1 Crore+ via Razorpay (NEFT/RTGS for large amounts)
7. Investment Active → NAV tracking begins, dashboard populated
```

## 1.6 SEBI Category III AIF Requirements

- **Minimum Corpus:** ₹20 Crore
- **Minimum Investment per Investor:** ₹1 Crore
- **Maximum Investors per Scheme:** 1,000
- **Manager Commitment:** Minimum 5% of corpus or ₹10 Crore (whichever lower)
- **Accredited Investor Relaxation:** ₹25 Lakhs minimum if net worth ≥ ₹2 Crore
- **Reporting:** Quarterly portfolio disclosure, annual audit
- **Compliance:** PMLA (Prevention of Money Laundering Act), KYC norms

## 1.7 Terminology

| Term | Meaning |
|------|---------|
| AIF | Alternative Investment Fund |
| AUM | Assets Under Management |
| NAV | Net Asset Value |
| KYC | Know Your Customer |
| PAN | Permanent Account Number (Indian tax ID) |
| SEBI | Securities and Exchange Board of India |
| PMLA | Prevention of Money Laundering Act |
| DPDP | Digital Personal Data Protection Act 2023 |
| MLM | Multi-Level Marketing (agent referral structure) |
| ltree | PostgreSQL extension for hierarchical tree data |
| OCR | Optical Character Recognition |
| GPS | Global Positioning System (agent location tagging) |
| RBAC | Role-Based Access Control |
| JWT | JSON Web Token |
| OTP | One-Time Password |
