# 03 — DATABASE SCHEMA

## 3.1 PostgreSQL Extensions

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";   -- UUID generation
CREATE EXTENSION IF NOT EXISTS "ltree";        -- Hierarchical tree (MLM referral)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";     -- Encryption functions
CREATE EXTENSION IF NOT EXISTS "pg_trgm";      -- Trigram text search (name search)
```

## 3.2 Enums

```sql
CREATE TYPE user_role AS ENUM ('agent', 'senior_agent', 'team_leader', 'investor', 'prospect', 'admin');
CREATE TYPE kyc_status AS ENUM ('draft', 'in_progress', 'pending_review', 'under_review', 'approved', 'rejected', 'expired');
CREATE TYPE document_type AS ENUM ('aadhaar_front', 'aadhaar_back', 'pan_card', 'driving_license_front', 'driving_license_back', 'passport_front', 'passport_back', 'voter_id_front', 'voter_id_back', 'bank_statement', 'address_proof', 'selfie', 'signature');
CREATE TYPE agent_rank AS ENUM ('bronze', 'silver', 'gold', 'platinum', 'diamond', 'crown');
CREATE TYPE commission_type AS ENUM ('direct_referral', 'override', 'recruitment_bonus', 'rank_achievement', 'monthly_pool');
CREATE TYPE payout_status AS ENUM ('pending', 'processing', 'completed', 'failed', 'reversed');
CREATE TYPE investment_status AS ENUM ('pending_payment', 'active', 'locked', 'redeemed', 'partial_redemption');
CREATE TYPE notification_channel AS ENUM ('push', 'sms', 'email', 'whatsapp');
CREATE TYPE questionnaire_domain AS ENUM ('net_worth', 'investment_experience', 'risk_tolerance', 'source_of_funds', 'accredited_qualification', 'investment_objectives');
```

## 3.3 Tables

### users
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role user_role NOT NULL,
    phone VARCHAR(15) NOT NULL UNIQUE,
    phone_verified BOOLEAN DEFAULT FALSE,
    email VARCHAR(255),
    email_verified BOOLEAN DEFAULT FALSE,
    password_hash VARCHAR(255),  -- bcrypt hash
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100),
    full_name VARCHAR(200) GENERATED ALWAYS AS (first_name || ' ' || COALESCE(last_name, '')) STORED,
    date_of_birth DATE,
    gender VARCHAR(10),
    avatar_url VARCHAR(500),
    pan_number VARCHAR(10),        -- Indian PAN (auto-filled from OCR)
    aadhaar_last_four VARCHAR(4),  -- Only last 4 digits stored
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(6),
    country VARCHAR(50) DEFAULT 'India',
    
    -- Agent-specific fields
    agent_code VARCHAR(20) UNIQUE,                    -- e.g., CIT-AG-00001
    referral_code VARCHAR(10) UNIQUE,                 -- Short code for sharing (nanoid)
    referred_by UUID REFERENCES users(id),            -- Who referred this agent
    referral_path ltree,                              -- ltree path: root.agent1.agent2.this_agent
    agent_rank agent_rank DEFAULT 'bronze',
    rank_promoted_at TIMESTAMPTZ,
    total_investors_onboarded INT DEFAULT 0,
    total_aum_generated NUMERIC(18,2) DEFAULT 0,     -- Total AUM from direct investors
    is_active BOOLEAN DEFAULT TRUE,
    
    -- Investor-specific fields
    investor_code VARCHAR(20) UNIQUE,                 -- e.g., CIT-INV-00001
    onboarded_by UUID REFERENCES users(id),           -- Agent who onboarded this investor
    accredited_investor BOOLEAN DEFAULT FALSE,
    suitability_score INT,                            -- 0-100 from questionnaire
    investment_status investment_status,
    
    -- Metadata
    device_id VARCHAR(255),
    fcm_token VARCHAR(500),
    last_login_at TIMESTAMPTZ,
    last_location_lat NUMERIC(10,7),
    last_location_lng NUMERIC(10,7),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    deleted_at TIMESTAMPTZ                           -- Soft delete
);

-- Indexes
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_agent_code ON users(agent_code);
CREATE INDEX idx_users_referral_code ON users(referral_code);
CREATE INDEX idx_users_referral_path ON users USING GIST(referral_path);
CREATE INDEX idx_users_referred_by ON users(referred_by);
CREATE INDEX idx_users_onboarded_by ON users(onboarded_by);
CREATE INDEX idx_users_full_name_trgm ON users USING GIN(full_name gin_trgm_ops);
```

