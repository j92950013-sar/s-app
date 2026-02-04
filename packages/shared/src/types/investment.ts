export interface Investment {
  id: string;
  investorId: string;
  kycSessionId?: string;

  // Investment details
  schemeName: string;
  committedAmount: number;
  investedAmount: number;
  currentNav?: number;
  currentValue?: number;
  returnsAbsolute?: number;
  returnsPercentage?: number;

  // Status
  status: 'pending_payment' | 'active' | 'locked' | 'redeemed' | 'partial_redemption';
  lockUpEndDate?: string;

  // Payment
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  paymentMethod?: string;
  paymentReceivedAt?: string;

  // Fees
  managementFeeRate: number;
  performanceFeeRate: number;
  hurdleRate: number;

  createdAt: string;
  updatedAt: string;
}

export interface NAVPoint {
  date: string;
  nav: number;
}

export interface FeesSummary {
  managementFeeYtd: number;
  performanceFeeYtd: number;
}
