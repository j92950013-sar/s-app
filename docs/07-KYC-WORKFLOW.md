# 07 — KYC WORKFLOW

## Full 28-Question Suitability Questionnaire

### Domain 1: Net Worth & Liquidity (25% weight)

**NW01:** What is your total net tangible assets (excluding primary residence)?
- lt_50l: <₹50L (score 0, AUTO-REJECT)
- 50l_1cr: ₹50L–₹1Cr (score 1)
- 1cr_2cr: ₹1Cr–₹2Cr (score 2)
- 2cr_5cr: ₹2Cr–₹5Cr (score 3)
- 5cr_10cr: ₹5Cr–₹10Cr (score 4)
- gt_10cr: >₹10Cr (score 5)

**NW02:** What is your total liquid assets (cash, FDs, mutual funds, stocks)?
- lt_25l: <₹25L (score 0)  |  25l_50l: ₹25L–₹50L (score 1)
- 50l_1cr: ₹50L–₹1Cr (score 2)  |  1cr_3cr: ₹1Cr–₹3Cr (score 3)
- 3cr_5cr: ₹3Cr–₹5Cr (score 4)  |  gt_5cr: >₹5Cr (score 5)

**NW03:** What is your annual income from all sources?
- lt_25l (0) | 25l_50l (1) | 50l_1cr (2) | 1cr_2cr (3) | 2cr_5cr (4) | gt_5cr (5)

**NW04:** What percentage of your total net worth would this investment represent?
- gt_50: >50% (score 0, WARNING) | 30_50: 30-50% (1) | 20_30: 20-30% (2) | 10_20: 10-20% (3) | 5_10: 5-10% (4) | lt_5: <5% (5)

**NW05:** Do you have an emergency fund covering 6+ months of expenses?
- no (0) | partial (2) | yes (4) | yes_12mo: Yes, 12+ months (5)

**NW06:** What is the value of your primary residence?
- no_property (0) | lt_50l (1) | 50l_1cr (2) | 1cr_3cr (3) | 3cr_5cr (4) | gt_5cr (5)

### Domain 2: Investment Experience (20% weight)

**IE01:** How many years have you been actively investing?
- lt_1 (0) | 1_3 (1) | 3_5 (2) | 5_10 (3) | 10_20 (4) | gt_20 (5)

**IE02:** Which asset classes have you invested in? (multi-select)
- Score 1 each (max 5): equities, bonds, real_estate, mutual_funds, alternatives

**IE03:** Have you previously invested in AIFs, PMS, or hedge funds?
- never (0) | considered (1) | once (2) | few_times (3) | regularly (4) | current_allocation (5)

**IE04:** Do you understand leverage, derivatives, and short selling?
- not_at_all (0) | basic (1) | moderate (2) | good (3) | expert (4) | professional (5)

**IE05:** What is the largest single investment loss you have experienced?
- never_lost (2) | lt_5pct (3) | 5_15pct (4) | 15_30pct (4) | 30_50pct (3) | gt_50pct (2)
(Note: some loss experience is positive — shows exposure to markets)

### Domain 3: Risk Tolerance (15% weight)

**RT01:** What is the maximum portfolio loss you can tolerate in a single year?
- 0pct (0, AUTO-REJECT) | lt_5 (1) | 5_10 (1) | 10_20 (2) | 20_30 (3) | 30_50 (4) | gt_50 (5)

**RT02:** If your investment dropped 30% in one month, what would you do?
- sell_all (0) | sell_some (1) | hold (3) | buy_more (5)

**RT03:** What is your investment time horizon for this allocation?
- lt_1yr (0, AUTO-REJECT) | 1_3yr (1) | 3_5yr (3) | 5_10yr (4) | gt_10yr (5)

**RT04:** Can you accept a 3-year lock-up period with no liquidity?
- no (0, AUTO-REJECT) | reluctant (1) | acceptable (3) | preferred (5)

**RT05:** How would you describe your risk preference?
- conservative (0) | moderately_conservative (1) | moderate (2) | moderately_aggressive (3) | aggressive (4) | very_aggressive (5)

### Domain 4: Source of Funds (15% weight)

**SF01:** Primary source of wealth?
- salary (2) | business (3) | inheritance (3) | investments (4) | other (1)

**SF02:** What is your current occupation?
- retired (2) | salaried (2) | business_owner (3) | professional (3) | senior_executive (4) | hni_family_office (5)

**SF03:** Will the funds come from a single source or multiple?
- single (3) | multiple_documented (4) | multiple_mixed (2)

**SF04:** Are there any legal or regulatory restrictions on your funds?
- yes (0, REVIEW) | no (5) | unsure (2)

### Domain 5: Accredited Investor Qualification (15% weight)

**AQ01:** Net tangible assets ≥ ₹2 Crore?
- no (0) | yes (5)

**AQ02:** Senior management position with 10+ years experience?
- no (0) | yes (5)

**AQ03:** Professional credentials (CA, CFA, MBA Finance, SEBI registered)?
- none (0) | one (3) | multiple (5)

**AQ04:** Prior Category III AIF investments?
- never (0) | once (2) | multiple (4) | current (5)

### Domain 6: Investment Objectives (10% weight)

**IO01:** Primary investment objective?
- preservation (1) | income (2) | growth (3) | aggressive_growth (4) | diversification (3)

**IO02:** Expected annual return?
- lt_8 (1) | 8_12 (2) | 12_18 (3) | 18_25 (4) | gt_25 (3, unrealistic → risk)

**IO03:** Acceptable volatility level?
- very_low (0) | low (1) | moderate (3) | high (4) | very_high (5)

**IO04:** Do you have ESG or ethical investment preferences?
- strict_esg (2) | prefer_esg (3) | no_preference (4) | performance_only (4)

## Scoring

```
Domain Score = Σ(question_score × question_weight) / Σ(max_score × question_weight) × 100
Total Score = Σ(domain_score × domain_weight)

Pass: ≥ 70
Conditional: 50-69 (needs additional docs)
Fail: < 50

Auto-Reject Triggers:
- Net assets < ₹50 Lakhs
- Risk tolerance = 0%
- Time horizon < 1 year
- Cannot accept lock-up
- Legal restrictions on funds
```
