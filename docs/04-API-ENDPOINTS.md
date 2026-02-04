# 04 — API ENDPOINTS

**Base URL:** `https://api.citadelfund.in/v1`
**Auth:** Bearer JWT token in `Authorization` header
**Content-Type:** `application/json` (unless file upload)

## 4.1 Authentication

### POST /auth/otp/send
Send OTP to phone number (login or registration).
```json
// Request
{ "phone": "+919876543210", "purpose": "login" }

// Response 200
{ "success": true, "message": "OTP sent", "expires_in": 300, "retry_after": 30 }
```

### POST /auth/otp/verify
Verify OTP and get tokens.
```json
// Request
{ "phone": "+919876543210", "code": "123456", "purpose": "login", "device_id": "abc-123", "fcm_token": "fcm_xxx" }

// Response 200 (Existing User)
{ 
  "access_token": "eyJ...", 
  "refresh_token": "eyJ...", 
  "expires_in": 3600,
  "user": { "id": "uuid", "role": "agent", "first_name": "Rahul", "agent_code": "CIT-AG-00001" }
}

// Response 200 (New User — needs registration)
{ "is_new_user": true, "temp_token": "eyJ...", "phone": "+919876543210" }
```

### POST /auth/register
Register new agent (requires temp_token from OTP verify).
```json
// Request (Headers: Authorization: Bearer {temp_token})
{
  "first_name": "Rahul",
  "last_name": "Sharma",
  "email": "rahul@example.com",
  "date_of_birth": "1990-05-15",
  "referral_code": "CIT7X9K",          // Optional: who referred this agent
  "pan_number": "ABCDE1234F"
}

// Response 201
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "user": { "id": "uuid", "role": "agent", "agent_code": "CIT-AG-00042", "referral_code": "R8K2M5" }
}
```

### POST /auth/refresh
Refresh access token.
```json
// Request
{ "refresh_token": "eyJ..." }

// Response 200
{ "access_token": "eyJ...", "refresh_token": "eyJ...", "expires_in": 3600 }
```

### POST /auth/logout
Invalidate refresh token.
```json
// Request
{ "refresh_token": "eyJ..." }

// Response 200
{ "success": true }
```

---

## 4.2 KYC Sessions (Agent App)

### POST /kyc/sessions
Create new KYC session.
```json
// Request
{
  "investor_name": "Amit Patel",
  "investor_phone": "+919898989898",
  "investor_email": "amit@example.com",
  "gps_latitude": 22.5726,
  "gps_longitude": 88.3639,
  "gps_accuracy": 15.5
}

// Response 201
{
  "id": "uuid",
  "session_code": "KYC-20260202-00001",
  "status": "draft",
  "current_step": 1,
  "created_at": "2026-02-02T12:00:00Z"
}
```

### GET /kyc/sessions
List agent's KYC sessions (paginated).
```
GET /kyc/sessions?status=draft,in_progress&page=1&limit=20&sort=-created_at

// Response 200
{
  "sessions": [...],
  "pagination": { "page": 1, "limit": 20, "total": 45, "pages": 3 }
}
```

### GET /kyc/sessions/:id
Get full KYC session details.
```json
// Response 200
{
  "id": "uuid",
  "session_code": "KYC-20260202-00001",
  "status": "in_progress",
  "current_step": 4,
  "investor_name": "Amit Patel",
  "investor_phone": "+919898989898",
  "documents": [...],
  "questionnaire_responses": [...],
  "suitability_score": null,
  "liveness_passed": null,
  "face_match_passed": null,
  "consent_given": false,
  "created_at": "...",
  "updated_at": "..."
}
```

### PATCH /kyc/sessions/:id
Update session (step progression, basic info updates).
```json
// Request
{
  "current_step": 5,
  "investor_dob": "1985-03-20",
  "investor_pan": "ABCDE1234F",
  "investor_address": "123 Park Street, Kolkata",
  "investor_city": "Kolkata",
  "investor_state": "West Bengal",
  "investor_pincode": "700016"
}

// Response 200
{ "id": "uuid", "status": "in_progress", "current_step": 5, "updated_at": "..." }
```

