export type UserRole = 'GOVERNMENT_OFFICER' | 'VERIFICATION_OFFICER' | 'DISTRICT_ADMIN' | 'CITIZEN';

export type LanguageCode = 'en' | 'hi' | 'mr' | 'bn' | 'te' | 'ta' | 'gu' | 'kn' | 'ml' | 'pa' | 'or';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  region: string;
  flag?: string;
  sampleRecordTerm: string;
}

export type NavigationTab = 
  | 'dashboard'
  | 'upload_record'
  | 'processing_status'
  | 'verification_queue'
  | 'records_list'
  | 'semantic_search'
  | 'gis_map'
  | 'analytics'
  | 'audit_logs'
  | 'user_management'
  | 'integrations'
  | 'citizen_portal'
  | 'submitted_records'
  | 'notifications'
  | 'profile'
  | 'approved_records'
  | 'rejected_records'
  | 'audit_history'
  | 'district_records'
  | 'reports'
  | 'settings'
  | 'search_records'
  | 'my_downloads'
  | 'help';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  district: string;
  designation: string;
  phone?: string;
  avatar?: string;
  active: boolean;
  lastLogin?: string;
}

export type RecordStatus = 
  | 'Draft' 
  | 'Uploaded' 
  | 'Processing' 
  | 'Pending Verification' 
  | 'Verified' 
  | 'Published' 
  | 'Rejected' 
  | 'Correction Required';

export interface ExtractedField {
  fieldName: string;
  label: string;
  value: string;
  confidence: number; // 0 to 100
  ocrSource: string;
  aiCorrectedValue?: string;
  originalValue?: string;
  isLowConfidence: boolean; // < 70
  isMediumConfidence: boolean; // 70 - 95
  isHighConfidence: boolean; // > 95
  status: 'accepted' | 'edited' | 'rejected' | 'pending';
  officerRemarks?: string;
}

export interface ProcessingTimelineStep {
  stage: string;
  title: string;
  description: string;
  status: 'completed' | 'in_progress' | 'pending' | 'failed';
  timestamp?: string;
  durationMs?: number;
  details?: string;
}

export interface LandRecord {
  id: string;
  surveyNumber: string;
  khataNumber: string;
  mutationNumber: string;
  hissaNumber?: string;
  cultivatorName?: string;
  assessmentTax?: string;
  ownerName: string;
  ownerNameMr?: string;
  fatherName: string;
  village: string;
  taluka: string;
  district: string;
  state: string;
  area: string;
  landType: string;
  cropDetails: string;
  registrationDate: string;
  boundaryDetails: {
    north: string;
    south: string;
    east: string;
    west: string;
  };
  rawOcrText: string;
  documentUrl: string;
  documentType: 'PDF' | 'PNG' | 'JPG';
  documentName: string;
  fileSize: string;
  fileBase64?: string;
  fileMimeType?: string;
  overallConfidence: number;
  status: RecordStatus;
  assignedOfficerId?: string;
  assignedOfficerName?: string;
  uploadDate: string;
  verifiedDate?: string;
  verifiedBy?: string;
  verificationRemarks?: string;
  disputeRiskScore: number; // 0-100
  disputeRiskLevel: 'Low' | 'Medium' | 'High';
  disputeReasons?: string[];
  qrCodeData: string;
  digitalSignatureHash: string;
  gisCoordinates: {
    lat: number;
    lng: number;
  };
  parcelPolygon: [number, number][]; // Leaflet polygon coordinates [lat, lng]
  processingTimeline: ProcessingTimelineStep[];
  fields: Record<string, ExtractedField>;
  versions: {
    version: number;
    updatedAt: string;
    updatedBy: string;
    changesSummary: string;
    snapshot?: Record<string, string>;
  }[];
}

export interface AuditLogEntry {
  id: string;
  recordId: string;
  surveyNumber?: string;
  user: string;
  role: UserRole;
  action: string;
  oldValue: string;
  newValue: string;
  timestamp: string;
  ipAddress: string;
  remarks?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  error?: string;
}

export interface AnalyticsSummary {
  totalRecords: number;
  recordsUploadedToday: number;
  pendingCount: number;
  approvedCount: number;
  approvedToday: number;
  rejectedCount: number;
  rejectedToday: number;
  highRiskCount: number;
  ocrAccuracy: number;
  averageConfidence: number;
  activeOfficersCount: number;
  verificationAccuracy: number;
  averageProcessingTimeMin: number;
  monthlyDigitization: { month: string; uploads: number; verified: number }[];
  officerProductivity: { officer: string; uploaded: number; verified: number; accuracy: number; pending: number }[];
  districtStats: { district: string; total: number; verified: number; pending: number; riskRate: number }[];
  riskDistribution: { level: string; count: number; percentage: number }[];
}