### kyc_sessions
```sql
CREATE TABLE kyc_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_code VARCHAR(20) NOT NULL UNIQUE,         -- e.g., KYC-20240115-00001
    agent_id UUID NOT NULL REFERENCES users(id),
    investor_id UUID REFERENCES users(id),            -- Null until investor account created
    
    -- Investor basic info (entered by agent)
    investor_name VARCHAR(200) NOT NULL,
    investor_phone VARCHAR(15) NOT NULL,
    investor_email VARCHAR(255),
    investor_dob DATE,
    investor_gender VARCHAR(10),
    investor_pan VARCHAR(10),
    investor_address TEXT,
    investor_city VARCHAR(100),
    investor_state VARCHAR(100),
    investor_pincode VARCHAR(6),
    
    -- Session metadata
    status kyc_status DEFAULT 'draft',
    current_step INT DEFAULT 1,                       -- 1-8 (which step agent is on)
    total_steps INT DEFAULT 8,
    
    -- GPS location (where KYC was performed)
    gps_latitude NUMERIC(10,7),
    gps_longitude NUMERIC(10,7),
    gps_accuracy NUMERIC(6,2),                        -- Accuracy in meters
    location_address TEXT,                             -- Reverse geocoded address
    
    -- Suitability
    suitability_score INT,
    suitability_domain_scores JSONB,                  -- {"net_worth": 85, "risk_tolerance": 70, ...}
    suitability_passed BOOLEAN,
    auto_rejection_reason TEXT,
    
    -- Liveness & Face Match
    liveness_passed BOOLEAN,
    liveness_confidence NUMERIC(5,2),
    face_match_passed BOOLEAN,
    face_match_confidence NUMERIC(5,2),
    
    -- Consent & Signature
    consent_given BOOLEAN DEFAULT FALSE,
    consent_timestamp TIMESTAMPTZ,
    signature_image_key VARCHAR(500),                  -- S3 key for signature image
    ip_address INET,
    user_agent TEXT,
    
    -- Review
    reviewed_by UUID REFERENCES users(id),
    reviewed_at TIMESTAMPTZ,
    review_notes TEXT,
    rejection_reason TEXT,
    
    -- Sync
    is_synced BOOLEAN DEFAULT FALSE,                   -- For offline sessions
    synced_at TIMESTAMPTZ,
    local_session_id VARCHAR(100),                     -- WatermelonDB local ID
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '7 days')
);

CREATE INDEX idx_kyc_sessions_agent ON kyc_sessions(agent_id);
CREATE INDEX idx_kyc_sessions_investor ON kyc_sessions(investor_id);
CREATE INDEX idx_kyc_sessions_status ON kyc_sessions(status);
CREATE INDEX idx_kyc_sessions_phone ON kyc_sessions(investor_phone);
CREATE INDEX idx_kyc_sessions_created ON kyc_sessions(created_at DESC);
```

### documents
```sql
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES kyc_sessions(id) ON DELETE CASCADE,
    document_type document_type NOT NULL,
    
    -- Image storage
    original_image_key VARCHAR(500) NOT NULL,           -- S3 key: kyc/{session_id}/original/{type}.jpg
    cropped_image_key VARCHAR(500),                     -- S3 key: kyc/{session_id}/cropped/{type}.jpg
    thumbnail_key VARCHAR(500),                         -- S3 key: kyc/{session_id}/thumb/{type}.jpg
    image_width INT,
    image_height INT,
    file_size_bytes INT,
    mime_type VARCHAR(50) DEFAULT 'image/jpeg',
    
    -- OCR results
    ocr_raw_text TEXT,                                  -- Full OCR output
    ocr_structured JSONB,                               -- Structured: {"name": "...", "dob": "...", "id_number": "..."}
    ocr_confidence NUMERIC(5,2),                        -- Average confidence 0-100
    ocr_field_confidences JSONB,                        -- Per-field: {"name": 95.2, "dob": 87.5, ...}
    ocr_engine VARCHAR(20) DEFAULT 'ml_kit',            -- 'ml_kit' or 'tesseract'
    
    -- Agent verification
    agent_verified BOOLEAN DEFAULT FALSE,
    agent_corrections JSONB,                            -- Fields agent corrected: {"name": {"ocr": "JOHN", "corrected": "JOHN DOE"}}
    verified_at TIMESTAMPTZ,
    
    -- Quality
    blur_score NUMERIC(5,2),                            -- Image blur detection score
    brightness_score NUMERIC(5,2),
    is_readable BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_documents_session ON documents(session_id);
CREATE INDEX idx_documents_type ON documents(document_type);
CREATE UNIQUE INDEX idx_documents_session_type ON documents(session_id, document_type);
```