### POST /kyc/sessions/:id/submit
Submit completed KYC for review.
```json
// Request
{ "consent_given": true, "consent_timestamp": "2026-02-02T14:30:00Z" }

// Response 200
{ "id": "uuid", "status": "pending_review", "submitted_at": "..." }
```

---

## 4.3 Documents (Agent App)

### POST /kyc/sessions/:sessionId/documents/upload-url
Get presigned S3 upload URL.
```json
// Request
{ "document_type": "pan_card", "mime_type": "image/jpeg", "file_size": 245000 }

// Response 200
{
  "upload_url": "https://citadel-docs.s3.amazonaws.com/kyc/uuid/original/pan_card.jpg?X-Amz-...",
  "document_id": "uuid",
  "s3_key": "kyc/session-uuid/original/pan_card.jpg",
  "expires_in": 300
}
```

### POST /kyc/sessions/:sessionId/documents/:docId/confirm
Confirm upload complete and trigger OCR.
```json
// Request
{ "s3_key": "kyc/session-uuid/original/pan_card.jpg" }

// Response 200
{
  "id": "uuid",
  "document_type": "pan_card",
  "ocr_status": "processing",
  "message": "Document uploaded. OCR processing..."
}
```

### GET /kyc/sessions/:sessionId/documents/:docId/ocr
Get OCR results for a document.
```json
// Response 200
{
  "id": "uuid",
  "document_type": "pan_card",
  "ocr_raw_text": "INCOME TAX DEPARTMENT\nGOVT OF INDIA\nAMIT KUMAR PATEL\nFather's Name: RAJESH PATEL\n...",
  "ocr_structured": {
    "name": "AMIT KUMAR PATEL",
    "fathers_name": "RAJESH PATEL",
    "dob": "20/03/1985",
    "pan_number": "ABCDE1234F"
  },
  "ocr_confidence": 92.5,
  "ocr_field_confidences": {
    "name": 96.8,
    "fathers_name": 91.2,
    "dob": 88.5,
    "pan_number": 98.1
  }
}
```

### PATCH /kyc/sessions/:sessionId/documents/:docId/verify
Agent verifies/corrects OCR data.
```json
// Request
{
  "agent_verified": true,
  "agent_corrections": {
    "name": { "ocr_value": "AMIT KUMAR PATEL", "corrected_value": "AMIT KUMAR PATEL" },
    "dob": { "ocr_value": "20/03/1985", "corrected_value": "1985-03-20" }
  }
}

// Response 200
{ "id": "uuid", "agent_verified": true, "verified_at": "..." }
```

---

## 4.4 Questionnaire (Agent App)

### GET /kyc/questionnaire
Get full questionnaire template.
```json
// Response 200
{
  "domains": [
    {
      "id": "net_worth",
      "name": "Net Worth & Liquidity",
      "weight": 0.25,
      "questions": [
        {
          "id": "NW01",
          "text": "What is your total net tangible assets (excluding primary residence)?",
          "type": "single_choice",
          "options": [
            { "value": "lt_50l", "label": "Less than ₹50 Lakhs", "score": 0 },
            { "value": "50l_1cr", "label": "₹50 Lakhs — ₹1 Crore", "score": 1 },
            { "value": "1cr_2cr", "label": "₹1 Crore — ₹2 Crore", "score": 2 },
            { "value": "2cr_5cr", "label": "₹2 Crore — ₹5 Crore", "score": 3 },
            { "value": "5cr_10cr", "label": "₹5 Crore — ₹10 Crore", "score": 4 },
            { "value": "gt_10cr", "label": "More than ₹10 Crore", "score": 5 }
          ],
          "auto_reject_if": "lt_50l"
        }
      ]
    }
  ]
}
```

