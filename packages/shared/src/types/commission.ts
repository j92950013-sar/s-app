export type CommissionType =
  | 'direct_referral'
  | 'override'
  | 'recruitment_bonus'
  | 'rank_achievement'
  | 'monthly_pool';

export type PayoutStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'reversed';

export interface Commission {
  id: string;
  agentId: string;
  sourceEventType: string;
  sourceEventId?: string;
  commissionType: CommissionType;

  // Calculation
  baseAmount: number;
  rate: number;
  grossAmount: number;
  tdsRate: number;
  tdsAmount?: number;
  netAmount: number;

  // MLM context
  level: number;
  fromInvestorId?: string;
  fromAgentId?: string;

  // Payout
  payoutId?: string;
  isPaid: boolean;
  paidAt?: string;

  // Audit
  calculationDetails?: Record<string, any>;
  createdAt: string;
}

export interface Payout {
  id: string;
  agentId: string;

  // Amount
  grossAmount: number;
  tdsAmount: number;
  netAmount: number;
  commissionIds: string[];

  // Bank details
  bankAccountName?: string;
  bankAccountNumber?: string;
  bankIfsc?: string;
  bankName?: string;
  upiId?: string;

  // RazorpayX Payout
  razorpayxPayoutId?: string;
  razorpayxStatus?: string;
  razorpayxUtr?: string;

  // Status
  status: PayoutStatus;
  initiatedAt?: string;
  completedAt?: string;
  failureReason?: string;
  retryCount: number;

  createdAt: string;
  updatedAt: string;
}

export interface ReferralStats {
  directRecruits: number;
  totalDownline: number;
  directInvestors: number;
  totalTeamInvestors: number;
  directAum: number;
  totalTeamAum: number;
  thisMonthCommissions: number;
}

export interface RankInfo {
  currentRank: string;
  rankSince?: string;
  nextRank?: string;
  requirements?: {
    directRecruits: { current: number; required: number };
    totalTeamInvestors: { current: number; required: number };
    totalTeamAum: { current: number; required: number };
    [key: string]: { current: number; required: number };
  };
  progressPercentage?: number;
}