### questionnaire_responses
```sql
CREATE TABLE questionnaire_responses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES kyc_sessions(id) ON DELETE CASCADE,
    question_id VARCHAR(10) NOT NULL,                   -- e.g., NW01, IE03, RT05
    domain questionnaire_domain NOT NULL,
    question_text TEXT NOT NULL,
    answer_text TEXT NOT NULL,
    answer_value VARCHAR(50),                           -- Normalized answer code
    score INT NOT NULL DEFAULT 0,                       -- 0-5 points
    weight NUMERIC(4,2) NOT NULL,                       -- Domain weight (0.10 to 0.25)
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_questionnaire_session ON questionnaire_responses(session_id);
CREATE INDEX idx_questionnaire_domain ON questionnaire_responses(domain);
```

### commissions
```sql
CREATE TABLE commissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agent_id UUID NOT NULL REFERENCES users(id),
    source_event_type VARCHAR(50) NOT NULL,            -- 'investor_onboarded', 'agent_recruited', 'rank_promoted', 'monthly_pool'
    source_event_id UUID,                              -- Reference to the triggering event
    commission_type commission_type NOT NULL,
    
    -- Calculation
    base_amount NUMERIC(18,2) NOT NULL,                -- Base value (e.g., investment amount)
    rate NUMERIC(6,4) NOT NULL,                        -- Commission rate (e.g., 0.005 = 0.5%)
    gross_amount NUMERIC(18,2) NOT NULL,               -- base_amount * rate
    tds_rate NUMERIC(4,2) DEFAULT 10.00,               -- TDS deduction rate (10% for commission income)
    tds_amount NUMERIC(18,2),
    net_amount NUMERIC(18,2) NOT NULL,                 -- gross - tds
    
    -- MLM context
    level INT DEFAULT 0,                               -- 0 = direct, 1 = first level override, etc.
    from_investor_id UUID REFERENCES users(id),        -- Which investor triggered this
    from_agent_id UUID REFERENCES users(id),           -- Which downline agent triggered override
    
    -- Payout
    payout_id UUID REFERENCES payouts(id),
    is_paid BOOLEAN DEFAULT FALSE,
    paid_at TIMESTAMPTZ,
    
    -- Audit
    calculation_details JSONB,                         -- Full calculation breakdown for audit
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_commissions_agent ON commissions(agent_id);
CREATE INDEX idx_commissions_type ON commissions(commission_type);
CREATE INDEX idx_commissions_unpaid ON commissions(agent_id) WHERE is_paid = FALSE;
CREATE INDEX idx_commissions_created ON commissions(created_at DESC);
```

### payouts
```sql
CREATE TABLE payouts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agent_id UUID NOT NULL REFERENCES users(id),
    
    -- Amount
    gross_amount NUMERIC(18,2) NOT NULL,
    tds_amount NUMERIC(18,2) DEFAULT 0,
    net_amount NUMERIC(18,2) NOT NULL,
    commission_ids UUID[] NOT NULL,                    -- Array of commission IDs included
    
    -- Bank details
    bank_account_name VARCHAR(200),
    bank_account_number VARCHAR(20),
    bank_ifsc VARCHAR(11),
    bank_name VARCHAR(100),
    upi_id VARCHAR(100),
    
    -- RazorpayX Payout
    razorpayx_payout_id VARCHAR(50),
    razorpayx_status VARCHAR(30),
    razorpayx_utr VARCHAR(50),                        -- Unique Transaction Reference
    
    -- Status
    status payout_status DEFAULT 'pending',
    initiated_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    failure_reason TEXT,
    retry_count INT DEFAULT 0,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_payouts_agent ON payouts(agent_id);
CREATE INDEX idx_payouts_status ON payouts(status);
```

