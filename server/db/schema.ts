import { UserRole, RecordStatus } from '../../src/types';

export interface UserEntity {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  passwordHash: string;
  phone: string;
  district: string;
  taluka: string;
  role: UserRole;
  designation: string;
  active: boolean;
  createdAt: string;
  lastLogin: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: string;
}

export interface LandRecordEntity {
  id: string;
  surveyNumber: string;
  khataNumber: string;
  mutationNumber: string;
  ownerName: string;
  ownerNameMr?: string;
  ownerNameHi?: string;
  fatherName: string;
  fatherNameMr?: string;
  village: string;
  villageMr?: string;
  taluka: string;
  talukaMr?: string;
  district: string;
  districtMr?: string;
  state: string;
  area: string;
  areaHectares: number;
  landType: string;
  landTypeMr?: string;
  cropDetails: string;
  cropDetailsMr?: string;
  registrationDate: string;
  boundaryDetails: {
    north: string;
    south: string;
    east: string;
    west: string;
  };
  documentUrl: string;
  documentType: 'PDF' | 'JPG' | 'PNG';
  documentName: string;
  fileSize: string;
  fileBase64?: string;
  fileMimeType?: string;
  overallConfidence: number;
  status: RecordStatus;
  uploadedById: string;
  uploadedByName: string;
  assignedOfficerId?: string;
  assignedOfficerName?: string;
  uploadDate: string;
  verifiedDate?: string;
  verifiedBy?: string;
  verificationRemarks?: string;
  disputeRiskScore: number;
  disputeRiskLevel: 'Low' | 'Medium' | 'High';
  disputeReasons: string[];
  qrCodeData: string;
  digitalSignatureHash: string;
  gisCoordinates: { lat: number; lng: number };
  parcelPolygon: [number, number][];
  rawOcrText: string;
  fields: Record<string, {
    fieldName: string;
    label: string;
    value: string;
    confidence: number;
    ocrSource: string;
    aiCorrectedValue?: string;
    originalValue?: string;
    isLowConfidence: boolean;
    isMediumConfidence: boolean;
    isHighConfidence: boolean;
    status: 'pending' | 'accepted' | 'edited' | 'rejected';
    officerRemarks?: string;
  }>;
  processingTimeline: {
    stage: 'UPLOAD' | 'OCR' | 'AI_EXTRACTION' | 'CONFIDENCE' | 'VERIFICATION';
    title: string;
    description: string;
    status: 'pending' | 'in_progress' | 'completed' | 'failed';
    timestamp?: string;
    durationMs?: number;
    details?: string;
  }[];
  versions: {
    version: number;
    updatedAt: string;
    updatedBy: string;
    changesSummary: string;
  }[];
}

export interface OCRResultEntity {
  id: string;
  recordId: string;
  rawText: string;
  engine: string;
  languageDetected: string;
  confidence: number;
  extractedJson: Record<string, any>;
  createdAt: string;
}

export interface VerificationLogEntity {
  id: string;
  recordId: string;
  officerId: string;
  officerName: string;
  action: 'APPROVED' | 'REJECTED' | 'RETURNED' | 'FIELD_EDIT';
  comments: string;
  fieldEdits?: Record<string, { oldVal: string; newVal: string }>;
  timestamp: string;
}

export interface AuditLogEntity {
  id: string;
  recordId: string;
  surveyNumber?: string;
  user: string;
  role: string;
  action: string;
  oldValue: string;
  newValue: string;
  timestamp: string;
  ipAddress: string;
  device?: string;
  remarks?: string;
}

export interface GISParcelEntity {
  id: string;
  recordId: string;
  surveyNumber: string;
  village: string;
  district: string;
  state?: string;
  areaSqM: number;
  centroid: { lat: number; lng: number };
  polygon: [number, number][];
  status: string;
  riskScore: number;
  boundaryDescription: string;
}

export interface DisputeScoreEntity {
  id: string;
  recordId: string;
  surveyNumber: string;
  district: string;
  riskScore: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  courtCaseNumber?: string;
  courtName?: string;
  disputeType: string;
  reasons: string[];
  createdAt: string;
}

export interface TamperReportEntity {
  id: string;
  recordId: string;
  surveyNumber: string;
  reportType: 'HASH_MISMATCH' | 'UNAUTHORIZED_MUTATION' | 'BOUNDARY_OVERLAP' | 'FALSIFIED_SEAL';
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  reportedBy: string;
  status: 'INVESTIGATING' | 'RESOLVED' | 'ESCALATED';
  description: string;
  findings: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface NotificationEntity {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'OCR_COMPLETED' | 'VERIFICATION_ASSIGNED' | 'RECORD_APPROVED' | 'RECORD_REJECTED' | 'PASSWORD_RESET' | 'OFFICER_CREATED' | 'SYSTEM_ALERT';
  isRead: boolean;
  link?: string;
  createdAt: string;
}

export interface SessionEntity {
  id: string;
  userId: string;
  token: string;
  refreshToken: string;
  ipAddress: string;
  device: string;
  rememberMe: boolean;
  expiresAt: string;
  createdAt: string;
}
