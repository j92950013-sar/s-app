# 09 — MLM REFERRAL ENGINE

## 9.1 Tree Structure (Hybrid Unilevel)

Unlike binary MLM, CITADEL uses a **unilevel structure** — each agent can recruit unlimited direct downlines. This is simpler and more natural for a field agent network.

```
              [Root Admin]
             /      |      \
        [AG001]  [AG004]  [AG007]           Level 0 (Top Agents)
       /    \       |
  [AG002] [AG003] [AG005]                   Level 1
    |       |
  [AG006] [AG008]                           Level 2
    |
  [AG009]                                   Level 3
```

**PostgreSQL ltree paths:**
```
AG001 → root.AG001
AG002 → root.AG001.AG002
AG006 → root.AG001.AG002.AG006
AG009 → root.AG001.AG002.AG006.AG009
```

## 9.2 Agent Ranks

| Rank | Requirements | Direct Referral Rate | Override Levels |
|------|-------------|---------------------|-----------------|
| **Bronze** | Default (new agent) | 0.3% | 1 level |
| **Silver** | 5 direct recruits + 10 investors + ₹5Cr team AUM | 0.4% | 2 levels |
| **Gold** | 10 recruits + 20 investors + ₹20Cr AUM + 3 Silver downlines | 0.5% | 3 levels |
| **Platinum** | 20 recruits + 50 investors + ₹50Cr AUM + 5 Gold downlines | 0.6% | 4 levels |
| **Diamond** | 30 recruits + 100 investors + ₹100Cr AUM + 3 Platinum | 0.7% | 5 levels |
| **Crown** | 50 recruits + 200 investors + ₹250Cr AUM + 3 Diamond | 0.8% | 5 levels |

## 9.3 Commission Types

### 1. Direct Referral Commission
Earned when an investor you onboarded makes their investment.

```
Commission = Investor's Committed Capital × Agent's Direct Referral Rate

Example (Gold Agent):
₹1,00,00,000 (₹1 Cr) × 0.5% = ₹50,000
```

### 2. Override (Differential) Commission
Earned from downline agents' investor onboardings, based on rank differential.

```
Override = Investor's Capital × (Your Rate - Downline's Rate)

Example:
- You (Gold): 0.5% rate
- Your downline (Bronze): 0.3% rate
- Downline onboards ₹1 Cr investor

Override = ₹1,00,00,000 × (0.5% - 0.3%) = ₹1,00,00,000 × 0.2% = ₹20,000

Rules:
- Only earns override if YOUR rank rate > downline's rank rate
- Override calculated up to N levels deep (based on your rank)
- If intermediate agent has same/higher rank, override chain breaks
```

### 3. Recruitment Bonus
One-time bonus when a recruited agent completes their first investor onboarding.

| Your Rank | Bonus per Activated Agent |
|-----------|--------------------------|
| Bronze | ₹2,000 |
| Silver | ₹3,000 |
| Gold | ₹5,000 |
| Platinum | ₹7,500 |
| Diamond | ₹10,000 |
| Crown | ₹15,000 |

### 4. Rank Achievement Bonus
One-time bonus on rank promotion.

| New Rank | Bonus |
|----------|-------|
| Silver | ₹10,000 |
| Gold | ₹25,000 |
| Platinum | ₹75,000 |
| Diamond | ₹2,00,000 |
| Crown | ₹5,00,000 |

### 5. Monthly Pool Bonus
Top 1% of agents (by monthly team AUM growth) share 0.1% of total monthly new AUM.

```
Pool = Total New AUM This Month × 0.1%
Each qualifying agent gets: Pool / Number of Qualifying Agents

Example:
- Total new AUM this month: ₹50 Cr
- Pool: ₹50,00,00,000 × 0.001 = ₹5,00,000
- Top 1% = 5 agents (out of 500)
- Each gets: ₹5,00,000 / 5 = ₹1,00,000
```

## 9.4 Commission Calculation Engine

```typescript
// services/commission/calculateCommission.ts

interface CommissionInput {
  investorId: string;
  investmentAmount: number;
  onboardingAgentId: string;
}

interface CommissionOutput {
  commissions: Array<{
    agentId: string;
    type: 'direct_referral' | 'override';
    grossAmount: number;
    rate: number;
    level: number;
    fromAgentId?: string;
  }>;
}

// Rank-based commission rates
const RANK_RATES: Record<string, number> = {
  bronze: 0.003,    // 0.3%
  silver: 0.004,    // 0.4%
  gold: 0.005,      // 0.5%
  platinum: 0.006,  // 0.6%
  diamond: 0.007,   // 0.7%
  crown: 0.008,     // 0.8%
};

const RANK_OVERRIDE_LEVELS: Record<string, number> = {
  bronze: 1, silver: 2, gold: 3, platinum: 4, diamond: 5, crown: 5,
};

export async function calculateInvestorCommissions(
  input: CommissionInput,
  db: Database
): Promise<CommissionOutput> {
  const commissions: CommissionOutput['commissions'] = [];
  
  // 1. Get the onboarding agent
  const agent = await db.query(`SELECT * FROM users WHERE id = $1`, [input.onboardingAgentId]);
  
  // 2. Direct Referral Commission
  const directRate = RANK_RATES[agent.agent_rank];
  commissions.push({
    agentId: agent.id,
    type: 'direct_referral',
    grossAmount: input.investmentAmount * directRate,
    rate: directRate,
    level: 0,
  });
  
  // 3. Override Commissions — walk up the tree
  const ancestors = await db.query(`
    SELECT u.id, u.agent_rank, u.referral_path,
           nlevel(u.referral_path) as depth
    FROM users u
    WHERE u.referral_path @> $1::ltree
      AND u.referral_path != $1::ltree
      AND u.is_active = true
    ORDER BY nlevel(u.referral_path) DESC
  `, [agent.referral_path]);
  
  let previousRate = directRate;
  let levelFromAgent = 0;
  
  for (const ancestor of ancestors) {
    levelFromAgent++;
    const ancestorRate = RANK_RATES[ancestor.agent_rank];
    const maxOverrideLevels = RANK_OVERRIDE_LEVELS[ancestor.agent_rank];
    
    // Check if this ancestor is within their override depth
    if (levelFromAgent > maxOverrideLevels) continue;
    
    // Override = rate differential
    const differential = ancestorRate - previousRate;
    
    if (differential > 0) {
      commissions.push({
        agentId: ancestor.id,
        type: 'override',
        grossAmount: input.investmentAmount * differential,
        rate: differential,
        level: levelFromAgent,
        fromAgentId: input.onboardingAgentId,
      });
      previousRate = ancestorRate;
    }
    
    // If ancestor has same or higher rank, break the chain
    // (no one above them earns from this transaction)
    if (ancestorRate >= RANK_RATES['crown']) break;
  }
  
  return { commissions };
}
```