### investments
```sql
CREATE TABLE investments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    investor_id UUID NOT NULL REFERENCES users(id),
    kyc_session_id UUID REFERENCES kyc_sessions(id),
    
    -- Investment details
    scheme_name VARCHAR(200) DEFAULT 'CITADEL Alpha Fund',
    committed_amount NUMERIC(18,2) NOT NULL,           -- ₹1 Crore+
    invested_amount NUMERIC(18,2) DEFAULT 0,           -- Actual amount received
    current_nav NUMERIC(12,4),
    current_value NUMERIC(18,2),
    returns_absolute NUMERIC(18,2),
    returns_percentage NUMERIC(8,4),
    
    -- Status
    status investment_status DEFAULT 'pending_payment',
    lock_up_end_date DATE,
    
    -- Payment
    razorpay_order_id VARCHAR(50),
    razorpay_payment_id VARCHAR(50),
    payment_method VARCHAR(50),                        -- 'neft', 'rtgs', 'upi', 'razorpay'
    payment_received_at TIMESTAMPTZ,
    
    -- Fees
    management_fee_rate NUMERIC(4,2) DEFAULT 2.00,     -- 2% annually
    performance_fee_rate NUMERIC(4,2) DEFAULT 20.00,   -- 20% above hurdle
    hurdle_rate NUMERIC(4,2) DEFAULT 8.00,             -- 8% annual hurdle
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_investments_investor ON investments(investor_id);
CREATE INDEX idx_investments_status ON investments(status);
```

### referral_tree_snapshots
```sql
-- Monthly snapshots of the referral tree for commission calculations
CREATE TABLE referral_tree_snapshots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    snapshot_month DATE NOT NULL,                      -- First day of month
    agent_id UUID NOT NULL REFERENCES users(id),
    
    referral_path ltree NOT NULL,
    agent_rank agent_rank NOT NULL,
    direct_recruits INT DEFAULT 0,
    total_downline INT DEFAULT 0,
    direct_investors INT DEFAULT 0,
    total_team_investors INT DEFAULT 0,
    direct_aum NUMERIC(18,2) DEFAULT 0,
    total_team_aum NUMERIC(18,2) DEFAULT 0,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(snapshot_month, agent_id)
);

CREATE INDEX idx_snapshots_month ON referral_tree_snapshots(snapshot_month);
CREATE INDEX idx_snapshots_agent ON referral_tree_snapshots(agent_id);
CREATE INDEX idx_snapshots_path ON referral_tree_snapshots USING GIST(referral_path);
```

### audit_log
```sql
CREATE TABLE audit_log (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL,                      -- e.g., 'kyc.session.created', 'commission.calculated'
    resource_type VARCHAR(50),                         -- e.g., 'kyc_session', 'user', 'commission'
    resource_id UUID,
    
    old_value JSONB,
    new_value JSONB,
    
    ip_address INET,
    user_agent TEXT,
    gps_latitude NUMERIC(10,7),
    gps_longitude NUMERIC(10,7),
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_user ON audit_log(user_id);
CREATE INDEX idx_audit_action ON audit_log(action);
CREATE INDEX idx_audit_resource ON audit_log(resource_type, resource_id);
CREATE INDEX idx_audit_created ON audit_log(created_at DESC);
```

### otp_codes
```sql
CREATE TABLE otp_codes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    phone VARCHAR(15) NOT NULL,
    code VARCHAR(6) NOT NULL,
    purpose VARCHAR(30) NOT NULL,                      -- 'login', 'verify_phone', 'reset_password'
    attempts INT DEFAULT 0,
    max_attempts INT DEFAULT 3,
    is_used BOOLEAN DEFAULT FALSE,
    expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '5 minutes'),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_otp_phone ON otp_codes(phone, purpose);
CREATE INDEX idx_otp_expires ON otp_codes(expires_at);
```

### notifications
```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id),
    title VARCHAR(200) NOT NULL,
    body TEXT NOT NULL,
    channel notification_channel DEFAULT 'push',
    data JSONB,                                        -- Deep link payload
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMPTZ,
    sent_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id) WHERE is_read = FALSE;
```

