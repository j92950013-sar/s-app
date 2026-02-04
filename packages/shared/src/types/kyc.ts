export type KYCStatus =
  | 'draft'
  | 'in_progress'
  | 'pending_review'
  | 'under_review'
  | 'approved'
  | 'rejected'
  | 'expired';

export type DocumentType =
  | 'aadhaar_front'
  | 'aadhaar_back'
  | 'pan_card'
  | 'driving_license_front'
  | 'driving_license_back'
  | 'passport_front'
  | 'passport_back'
  | 'voter_id_front'
  | 'voter_id_back'
  | 'bank_statement'
  | 'address_proof'
  | 'selfie'
  | 'signature';

export type QuestionnaireDomain =
  | 'net_worth'
  | 'investment_experience'
  | 'risk_tolerance'
  | 'source_of_funds'
  | 'accredited_qualification'
  | 'investment_objectives';

export interface KYCSession {
  id: string;
  sessionCode?: string;
  agentId: string;
  investorId?: string;

  // Investor basic info
  investorName: string;
  investorPhone: string;
  investorEmail?: string;
  investorDob?: string;
  investorGender?: string;
  investorPan?: string;
  investorAddress?: string;
  investorCity?: string;
  investorState?: string;
  investorPincode?: string;

  // Session metadata
  status: KYCStatus;
  currentStep: number;
  totalSteps: number;

  // GPS location
  gpsLatitude?: number;
  gpsLongitude?: number;
  gpsAccuracy?: number;
  locationAddress?: string;

  // Suitability
  suitabilityScore?: number;
  suitabilityDomainScores?: Record<QuestionnaireDomain, number>;
  suitabilityPassed?: boolean;
  autoRejectionReason?: string;

  // Liveness & Face Match
  livenessPassed?: boolean;
  livenessConfidence?: number;
  faceMatchPassed?: boolean;
  faceMatchConfidence?: number;

  // Consent & Signature
  consentGiven: boolean;
  consentTimestamp?: string;
  signatureImageKey?: string;
  ipAddress?: string;
  userAgent?: string;

  // Review
  reviewedBy?: string;
  reviewedAt?: string;
  reviewNotes?: string;
  rejectionReason?: string;

  // Sync
  isSynced: boolean;
  syncedAt?: string;
  localSessionId?: string;

  createdAt: string;
  updatedAt: string;
  expiresAt?: string;
}

export interface Document {
  id: string;
  sessionId: string;
  documentType: DocumentType;

  // Image storage
  originalImageKey: string;
  croppedImageKey?: string;
  thumbnailKey?: string;
  imageWidth?: number;
  imageHeight?: number;
  fileSizeBytes?: number;
  mimeType: string;

  // OCR results
  ocrRawText?: string;
  ocrStructured?: Record<string, any>;
  ocrConfidence?: number;
  ocrFieldConfidences?: Record<string, number>;
  ocrEngine?: 'ml_kit' | 'tesseract';

  // Agent verification
  agentVerified: boolean;
  agentCorrections?: Record<string, any>;
  verifiedAt?: string;

  // Quality
  blurScore?: number;
  brightnessScore?: number;
  isReadable: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface QuestionnaireResponse {
  id: string;
  sessionId: string;
  questionId: string;
  domain: QuestionnaireDomain;
  questionText: string;
  answerText: string;
  answerValue: string;
  score: number;
  weight: number;
  createdAt: string;
}
