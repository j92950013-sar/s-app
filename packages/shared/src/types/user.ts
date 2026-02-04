export type UserRole =
  | 'agent'
  | 'senior_agent'
  | 'team_leader'
  | 'investor'
  | 'prospect'
  | 'admin';

export type AgentRank = 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond' | 'crown';

export type InvestmentStatus =
  | 'pending_payment'
  | 'active'
  | 'locked'
  | 'redeemed'
  | 'partial_redemption';

export interface User {
  id: string;
  role: UserRole;
  phone: string;
  phoneVerified: boolean;
  email?: string;
  emailVerified: boolean;
  firstName: string;
  lastName?: string;
  fullName: string;
  dateOfBirth?: string;
  gender?: string;
  avatarUrl?: string;
  panNumber?: string;
  aadhaarLastFour?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  pincode?: string;
  country?: string;

  // Agent-specific fields
  agentCode?: string;
  referralCode?: string;
  referredBy?: string;
  referralPath?: string;
  agentRank?: AgentRank;
  rankPromotedAt?: string;
  totalInvestorsOnboarded?: number;
  totalAumGenerated?: number;
  isActive?: boolean;

  // Investor-specific fields
  investorCode?: string;
  onboardedBy?: string;
  accreditedInvestor?: boolean;
  suitabilityScore?: number;
  investmentStatus?: InvestmentStatus;

  // Metadata
  deviceId?: string;
  fcmToken?: string;
  lastLoginAt?: string;
  lastLocationLat?: number;
  lastLocationLng?: number;
  createdAt: string;
  updatedAt: string;
}