### agent_bank_details
```sql
CREATE TABLE agent_bank_details (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agent_id UUID NOT NULL REFERENCES users(id),
    account_holder_name VARCHAR(200) NOT NULL,
    account_number VARCHAR(20) NOT NULL,
    ifsc_code VARCHAR(11) NOT NULL,
    bank_name VARCHAR(100) NOT NULL,
    branch_name VARCHAR(200),
    upi_id VARCHAR(100),
    is_primary BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    razorpayx_fund_account_id VARCHAR(50),            -- RazorpayX linked fund account
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_bank_agent ON agent_bank_details(agent_id);
```

## 3.4 ltree Setup for MLM Referral Tree

```sql
-- Example tree structure:
-- root
-- root.AG001                 (Top-level agent, no referrer)
-- root.AG001.AG002           (AG002 was referred by AG001)
-- root.AG001.AG002.AG005     (AG005 was referred by AG002)
-- root.AG001.AG003           (AG003 was referred by AG001)
-- root.AG004                 (Another top-level agent)

-- Query: Get all downlines of AG001 (unlimited depth)
SELECT * FROM users 
WHERE referral_path <@ 'root.AG001' 
AND referral_path != 'root.AG001';

-- Query: Get direct children of AG001 (depth = 1)
SELECT * FROM users 
WHERE referral_path ~ 'root.AG001.*{1}';

-- Query: Get downlines up to 5 levels deep
SELECT * FROM users 
WHERE referral_path <@ 'root.AG001' 
AND nlevel(referral_path) - nlevel('root.AG001'::ltree) BETWEEN 1 AND 5;

-- Query: Get ancestors (upline) of AG005
SELECT * FROM users 
WHERE referral_path @> 'root.AG001.AG002.AG005'
AND referral_path != 'root.AG001.AG002.AG005';

-- Query: Count downlines per level
SELECT 
    nlevel(referral_path) - nlevel('root.AG001'::ltree) AS level,
    COUNT(*) AS agent_count
FROM users 
WHERE referral_path <@ 'root.AG001'
AND referral_path != 'root.AG001'
GROUP BY level
ORDER BY level;
```

## 3.5 Database Functions

```sql
-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables
CREATE TRIGGER update_users_modtime BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_modified_column();
CREATE TRIGGER update_kyc_sessions_modtime BEFORE UPDATE ON kyc_sessions FOR EACH ROW EXECUTE FUNCTION update_modified_column();
CREATE TRIGGER update_investments_modtime BEFORE UPDATE ON investments FOR EACH ROW EXECUTE FUNCTION update_modified_column();
CREATE TRIGGER update_payouts_modtime BEFORE UPDATE ON payouts FOR EACH ROW EXECUTE FUNCTION update_modified_column();

-- Generate agent code
CREATE OR REPLACE FUNCTION generate_agent_code()
RETURNS TRIGGER AS $$
DECLARE
    next_num INT;
BEGIN
    IF NEW.role IN ('agent', 'senior_agent', 'team_leader') AND NEW.agent_code IS NULL THEN
        SELECT COALESCE(MAX(CAST(SUBSTRING(agent_code FROM 8) AS INT)), 0) + 1
        INTO next_num FROM users WHERE agent_code IS NOT NULL;
        NEW.agent_code := 'CIT-AG-' || LPAD(next_num::TEXT, 5, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER generate_agent_code_trigger BEFORE INSERT ON users FOR EACH ROW EXECUTE FUNCTION generate_agent_code();

-- Calculate suitability score from questionnaire
CREATE OR REPLACE FUNCTION calculate_suitability_score(p_session_id UUID)
RETURNS TABLE(total_score INT, domain_scores JSONB, passed BOOLEAN) AS $$
DECLARE
    domain_data RECORD;
    scores JSONB := '{}';
    total NUMERIC := 0;
BEGIN
    FOR domain_data IN
        SELECT domain, 
               SUM(score * weight) / SUM(weight) * 20 AS domain_score  -- Normalize to 0-100
        FROM questionnaire_responses
        WHERE session_id = p_session_id
        GROUP BY domain
    LOOP
        scores := scores || jsonb_build_object(domain_data.domain::TEXT, ROUND(domain_data.domain_score, 1));
        total := total + domain_data.domain_score;
    END LOOP;
    
    total := total / GREATEST((SELECT COUNT(DISTINCT domain) FROM questionnaire_responses WHERE session_id = p_session_id), 1);
    
    RETURN QUERY SELECT 
        ROUND(total)::INT,
        scores,
        total >= 70;
END;
$$ LANGUAGE plpgsql;
```