### POST /kyc/sessions/:sessionId/questionnaire
Submit questionnaire responses.
```json
// Request
{
  "responses": [
    { "question_id": "NW01", "answer_value": "2cr_5cr" },
    { "question_id": "NW02", "answer_value": "1cr_2cr" },
    ...
  ]
}

// Response 200
{
  "suitability_score": 78,
  "domain_scores": { "net_worth": 85, "investment_experience": 72, "risk_tolerance": 68, "source_of_funds": 80, "accredited_qualification": 90, "investment_objectives": 75 },
  "passed": true,
  "auto_rejection": null
}
```

---

## 4.5 Liveness & Face Match (Agent App)

### POST /kyc/sessions/:sessionId/liveness
Submit liveness check result (performed on-device).
```json
// Request
{
  "liveness_passed": true,
  "liveness_confidence": 97.5,
  "selfie_image_key": "kyc/session-uuid/selfie/live_capture.jpg",
  "anti_spoofing_score": 0.98
}

// Response 200
{ "liveness_passed": true, "confidence": 97.5 }
```

### POST /kyc/sessions/:sessionId/face-match
Compare selfie with document photo.
```json
// Request
{
  "selfie_key": "kyc/session-uuid/selfie/live_capture.jpg",
  "document_key": "kyc/session-uuid/cropped/aadhaar_front.jpg"
}

// Response 200
{
  "match": true,
  "confidence": 94.2,
  "threshold": 80.0,
  "message": "Face match successful"
}
```

---

## 4.6 Referral & MLM (Agent App)

### GET /referral/tree
Get agent's referral tree.
```json
// Query: ?depth=3&include_stats=true

// Response 200
{
  "agent": { "id": "uuid", "name": "Rahul Sharma", "rank": "gold", "agent_code": "CIT-AG-00001" },
  "stats": {
    "direct_recruits": 12,
    "total_downline": 47,
    "total_investors": 23,
    "total_aum": 2500000000,
    "this_month_commissions": 125000
  },
  "children": [
    {
      "agent": { "id": "uuid", "name": "Priya Singh", "rank": "silver", "agent_code": "CIT-AG-00015" },
      "stats": { "direct_recruits": 5, "total_downline": 8, "total_investors": 6, "total_aum": 600000000 },
      "children": [...]
    }
  ]
}
```

### GET /referral/commissions
Get agent's commission history.
```
GET /referral/commissions?from=2026-01-01&to=2026-01-31&type=direct_referral&page=1&limit=20

// Response 200
{
  "commissions": [
    {
      "id": "uuid",
      "type": "direct_referral",
      "investor_name": "Amit Patel",
      "base_amount": 10000000,
      "rate": 0.005,
      "gross_amount": 50000,
      "tds_amount": 5000,
      "net_amount": 45000,
      "is_paid": true,
      "paid_at": "2026-01-15T10:00:00Z"
    }
  ],
  "totals": { "gross": 175000, "tds": 17500, "net": 157500 },
  "pagination": { "page": 1, "limit": 20, "total": 8, "pages": 1 }
}
```

### GET /referral/rank
Get rank info and next rank requirements.
```json
// Response 200
{
  "current_rank": "silver",
  "rank_since": "2025-11-20T00:00:00Z",
  "next_rank": "gold",
  "requirements": {
    "direct_recruits": { "current": 8, "required": 10 },
    "total_team_investors": { "current": 14, "required": 20 },
    "total_team_aum": { "current": 1200000000, "required": 2000000000 },
    "active_downline_silver": { "current": 2, "required": 3 }
  },
  "progress_percentage": 65
}
```

### GET /referral/payouts
Get payout history.
```
GET /referral/payouts?page=1&limit=20

// Response 200
{
  "payouts": [
    {
      "id": "uuid",
      "net_amount": 157500,
      "status": "completed",
      "bank_name": "HDFC Bank",
      "account_last_four": "4321",
      "utr": "HDFC26020200001",
      "completed_at": "2026-02-01T10:00:00Z"
    }
  ],
  "pagination": {...}
}
```

---

## 4.7 Investor App Endpoints