## 9.5 SQL: Commission Queries

```sql
-- Calculate total pending commissions for an agent
SELECT 
    commission_type,
    COUNT(*) as count,
    SUM(gross_amount) as total_gross,
    SUM(tds_amount) as total_tds,
    SUM(net_amount) as total_net
FROM commissions
WHERE agent_id = $1
  AND is_paid = FALSE
GROUP BY commission_type;

-- Get agent's full downline with stats (for tree visualization)
WITH RECURSIVE downline AS (
    SELECT id, first_name, last_name, agent_rank, referral_path, referred_by,
           1 as level
    FROM users
    WHERE referred_by = $1  -- Starting agent
    
    UNION ALL
    
    SELECT u.id, u.first_name, u.last_name, u.agent_rank, u.referral_path, u.referred_by,
           d.level + 1
    FROM users u
    INNER JOIN downline d ON u.referred_by = d.id
    WHERE d.level < 5  -- Max 5 levels deep
)
SELECT 
    d.*,
    COALESCE(stats.investor_count, 0) as investor_count,
    COALESCE(stats.total_aum, 0) as total_aum
FROM downline d
LEFT JOIN LATERAL (
    SELECT COUNT(*) as investor_count, SUM(i.committed_amount) as total_aum
    FROM investments i
    JOIN kyc_sessions ks ON i.kyc_session_id = ks.id
    WHERE ks.agent_id = d.id AND i.status = 'active'
) stats ON true
ORDER BY d.level, d.first_name;

-- Check rank eligibility
SELECT
    u.id,
    u.agent_rank,
    (SELECT COUNT(*) FROM users WHERE referred_by = u.id AND is_active = true) as direct_recruits,
    (SELECT COUNT(*) FROM users WHERE referral_path <@ u.referral_path AND referral_path != u.referral_path) as total_downline,
    u.total_investors_onboarded,
    u.total_aum_generated,
    (SELECT COUNT(*) FROM users WHERE referred_by = u.id AND agent_rank >= 'silver') as silver_plus_downlines,
    (SELECT COUNT(*) FROM users WHERE referred_by = u.id AND agent_rank >= 'gold') as gold_plus_downlines,
    (SELECT COUNT(*) FROM users WHERE referred_by = u.id AND agent_rank >= 'platinum') as platinum_plus_downlines,
    (SELECT COUNT(*) FROM users WHERE referred_by = u.id AND agent_rank >= 'diamond') as diamond_plus_downlines
FROM users u
WHERE u.id = $1;
```

## 9.6 Anti-Gaming Measures

1. **Minimum investment validation** — Commissions only on investments ≥ ₹1 Crore
2. **KYC must be approved** — No commission on pending/rejected KYC
3. **Self-referral block** — Agent cannot onboard themselves or immediate family (same phone prefix/address check)
4. **Velocity limit** — Max 5 investor onboardings per agent per day
5. **Commission cap** — Monthly commission capped at ₹10,00,000 per agent
6. **Payout hold** — New agents: 30-day hold on first payout
7. **Clawback** — If investor redeems within 6 months, commission is reversed
8. **Duplicate detection** — Same investor PAN/phone can't be onboarded twice

## 9.7 Payout Flow

```
1. Agent requests payout (min ₹1,000 balance)
2. System aggregates unpaid commissions
3. Calculates TDS @ 10% (Section 194H — commission income)
4. Creates payout record (status: pending)
5. BullMQ job: Process payout via RazorpayX
6. RazorpayX API: Create Payout to agent's bank account
7. Webhook: RazorpayX confirms transfer (UTR received)
8. Update payout status → completed
9. Mark commissions as paid
10. Send push notification to agent
11. Generate TDS certificate (Form 16A)
```

### RazorpayX Payout API

```typescript
// services/payout/razorpayxPayout.ts
import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function createPayout(
  fundAccountId: string,
  amount: number,  // in paise
  referenceId: string,
) {
  const payout = await razorpay.payouts.create({
    account_number: process.env.RAZORPAYX_ACCOUNT_NUMBER,
    fund_account_id: fundAccountId,
    amount,
    currency: 'INR',
    mode: 'IMPS',  // or 'NEFT', 'UPI'
    purpose: 'payout',
    queue_if_low_balance: true,
    reference_id: referenceId,
    narration: `CITADEL Commission Payout`,
  });
  
  return payout;
}
```