### GET /investor/portfolio
```json
// Response 200
{
  "investment": {
    "scheme_name": "CITADEL Alpha Fund",
    "committed_amount": 10000000,
    "invested_amount": 10000000,
    "current_nav": 112.45,
    "current_value": 11245000,
    "returns_absolute": 1245000,
    "returns_percentage": 12.45,
    "status": "active",
    "lock_up_end_date": "2029-02-02"
  },
  "nav_history": [
    { "date": "2026-01-01", "nav": 100.00 },
    { "date": "2026-02-01", "nav": 112.45 }
  ],
  "fees": {
    "management_fee_ytd": 16438,
    "performance_fee_ytd": 0
  }
}
```

### GET /investor/documents
List investor's KYC documents and agreements.
```json
// Response 200
{
  "documents": [
    { "type": "subscription_agreement", "name": "Subscription Agreement", "url": "presigned_url", "uploaded_at": "..." },
    { "type": "kyc_confirmation", "name": "KYC Confirmation", "url": "presigned_url" },
    { "type": "pan_card", "name": "PAN Card", "url": "presigned_url" }
  ]
}
```

### GET /investor/statements
Get periodic account statements.
```
GET /investor/statements?year=2026

// Response 200
{
  "statements": [
    { "period": "January 2026", "url": "presigned_url", "generated_at": "2026-02-01" }
  ]
}
```

### GET /investor/profile
### PATCH /investor/profile
```json
// PATCH Request
{
  "email": "newemail@example.com",
  "address_line1": "456 New Address",
  "nominee_name": "Spouse Name",
  "nominee_relationship": "Spouse",
  "nominee_pan": "FGHIJ5678K"
}
```

---

## 4.8 Sync (Agent App — Offline)

### POST /sync/pull
Pull server changes since last sync.
```json
// Request
{ "last_pulled_at": "2026-02-01T10:00:00Z" }

// Response 200
{
  "changes": {
    "kyc_sessions": {
      "created": [...],
      "updated": [...],
      "deleted": ["uuid1", "uuid2"]
    },
    "documents": { "created": [...], "updated": [...], "deleted": [] }
  },
  "timestamp": "2026-02-02T12:00:00Z"
}
```

### POST /sync/push
Push local changes to server.
```json
// Request
{
  "changes": {
    "kyc_sessions": {
      "created": [{ "id": "local-uuid", "investor_name": "...", ... }],
      "updated": [{ "id": "server-uuid", "current_step": 5, ... }],
      "deleted": []
    },
    "documents": { "created": [...], "updated": [...], "deleted": [] }
  },
  "last_pulled_at": "2026-02-02T12:00:00Z"
}

// Response 200
{ "success": true, "conflicts": [], "timestamp": "2026-02-02T12:01:00Z" }
```

---

## 4.9 Notifications

### GET /notifications
```
GET /notifications?page=1&limit=20&unread_only=true

// Response 200
{
  "notifications": [
    {
      "id": "uuid",
      "title": "KYC Approved",
      "body": "Amit Patel's KYC has been approved. Commission credited.",
      "data": { "type": "kyc_approved", "session_id": "uuid" },
      "is_read": false,
      "created_at": "2026-02-02T10:00:00Z"
    }
  ],
  "unread_count": 5,
  "pagination": {...}
}
```

### PATCH /notifications/:id/read
Mark notification as read.

### POST /notifications/read-all
Mark all as read.

---

## 4.10 Upload (Generic File Upload)

### POST /upload/presigned
Get presigned S3 upload URL (generic).
```json
// Request
{ "filename": "selfie.jpg", "content_type": "image/jpeg", "folder": "kyc/session-uuid/selfie" }

// Response 200
{
  "upload_url": "https://citadel-docs.s3.amazonaws.com/...",
  "s3_key": "kyc/session-uuid/selfie/selfie.jpg",
  "public_url": "https://cdn.citadelfund.in/kyc/session-uuid/selfie/selfie.jpg",
  "expires_in": 300
}
```
