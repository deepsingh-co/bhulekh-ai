import { LandRecord, AuditLogEntry, User } from '../src/types';

export const INITIAL_USERS: User[] = [
  {
    id: 'usr_gov_01',
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@bhulekh.gov.in',
    role: 'GOVERNMENT_OFFICER',
    district: 'Nashik',
    designation: 'Taluka Revenue Inspector',
    phone: '+91 98230 44102',
    active: true,
    lastLogin: '2026-09-18 09:30 AM',
  },
  {
    id: 'usr_ver_01',
    name: 'Dr. Sunita Kulkarni',
    email: 'sunita.kulkarni@bhulekh.gov.in',
    role: 'VERIFICATION_OFFICER',
    district: 'Nashik',
    designation: 'Senior Tehsildar & Record Verifier',
    phone: '+91 94222 18944',
    active: true,
    lastLogin: '2026-09-18 10:15 AM',
  },
  {
    id: 'usr_adm_01',
    name: 'Vikramaditya Patil, IAS',
    email: 'dm.nashik@maharashtra.gov.in',
    role: 'DISTRICT_ADMIN',
    district: 'Nashik',
    designation: 'District Magistrate & Collector',
    phone: '+91 94000 00108',
    active: true,
    lastLogin: '2026-09-18 08:45 AM',
  },
  {
    id: 'usr_cit_01',
    name: 'Anurudh Singh',
    email: 'anurudh.singh@gmail.com',
    role: 'CITIZEN',
    district: 'Nashik',
    designation: 'Landowner / Citizen',
    phone: '+91 98901 22390',
    active: true,
    lastLogin: '2026-09-18 11:10 AM',
  },
  {
    id: 'usr_gov_02',
    name: 'Amitabh Verma',
    email: 'amitabh.verma@bhulekh.gov.in',
    role: 'GOVERNMENT_OFFICER',
    district: 'Pune',
    designation: 'Assistant Land Records Officer',
    phone: '+91 97654 32109',
    active: true,
    lastLogin: '2026-09-17 04:20 PM',
  },
  {
    id: 'usr_ver_02',
    name: 'Pooja Deshmukh',
    email: 'pooja.deshmukh@bhulekh.gov.in',
    role: 'VERIFICATION_OFFICER',
    district: 'Pune',
    designation: 'Sub-Divisional Verification Magistrate',
    phone: '+91 98811 55678',
    active: true,
    lastLogin: '2026-09-18 10:40 AM',
  }
];

export const INITIAL_RECORDS: LandRecord[] = [
  {
    id: 'BHL-MH-NSK-2026-001',
    surveyNumber: '142/3B',
    khataNumber: 'KH-8841',
    mutationNumber: 'MUT/2026/0491',
    ownerName: 'Anurudh Singh',
    fatherName: 'Late Balwant Singh',
    village: 'Trimbak',
    taluka: 'Trimbakeshwar',
    district: 'Nashik',
    state: 'Maharashtra',
    area: '2.45 Hectares (6.05 Acres)',
    landType: 'Agricultural (Bagayat - Irrigated)',
    cropDetails: 'Kharif: Grapes & Pomegranate, Rabi: Gram (Chana)',
    registrationDate: '2023-04-18',
    boundaryDetails: {
      north: 'Survey No. 142/3A (Pramod Gaikwad)',
      south: 'Village Panchayat Canal & Road',
      east: 'Survey No. 143 (Forest Boundary)',
      west: 'Survey No. 141 (Bhaurao More)'
    },
    rawOcrText: `महाराष्ट्र शासन - महसूल व वन विभाग
गाव नमुना सात (अधिकार अभिलेख पत्रक)
गाव: त्र्यंबक | तालुका: त्र्यंबकेश्वर | जिल्हा: नाशिक
भूमापन क्रमांक व उपविभाग: 142/3B | खाते क्रमांक: 8841
भोगवटादाराचे नाव: अनुरुध सिंह बलवंत सिंह
फेरफार क्रमांक: MUT/2026/0491
क्षेत्र: 2 हेक्टर 45 आर | आकार किंवा जुडी रु.: 14.50
इतर हक्क व बोजा: बँक ऑफ बडोदा कर्ज बोजा रु. 4,50,000/-`,
    documentUrl: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80',
    documentType: 'PDF',
    documentName: 'Satbara_Extract_142_3B_Trimbak.pdf',
    fileSize: '2.4 MB',
    overallConfidence: 96.8,
    status: 'Published',
    assignedOfficerId: 'usr_ver_01',
    assignedOfficerName: 'Dr. Sunita Kulkarni',
    uploadDate: '2026-09-10',
    verifiedDate: '2026-09-11',
    verifiedBy: 'Dr. Sunita Kulkarni (Senior Tehsildar)',
    verificationRemarks: 'All 14 attributes cross-verified with Jamabandi register 2024-25. QR watermarking executed.',
    disputeRiskScore: 12,
    disputeRiskLevel: 'Low',
    disputeReasons: [],
    qrCodeData: 'BHULEKH-GOV-IN|ID:BHL-MH-NSK-2026-001|SURVEY:142/3B|OWNER:ANURUDH_SINGH|VERIFIED:TRUE|DIGITAL_SIG:SHA256:7f4a9b3c',
    digitalSignatureHash: '0x8f27cb4190e3d2aa801bfe5c2a6114e9f73619db5ce492c',
    gisCoordinates: { lat: 19.9325, lng: 73.5312 },
    parcelPolygon: [
      [19.9315, 73.5298],
      [19.9340, 73.5305],
      [19.9335, 73.5332],
      [19.9310, 73.5325],
      [19.9315, 73.5298]
    ],
    processingTimeline: [
      { stage: 'UPLOAD', title: 'Scanned Document Uploaded', description: 'Original high-res archival scan received from Collectorate portal', status: 'completed', timestamp: '2026-09-10 10:14:02', durationMs: 1200 },
      { stage: 'OCR', title: 'Sarvam Vision OCR Engine', description: 'Bilingual Devanagari & Latin character text extraction complete', status: 'completed', timestamp: '2026-09-10 10:14:08', durationMs: 6400 },
      { stage: 'AI_EXTRACTION', title: 'Groq / Ollama Validation', description: 'Parsed legal entities, survey fractions, and khata numbers', status: 'completed', timestamp: '2026-09-10 10:14:14', durationMs: 5800 },
      { stage: 'CONFIDENCE', title: 'Confidence Engine Evaluation', description: 'Overall index 96.8% - Qualified for automated AI confidence tier', status: 'completed', timestamp: '2026-09-10 10:14:16', durationMs: 800 },
      { stage: 'VERIFICATION', title: 'Tehsildar Digital Endorsement', description: 'Signed and approved into District Land Ledger', status: 'completed', timestamp: '2026-09-11 11:20:00', durationMs: 0 }
    ],
    fields: {
      ownerName: { fieldName: 'ownerName', label: 'Owner Name', value: 'Anurudh Singh', confidence: 99.2, ocrSource: 'अनुरुध सिंह', aiCorrectedValue: 'Anurudh Singh', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      fatherName: { fieldName: 'fatherName', label: "Father's Name", value: 'Balwant Singh', confidence: 97.4, ocrSource: 'बलवंत सिंह', aiCorrectedValue: 'Balwant Singh', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      surveyNumber: { fieldName: 'surveyNumber', label: 'Survey Number', value: '142/3B', confidence: 98.9, ocrSource: '142/3B', aiCorrectedValue: '142/3B', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      khataNumber: { fieldName: 'khataNumber', label: 'Khata Number', value: 'KH-8841', confidence: 96.5, ocrSource: '8841', aiCorrectedValue: 'KH-8841', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      mutationNumber: { fieldName: 'mutationNumber', label: 'Mutation Number', value: 'MUT/2026/0491', confidence: 95.8, ocrSource: 'MUT/2026/0491', aiCorrectedValue: 'MUT/2026/0491', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      village: { fieldName: 'village', label: 'Village', value: 'Trimbak', confidence: 99.1, ocrSource: 'त्र्यंबक', aiCorrectedValue: 'Trimbak', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      taluka: { fieldName: 'taluka', label: 'Taluka', value: 'Trimbakeshwar', confidence: 98.6, ocrSource: 'त्र्यंबकेश्वर', aiCorrectedValue: 'Trimbakeshwar', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      district: { fieldName: 'district', label: 'District', value: 'Nashik', confidence: 99.5, ocrSource: 'नाशिक', aiCorrectedValue: 'Nashik', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      state: { fieldName: 'state', label: 'State', value: 'Maharashtra', confidence: 99.8, ocrSource: 'महाराष्ट्र', aiCorrectedValue: 'Maharashtra', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      area: { fieldName: 'area', label: 'Land Area', value: '2.45 Hectares', confidence: 96.0, ocrSource: '2 हेक्टर 45 आर', aiCorrectedValue: '2.45 Hectares', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      landType: { fieldName: 'landType', label: 'Land Type', value: 'Agricultural (Bagayat)', confidence: 94.7, ocrSource: 'जिरायत / बागायत', aiCorrectedValue: 'Agricultural (Bagayat)', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'accepted' },
      cropDetails: { fieldName: 'cropDetails', label: 'Crop Details', value: 'Grapes, Pomegranate & Gram', confidence: 92.4, ocrSource: 'द्राक्षे, डाळिंब, हरभरा', aiCorrectedValue: 'Grapes, Pomegranate & Gram', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'accepted' },
      registrationDate: { fieldName: 'registrationDate', label: 'Registration Date', value: '2023-04-18', confidence: 98.1, ocrSource: '18/04/2023', aiCorrectedValue: '2023-04-18', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      boundaryDetails: { fieldName: 'boundaryDetails', label: 'Boundary Details', value: 'N: S.No 142/3A, S: Panchayat Road, E: S.No 143, W: S.No 141', confidence: 93.8, ocrSource: 'उत्तर: 142/3A, दक्षिण: रस्ता, पूर्व: 143, पश्चिम: 141', aiCorrectedValue: 'N: S.No 142/3A, S: Panchayat Road, E: S.No 143, W: S.No 141', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'accepted' }
    },
    versions: [
      { version: 1, updatedAt: '2026-09-10 10:14:16', updatedBy: 'System AI OCR', changesSummary: 'Initial structured AI extraction' },
      { version: 2, updatedAt: '2026-09-11 11:20:00', updatedBy: 'Dr. Sunita Kulkarni', changesSummary: 'Official certification and state registry publication' }
    ]
  },
  {
    id: 'BHL-MH-NSK-2026-002',
    surveyNumber: '89/1A',
    khataNumber: 'KH-4109',
    mutationNumber: 'MUT/2026/0312',
    ownerName: 'Devidas Eknath Shinde',
    fatherName: 'Eknath Shinde',
    village: 'Deolali',
    taluka: 'Nashik',
    district: 'Nashik',
    state: 'Maharashtra',
    area: '1.18 Hectares (2.91 Acres)',
    landType: 'Agricultural (Jirayat)',
    cropDetails: 'Kharif: Soybean, Rabi: Onion & Garlic',
    registrationDate: '2022-11-04',
    boundaryDetails: {
      north: 'Survey No. 89/1B (Kisan Sonawane)',
      south: 'Godavari Right Bank Canal',
      east: 'Survey No. 90 (Govind Jadhav)',
      west: 'District PWD Road'
    },
    rawOcrText: `गाव नमुना सात - अधिकार अभिलेख
गाव: देवळाली, तालुका: नाशिक, जिल्हा: नाशिक
भूमापन क्र.: 89/1A | खाते क्र.: 4109
खातेदाराचे नाव: देविदास एकनाथ शिंदे
क्षेत्र: 1 हेक्टर 18 आर | फेरफार: 312
भोगवटादार वर्ग: 1 (अविभाज्य)
नोंदणी दिनांक: 04/11/2022`,
    documentUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
    documentType: 'JPG',
    documentName: 'Scan_Deolali_89_1A.jpg',
    fileSize: '3.1 MB',
    overallConfidence: 84.5,
    status: 'Pending Verification',
    assignedOfficerId: 'usr_ver_01',
    assignedOfficerName: 'Dr. Sunita Kulkarni',
    uploadDate: '2026-09-18',
    disputeRiskScore: 48,
    disputeRiskLevel: 'Medium',
    disputeReasons: ['Faded ink on boundary description', 'Requires verification with Cadastral map parcel overlay'],
    qrCodeData: 'BHULEKH-GOV-IN|ID:BHL-MH-NSK-2026-002|SURVEY:89/1A|OWNER:DEVIDAS_SHINDE|STATUS:PENDING',
    digitalSignatureHash: '0x33e8b7d901a8f9c4261882d415712eab318c',
    gisCoordinates: { lat: 19.9458, lng: 73.8341 },
    parcelPolygon: [
      [19.9440, 73.8320],
      [19.9472, 73.8335],
      [19.9465, 73.8360],
      [19.9438, 73.8350],
      [19.9440, 73.8320]
    ],
    processingTimeline: [
      { stage: 'UPLOAD', title: 'Scanned Document Uploaded', description: 'Uploaded by Officer Rajesh Sharma (Taluka Inspector)', status: 'completed', timestamp: '2026-09-18 09:45:10', durationMs: 950 },
      { stage: 'OCR', title: 'Sarvam Vision OCR Engine', description: 'OCR identified Devanagari text with 86% clarity score', status: 'completed', timestamp: '2026-09-18 09:45:18', durationMs: 8100 },
      { stage: 'AI_EXTRACTION', title: 'Groq / Ollama Validation', description: 'Structured JSON created; flag raised on faded boundary text', status: 'completed', timestamp: '2026-09-18 09:45:25', durationMs: 6700 },
      { stage: 'CONFIDENCE', title: 'Confidence Engine Evaluation', description: 'Confidence 84.5% (Tier 70-95%): Routed to Verification Queue', status: 'completed', timestamp: '2026-09-18 09:45:27', durationMs: 600 },
      { stage: 'VERIFICATION', title: 'Awaiting Human Verification', description: 'Assigned to Verification Officer Dr. Sunita Kulkarni', status: 'in_progress', timestamp: '2026-09-18 09:45:30' }
    ],
    fields: {
      ownerName: { fieldName: 'ownerName', label: 'Owner Name', value: 'Devidas Eknath Shinde', confidence: 91.2, ocrSource: 'देविदास एकनाथ शिंदे', aiCorrectedValue: 'Devidas Eknath Shinde', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      fatherName: { fieldName: 'fatherName', label: "Father's Name", value: 'Eknath Shinde', confidence: 89.0, ocrSource: 'एकनाथ शिंदे', aiCorrectedValue: 'Eknath Shinde', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      surveyNumber: { fieldName: 'surveyNumber', label: 'Survey Number', value: '89/1A', confidence: 94.0, ocrSource: '89/1A', aiCorrectedValue: '89/1A', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      khataNumber: { fieldName: 'khataNumber', label: 'Khata Number', value: 'KH-4109', confidence: 88.5, ocrSource: '4109', aiCorrectedValue: 'KH-4109', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      mutationNumber: { fieldName: 'mutationNumber', label: 'Mutation Number', value: 'MUT/2026/0312', confidence: 86.4, ocrSource: '312', aiCorrectedValue: 'MUT/2026/0312', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      village: { fieldName: 'village', label: 'Village', value: 'Deolali', confidence: 96.0, ocrSource: 'देवळाली', aiCorrectedValue: 'Deolali', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      taluka: { fieldName: 'taluka', label: 'Taluka', value: 'Nashik', confidence: 95.5, ocrSource: 'नाशिक', aiCorrectedValue: 'Nashik', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      district: { fieldName: 'district', label: 'District', value: 'Nashik', confidence: 98.0, ocrSource: 'नाशिक', aiCorrectedValue: 'Nashik', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      state: { fieldName: 'state', label: 'State', value: 'Maharashtra', confidence: 99.0, ocrSource: 'महाराष्ट्र', aiCorrectedValue: 'Maharashtra', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      area: { fieldName: 'area', label: 'Land Area', value: '1.18 Hectares', confidence: 88.2, ocrSource: '1 हेक्टर 18 आर', aiCorrectedValue: '1.18 Hectares', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      landType: { fieldName: 'landType', label: 'Land Type', value: 'Agricultural (Jirayat)', confidence: 76.5, ocrSource: 'जिरायत कोरडवाहू', aiCorrectedValue: 'Agricultural (Jirayat)', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      cropDetails: { fieldName: 'cropDetails', label: 'Crop Details', value: 'Soybean, Onion & Garlic', confidence: 78.0, ocrSource: 'सोयाबीन, कांदा', aiCorrectedValue: 'Soybean, Onion & Garlic', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      registrationDate: { fieldName: 'registrationDate', label: 'Registration Date', value: '2022-11-04', confidence: 85.0, ocrSource: '04/11/2022', aiCorrectedValue: '2022-11-04', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      boundaryDetails: { fieldName: 'boundaryDetails', label: 'Boundary Details', value: 'N: S.No 89/1B, S: Godavari Canal, E: S.No 90, W: PWD Road', confidence: 68.5, ocrSource: 'उत्तर 89/1B.. कालवा.. रस्ता', aiCorrectedValue: 'N: S.No 89/1B, S: Godavari Canal, E: S.No 90, W: PWD Road', isLowConfidence: true, isMediumConfidence: false, isHighConfidence: false, status: 'pending' }
    },
    versions: [
      { version: 1, updatedAt: '2026-09-18 09:45:27', updatedBy: 'System AI OCR', changesSummary: 'Initial extraction with 1 low confidence field highlighted' }
    ]
  },
  {
    id: 'BHL-MH-NSK-2026-003',
    surveyNumber: '215/2',
    khataNumber: 'KH-1904',
    mutationNumber: 'MUT/2025/1108',
    ownerName: 'Sunita Ramesh Gite',
    fatherName: 'Ramesh Gite',
    village: 'Igatpuri',
    taluka: 'Igatpuri',
    district: 'Nashik',
    state: 'Maharashtra',
    area: '0.85 Hectares (2.10 Acres)',
    landType: 'Residential / NA Sanctioned',
    cropDetails: 'Non-Agricultural (Plotting layout approved)',
    registrationDate: '2021-08-14',
    boundaryDetails: {
      north: 'State Highway 44',
      south: 'Survey No. 216/1 (Tribal Welfare Trust)',
      east: 'Nala Drainage Line',
      west: 'Survey No. 215/1'
    },
    rawOcrText: `ना-पीकी जमीन / अकृषिक नोंदवही
इगतपुरी नगरपरिषद हद्द, भूमापन 215/2
खातेदार: सुनिता रमेश गीते
मंजूर अकृषिक क्षेत्र: 85 आर (0.85 हेक्टर)
विशेष शेरा: मोजणी नकाशा संलग्न, कोर्ट दावा प्रलंबित क्र. 412/2024`,
    documentUrl: 'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1200&q=80',
    documentType: 'PDF',
    documentName: 'NA_Order_215_2_Igatpuri.pdf',
    fileSize: '4.2 MB',
    overallConfidence: 64.2,
    status: 'Pending Verification',
    assignedOfficerId: 'usr_ver_01',
    assignedOfficerName: 'Dr. Sunita Kulkarni',
    uploadDate: '2026-09-17',
    disputeRiskScore: 82,
    disputeRiskLevel: 'High',
    disputeReasons: ['Civil Court Suit pending No. 412/2024 mentioned in remarks', 'Low OCR confidence on owner father name', 'Border overlap dispute with adjacent plot 215/1'],
    qrCodeData: 'BHULEKH-GOV-IN|ID:BHL-MH-NSK-2026-003|SURVEY:215/2|RISK:HIGH',
    digitalSignatureHash: '0x9910ac7e45b1288da310cf6',
    gisCoordinates: { lat: 19.6985, lng: 73.5620 },
    parcelPolygon: [
      [19.6970, 73.5605],
      [19.7000, 73.5615],
      [19.6995, 73.5640],
      [19.6968, 73.5630],
      [19.6970, 73.5605]
    ],
    processingTimeline: [
      { stage: 'UPLOAD', title: 'Scanned Document Uploaded', description: 'Collectorate revenue branch uploaded vintage registry document', status: 'completed', timestamp: '2026-09-17 14:02:11' },
      { stage: 'OCR', title: 'Sarvam Vision OCR Engine', description: 'Detected aged handwritten Devanagari text overlay', status: 'completed', timestamp: '2026-09-17 14:02:22' },
      { stage: 'AI_EXTRACTION', title: 'Groq / Ollama Validation', description: 'Extracted NA sanction details; detected legal dispute clause', status: 'completed', timestamp: '2026-09-17 14:02:30' },
      { stage: 'CONFIDENCE', title: 'Confidence Engine Evaluation', description: 'Low Confidence 64.2% (< 70%): Critical alert flagged RED', status: 'completed', timestamp: '2026-09-17 14:02:32' },
      { stage: 'VERIFICATION', title: 'Human Officer Review Mandated', description: 'Pending Senior Magistrate manual review and boundary check', status: 'in_progress', timestamp: '2026-09-17 14:02:35' }
    ],
    fields: {
      ownerName: { fieldName: 'ownerName', label: 'Owner Name', value: 'Sunita Ramesh Gite', confidence: 71.0, ocrSource: 'सुनिता रमेश गीते', aiCorrectedValue: 'Sunita Ramesh Gite', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      fatherName: { fieldName: 'fatherName', label: "Father's Name", value: 'Ramesh Gite', confidence: 62.5, ocrSource: 'र[..]श गीते', aiCorrectedValue: 'Ramesh Gite', isLowConfidence: true, isMediumConfidence: false, isHighConfidence: false, status: 'pending' },
      surveyNumber: { fieldName: 'surveyNumber', label: 'Survey Number', value: '215/2', confidence: 91.0, ocrSource: '215/2', aiCorrectedValue: '215/2', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      khataNumber: { fieldName: 'khataNumber', label: 'Khata Number', value: 'KH-1904', confidence: 66.8, ocrSource: '1904?', aiCorrectedValue: 'KH-1904', isLowConfidence: true, isMediumConfidence: false, isHighConfidence: false, status: 'pending' },
      mutationNumber: { fieldName: 'mutationNumber', label: 'Mutation Number', value: 'MUT/2025/1108', confidence: 85.0, ocrSource: '1108', aiCorrectedValue: 'MUT/2025/1108', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      village: { fieldName: 'village', label: 'Village', value: 'Igatpuri', confidence: 94.0, ocrSource: 'इगतपुरी', aiCorrectedValue: 'Igatpuri', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      taluka: { fieldName: 'taluka', label: 'Taluka', value: 'Igatpuri', confidence: 93.5, ocrSource: 'इगतपुरी', aiCorrectedValue: 'Igatpuri', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      district: { fieldName: 'district', label: 'District', value: 'Nashik', confidence: 98.0, ocrSource: 'नाशिक', aiCorrectedValue: 'Nashik', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      state: { fieldName: 'state', label: 'State', value: 'Maharashtra', confidence: 99.0, ocrSource: 'महाराष्ट्र', aiCorrectedValue: 'Maharashtra', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      area: { fieldName: 'area', label: 'Land Area', value: '0.85 Hectares', confidence: 68.0, ocrSource: '85 आर (0.85)', aiCorrectedValue: '0.85 Hectares', isLowConfidence: true, isMediumConfidence: false, isHighConfidence: false, status: 'pending' },
      landType: { fieldName: 'landType', label: 'Land Type', value: 'Residential / NA', confidence: 82.0, ocrSource: 'अकृषिक', aiCorrectedValue: 'Residential / NA', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      cropDetails: { fieldName: 'cropDetails', label: 'Crop Details', value: 'Non-Agricultural (Plotting)', confidence: 90.0, ocrSource: 'ना-पीकी / प्लॉटिंग', aiCorrectedValue: 'Non-Agricultural (Plotting)', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      registrationDate: { fieldName: 'registrationDate', label: 'Registration Date', value: '2021-08-14', confidence: 84.0, ocrSource: '14/08/2021', aiCorrectedValue: '2021-08-14', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      boundaryDetails: { fieldName: 'boundaryDetails', label: 'Boundary Details', value: 'N: Highway 44, S: S.No 216/1, E: Nala, W: S.No 215/1', confidence: 55.4, ocrSource: 'हायवे 44... नाला... दावा 412', aiCorrectedValue: 'N: Highway 44, S: S.No 216/1, E: Nala, W: S.No 215/1', isLowConfidence: true, isMediumConfidence: false, isHighConfidence: false, status: 'pending' }
    },
    versions: [
      { version: 1, updatedAt: '2026-09-17 14:02:32', updatedBy: 'System AI OCR', changesSummary: 'Initial extraction with multiple low-confidence fields marked red' }
    ]
  },
  {
    id: 'BHL-MH-PUN-2026-004',
    surveyNumber: '310/4',
    khataNumber: 'KH-6502',
    mutationNumber: 'MUT/2026/0887',
    ownerName: 'Chandrakant Bapurao Jagtap',
    fatherName: 'Bapurao Jagtap',
    village: 'Baramati',
    taluka: 'Baramati',
    district: 'Pune',
    state: 'Maharashtra',
    area: '3.60 Hectares (8.89 Acres)',
    landType: 'Agricultural (Sugarcane Belt)',
    cropDetails: 'Kharif & Rabi: Perennial Sugarcane (Co 86032)',
    registrationDate: '2024-01-29',
    boundaryDetails: {
      north: 'Nira Left Bank Canal',
      south: 'Survey No. 311 (Someshwar Sahakari Sakhar Karkhana)',
      east: 'Baramati-Nira PWD Road',
      west: 'Survey No. 310/3 (Dilip Jagtap)'
    },
    rawOcrText: `महाराष्ट्र शासन भूमी अभिलेख विभाग
गाव: बारामती, तालुका: बारामती, जिल्हा: पुणे
भूमापन क्र. 310/4, खाते क्र. 6502
धारक: चंद्रकांत बापूराव जगताप
क्षेत्र: 3 हेक्टर 60 आर (बागायत - नीरा डावा कालवा पाणी हक्क)
पीक पाहणी: आडसाली ऊस जात 86032`,
    documentUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    documentType: 'PDF',
    documentName: '7_12_Baramati_310_4.pdf',
    fileSize: '1.8 MB',
    overallConfidence: 97.2,
    status: 'Published',
    assignedOfficerId: 'usr_ver_02',
    assignedOfficerName: 'Pooja Deshmukh',
    uploadDate: '2026-09-12',
    verifiedDate: '2026-09-13',
    verifiedBy: 'Pooja Deshmukh (Sub-Divisional Magistrate)',
    verificationRemarks: 'Irrigation rights verified with Nira Canal authority. QR stamp issued.',
    disputeRiskScore: 8,
    disputeRiskLevel: 'Low',
    disputeReasons: [],
    qrCodeData: 'BHULEKH-GOV-IN|ID:BHL-MH-PUN-2026-004|SURVEY:310/4|OWNER:CHANDRAKANT_JAGTAP|VERIFIED:TRUE',
    digitalSignatureHash: '0x12cba8973d4019b88ef1104',
    gisCoordinates: { lat: 18.1512, lng: 74.5768 },
    parcelPolygon: [
      [18.1495, 74.5745],
      [18.1530, 74.5755],
      [18.1525, 74.5790],
      [18.1490, 74.5780],
      [18.1495, 74.5745]
    ],
    processingTimeline: [
      { stage: 'UPLOAD', title: 'Scanned Document Uploaded', description: 'Uploaded by Baramati Sub-Division Office', status: 'completed', timestamp: '2026-09-12 11:30:15' },
      { stage: 'OCR', title: 'Sarvam Vision OCR Engine', description: 'Devanagari OCR confidence 98.4%', status: 'completed', timestamp: '2026-09-12 11:30:21' },
      { stage: 'AI_EXTRACTION', title: 'Groq / Ollama Validation', description: 'Canal irrigation & agricultural classification confirmed', status: 'completed', timestamp: '2026-09-12 11:30:27' },
      { stage: 'CONFIDENCE', title: 'Confidence Engine Evaluation', description: 'Overall confidence 97.2% (> 95% Verified by AI)', status: 'completed', timestamp: '2026-09-12 11:30:28' },
      { stage: 'VERIFICATION', title: 'Published & Citizen Accessible', description: 'Approved and published to public portal', status: 'completed', timestamp: '2026-09-13 14:15:00' }
    ],
    fields: {
      ownerName: { fieldName: 'ownerName', label: 'Owner Name', value: 'Chandrakant Bapurao Jagtap', confidence: 99.0, ocrSource: 'चंद्रकांत बापूराव जगताप', aiCorrectedValue: 'Chandrakant Bapurao Jagtap', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      fatherName: { fieldName: 'fatherName', label: "Father's Name", value: 'Bapurao Jagtap', confidence: 98.2, ocrSource: 'बापूराव जगताप', aiCorrectedValue: 'Bapurao Jagtap', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      surveyNumber: { fieldName: 'surveyNumber', label: 'Survey Number', value: '310/4', confidence: 99.5, ocrSource: '310/4', aiCorrectedValue: '310/4', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      khataNumber: { fieldName: 'khataNumber', label: 'Khata Number', value: 'KH-6502', confidence: 97.0, ocrSource: '6502', aiCorrectedValue: 'KH-6502', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      mutationNumber: { fieldName: 'mutationNumber', label: 'Mutation Number', value: 'MUT/2026/0887', confidence: 96.0, ocrSource: 'MUT/2026/0887', aiCorrectedValue: 'MUT/2026/0887', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      village: { fieldName: 'village', label: 'Village', value: 'Baramati', confidence: 99.4, ocrSource: 'बारामती', aiCorrectedValue: 'Baramati', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      taluka: { fieldName: 'taluka', label: 'Taluka', value: 'Baramati', confidence: 99.2, ocrSource: 'बारामती', aiCorrectedValue: 'Baramati', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      district: { fieldName: 'district', label: 'District', value: 'Pune', confidence: 99.6, ocrSource: 'पुणे', aiCorrectedValue: 'Pune', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      state: { fieldName: 'state', label: 'State', value: 'Maharashtra', confidence: 99.9, ocrSource: 'महाराष्ट्र', aiCorrectedValue: 'Maharashtra', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      area: { fieldName: 'area', label: 'Land Area', value: '3.60 Hectares', confidence: 98.0, ocrSource: '3 हेक्टर 60 आर', aiCorrectedValue: '3.60 Hectares', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      landType: { fieldName: 'landType', label: 'Land Type', value: 'Agricultural (Sugarcane Belt)', confidence: 96.0, ocrSource: 'बागायत ऊस', aiCorrectedValue: 'Agricultural (Sugarcane Belt)', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      cropDetails: { fieldName: 'cropDetails', label: 'Crop Details', value: 'Perennial Sugarcane (Co 86032)', confidence: 95.5, ocrSource: 'आडसाली ऊस 86032', aiCorrectedValue: 'Perennial Sugarcane (Co 86032)', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      registrationDate: { fieldName: 'registrationDate', label: 'Registration Date', value: '2024-01-29', confidence: 98.4, ocrSource: '29/01/2024', aiCorrectedValue: '2024-01-29', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'accepted' },
      boundaryDetails: { fieldName: 'boundaryDetails', label: 'Boundary Details', value: 'N: Nira Canal, S: S.No 311, E: PWD Road, W: S.No 310/3', confidence: 94.8, ocrSource: 'उत्तर नीरा कालवा... दक्षिण 311...', aiCorrectedValue: 'N: Nira Canal, S: S.No 311, E: PWD Road, W: S.No 310/3', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'accepted' }
    },
    versions: [
      { version: 1, updatedAt: '2026-09-12 11:30:28', updatedBy: 'System AI OCR', changesSummary: 'AI automated validation' },
      { version: 2, updatedAt: '2026-09-13 14:15:00', updatedBy: 'Pooja Deshmukh', changesSummary: 'Published to public citizen portal' }
    ]
  },
  {
    id: 'BHL-MH-NSK-2026-005',
    surveyNumber: '54/2C',
    khataNumber: 'KH-3211',
    mutationNumber: 'MUT/2026/0920',
    ownerName: 'Kavita Suresh More',
    fatherName: 'Suresh More',
    village: 'Trimbak',
    taluka: 'Trimbakeshwar',
    district: 'Nashik',
    state: 'Maharashtra',
    area: '1.75 Hectares (4.32 Acres)',
    landType: 'Agricultural (Jirayat)',
    cropDetails: 'Kharif: Paddy (Indrayani Rice), Rabi: Fallow / Pulses',
    registrationDate: '2023-09-15',
    boundaryDetails: {
      north: 'Survey No. 54/2B',
      south: 'Forest Conservation Zone boundary pillar #8',
      east: 'Natural Stream (Ohol)',
      west: 'Cart Track (Gadi Rasta)'
    },
    rawOcrText: `गाव नमुना 7/12 त्र्यंबक
भूमापन 54/2C, खाते 3211, फेरफार 920
नाव: कविता सुरेश मोरे
क्षेत्र: 1.75 हे. आर
पीक: भात (इंद्रायणी)`,
    documentUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    documentType: 'PNG',
    documentName: 'Trimbak_54_2C_Scan.png',
    fileSize: '2.1 MB',
    overallConfidence: 89.2,
    status: 'Pending Verification',
    assignedOfficerId: 'usr_ver_01',
    assignedOfficerName: 'Dr. Sunita Kulkarni',
    uploadDate: '2026-09-18',
    disputeRiskScore: 32,
    disputeRiskLevel: 'Medium',
    disputeReasons: ['Adjoins Forest conservation boundary pillar #8; verification of demarcation buffer needed'],
    qrCodeData: 'BHULEKH-GOV-IN|ID:BHL-MH-NSK-2026-005|SURVEY:54/2C',
    digitalSignatureHash: '0xabc1928045fa78832c91a',
    gisCoordinates: { lat: 19.9280, lng: 73.5410 },
    parcelPolygon: [
      [19.9265, 73.5395],
      [19.9295, 73.5405],
      [19.9290, 73.5430],
      [19.9260, 73.5420],
      [19.9265, 73.5395]
    ],
    processingTimeline: [
      { stage: 'UPLOAD', title: 'Scanned Document Uploaded', description: 'Uploaded by Officer Rajesh Sharma', status: 'completed', timestamp: '2026-09-18 11:05:00' },
      { stage: 'OCR', title: 'Sarvam Vision OCR Engine', description: 'Text recognized successfully', status: 'completed', timestamp: '2026-09-18 11:05:06' },
      { stage: 'AI_EXTRACTION', title: 'Groq / Ollama Validation', description: 'Structured JSON ready for verification', status: 'completed', timestamp: '2026-09-18 11:05:12' },
      { stage: 'CONFIDENCE', title: 'Confidence Engine Evaluation', description: 'Score 89.2%: Yellow tier queue routing', status: 'completed', timestamp: '2026-09-18 11:05:14' },
      { stage: 'VERIFICATION', title: 'Pending Officer Approval', description: 'Assigned to Verification Officer queue', status: 'in_progress', timestamp: '2026-09-18 11:05:15' }
    ],
    fields: {
      ownerName: { fieldName: 'ownerName', label: 'Owner Name', value: 'Kavita Suresh More', confidence: 93.0, ocrSource: 'कविता सुरेश मोरे', aiCorrectedValue: 'Kavita Suresh More', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      fatherName: { fieldName: 'fatherName', label: "Father's Name", value: 'Suresh More', confidence: 91.5, ocrSource: 'सुरेश मोरे', aiCorrectedValue: 'Suresh More', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      surveyNumber: { fieldName: 'surveyNumber', label: 'Survey Number', value: '54/2C', confidence: 96.0, ocrSource: '54/2C', aiCorrectedValue: '54/2C', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      khataNumber: { fieldName: 'khataNumber', label: 'Khata Number', value: 'KH-3211', confidence: 89.0, ocrSource: '3211', aiCorrectedValue: 'KH-3211', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      mutationNumber: { fieldName: 'mutationNumber', label: 'Mutation Number', value: 'MUT/2026/0920', confidence: 88.0, ocrSource: '920', aiCorrectedValue: 'MUT/2026/0920', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      village: { fieldName: 'village', label: 'Village', value: 'Trimbak', confidence: 98.0, ocrSource: 'त्र्यंबक', aiCorrectedValue: 'Trimbak', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      taluka: { fieldName: 'taluka', label: 'Taluka', value: 'Trimbakeshwar', confidence: 97.5, ocrSource: 'त्र्यंबकेश्वर', aiCorrectedValue: 'Trimbakeshwar', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      district: { fieldName: 'district', label: 'District', value: 'Nashik', confidence: 99.0, ocrSource: 'नाशिक', aiCorrectedValue: 'Nashik', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      state: { fieldName: 'state', label: 'State', value: 'Maharashtra', confidence: 99.5, ocrSource: 'महाराष्ट्र', aiCorrectedValue: 'Maharashtra', isLowConfidence: false, isMediumConfidence: false, isHighConfidence: true, status: 'pending' },
      area: { fieldName: 'area', label: 'Land Area', value: '1.75 Hectares', confidence: 90.0, ocrSource: '1.75 हे. आर', aiCorrectedValue: '1.75 Hectares', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      landType: { fieldName: 'landType', label: 'Land Type', value: 'Agricultural (Jirayat)', confidence: 85.0, ocrSource: 'जिरायत', aiCorrectedValue: 'Agricultural (Jirayat)', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      cropDetails: { fieldName: 'cropDetails', label: 'Crop Details', value: 'Paddy (Indrayani Rice)', confidence: 88.0, ocrSource: 'भात इंद्रायणी', aiCorrectedValue: 'Paddy (Indrayani Rice)', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      registrationDate: { fieldName: 'registrationDate', label: 'Registration Date', value: '2023-09-15', confidence: 92.0, ocrSource: '15/09/2023', aiCorrectedValue: '2023-09-15', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' },
      boundaryDetails: { fieldName: 'boundaryDetails', label: 'Boundary Details', value: 'N: S.No 54/2B, S: Forest Pillar #8, E: Ohol Stream, W: Cart Track', confidence: 75.0, ocrSource: 'उत्तर 54/2B, दक्षिण वन हद्द 8, पूर्व ओहोळ', aiCorrectedValue: 'N: S.No 54/2B, S: Forest Pillar #8, E: Ohol Stream, W: Cart Track', isLowConfidence: false, isMediumConfidence: true, isHighConfidence: false, status: 'pending' }
    },
    versions: [
      { version: 1, updatedAt: '2026-09-18 11:05:14', updatedBy: 'System AI OCR', changesSummary: 'OCR intake complete' }
    ]
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'aud_001',
    recordId: 'BHL-MH-NSK-2026-001',
    surveyNumber: '142/3B',
    user: 'Rajesh Sharma',
    role: 'GOVERNMENT_OFFICER',
    action: 'UPLOAD_RECORD',
    oldValue: 'None',
    newValue: 'File: Satbara_Extract_142_3B_Trimbak.pdf',
    timestamp: '2026-09-10 10:14:02',
    ipAddress: '10.24.112.45',
    remarks: 'Original archival scanned sheet uploaded'
  },
  {
    id: 'aud_002',
    recordId: 'BHL-MH-NSK-2026-001',
    surveyNumber: '142/3B',
    user: 'Sarvam Vision OCR Engine',
    role: 'GOVERNMENT_OFFICER',
    action: 'AI_OCR_EXTRACTION',
    oldValue: 'Raw Document',
    newValue: 'Extracted 14 Structured Land Fields (Confidence 96.8%)',
    timestamp: '2026-09-10 10:14:16',
    ipAddress: '127.0.0.1',
    remarks: 'Sarvam Vision OCR + Groq JSON normalization'
  },
  {
    id: 'aud_003',
    recordId: 'BHL-MH-NSK-2026-001',
    surveyNumber: '142/3B',
    user: 'Dr. Sunita Kulkarni',
    role: 'VERIFICATION_OFFICER',
    action: 'ACCEPT_AI_FIELDS',
    oldValue: 'Confidence 96.8% - Automated AI',
    newValue: 'Human Verification Endorsed (14/14 Accepted)',
    timestamp: '2026-09-11 11:18:40',
    ipAddress: '10.24.112.92',
    remarks: 'Cross-checked with Jamabandi register volume 24'
  },
  {
    id: 'aud_004',
    recordId: 'BHL-MH-NSK-2026-001',
    surveyNumber: '142/3B',
    user: 'Dr. Sunita Kulkarni',
    role: 'VERIFICATION_OFFICER',
    action: 'APPROVE_RECORD',
    oldValue: 'Pending Verification',
    newValue: 'Published (Public Access Enabled)',
    timestamp: '2026-09-11 11:20:00',
    ipAddress: '10.24.112.92',
    remarks: 'Digital Signature SHA-256 generated and QR code affixed'
  },
  {
    id: 'aud_005',
    recordId: 'BHL-MH-NSK-2026-002',
    surveyNumber: '89/1A',
    user: 'Rajesh Sharma',
    role: 'GOVERNMENT_OFFICER',
    action: 'UPLOAD_RECORD',
    oldValue: 'None',
    newValue: 'File: Scan_Deolali_89_1A.jpg',
    timestamp: '2026-09-18 09:45:10',
    ipAddress: '10.24.112.45',
    remarks: 'Deolali circle batch upload'
  },
  {
    id: 'aud_006',
    recordId: 'BHL-MH-NSK-2026-003',
    surveyNumber: '215/2',
    user: 'Sarvam Vision OCR Engine',
    role: 'GOVERNMENT_OFFICER',
    action: 'FLAG_HIGH_RISK',
    oldValue: 'Draft',
    newValue: 'Dispute Score 82 (High Risk) - Pending Verification',
    timestamp: '2026-09-17 14:02:32',
    ipAddress: '127.0.0.1',
    remarks: 'Detected Civil Court Suit No. 412/2024 and boundary friction'
  }
];

// In-Memory Database Store with helper methods
class BhulekhDatabase {
  private users: User[] = [...INITIAL_USERS];
  private records: LandRecord[] = [...INITIAL_RECORDS];
  private auditLogs: AuditLogEntry[] = [...INITIAL_AUDIT_LOGS];

  // Users
  getUsers(): User[] {
    return this.users;
  }

  getUserById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  getUserByEmail(email: string): User | undefined {
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  createUser(user: Omit<User, 'id' | 'lastLogin'>): User {
    const newUser: User = {
      ...user,
      id: `usr_${Date.now()}`,
      lastLogin: 'Never'
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const idx = this.users.findIndex(u => u.id === id);
    if (idx === -1) return undefined;
    this.users[idx] = { ...this.users[idx], ...updates };
    return this.users[idx];
  }

  // Records
  getRecords(): LandRecord[] {
    return this.records;
  }

  getRecordById(id: string): LandRecord | undefined {
    return this.records.find(r => r.id === id);
  }

  createRecord(record: LandRecord): LandRecord {
    this.records.unshift(record);
    return record;
  }

  updateRecord(id: string, updates: Partial<LandRecord>): LandRecord | undefined {
    const idx = this.records.findIndex(r => r.id === id);
    if (idx === -1) return undefined;
    this.records[idx] = { ...this.records[idx], ...updates };
    return this.records[idx];
  }

  // Audit Logs
  getAuditLogs(): AuditLogEntry[] {
    return this.auditLogs;
  }

  addAuditLog(entry: Omit<AuditLogEntry, 'id' | 'timestamp'> & { timestamp?: string }): AuditLogEntry {
    const newEntry: AuditLogEntry = {
      ...entry,
      id: `aud_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: entry.timestamp || new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    this.auditLogs.unshift(newEntry);
    return newEntry;
  }

  // Analytics summary
  getAnalytics(): any {
    const total = this.records.length;
    const pending = this.records.filter(r => r.status === 'Pending Verification' || r.status === 'Processing' || r.status === 'Uploaded').length;
    const approved = this.records.filter(r => r.status === 'Verified' || r.status === 'Published').length;
    const highRisk = this.records.filter(r => r.disputeRiskLevel === 'High').length;
    const avgConfidence = Math.round((this.records.reduce((sum, r) => sum + r.overallConfidence, 0) / (total || 1)) * 10) / 10;

    return {
      totalRecords: total,
      recordsUploadedToday: 4,
      pendingCount: pending,
      approvedCount: approved,
      approvedToday: 1,
      rejectedCount: this.records.filter(r => r.status === 'Rejected').length,
      rejectedToday: 0,
      highRiskCount: highRisk,
      ocrAccuracy: 94.6,
      averageConfidence: avgConfidence,
      activeOfficersCount: this.users.filter(u => u.active && u.role !== 'CITIZEN').length,
      verificationAccuracy: 98.2,
      averageProcessingTimeMin: 4.8,
      monthlyDigitization: [
        { month: 'Apr 2025', uploads: 120, verified: 114 },
        { month: 'May 2025', uploads: 185, verified: 178 },
        { month: 'Jun 2025', uploads: 240, verified: 226 },
        { month: 'Jul 2025', uploads: 310, verified: 295 },
        { month: 'Aug 2025', uploads: 420, verified: 402 },
        { month: 'Sep 2025', uploads: 560, verified: 538 },
        { month: 'Oct 2025', uploads: 680, verified: 651 },
        { month: 'Nov 2025', uploads: 810, verified: 785 },
        { month: 'Dec 2025', uploads: 940, verified: 910 },
        { month: 'Jan 2026', uploads: 1120, verified: 1084 },
        { month: 'Feb 2026', uploads: 1340, verified: 1290 },
        { month: 'Mar 2026', uploads: 1580, verified: 1512 }
      ],
      officerProductivity: [
        { officer: 'Rajesh Sharma (Gov Officer)', uploaded: 84, verified: 0, accuracy: 96.2, pending: 12 },
        { officer: 'Dr. Sunita Kulkarni (Verifier)', uploaded: 0, verified: 142, accuracy: 99.1, pending: 8 },
        { officer: 'Amitabh Verma (Gov Officer)', uploaded: 65, verified: 0, accuracy: 94.8, pending: 15 },
        { officer: 'Pooja Deshmukh (Verifier)', uploaded: 0, verified: 118, accuracy: 98.5, pending: 5 }
      ],
      districtStats: [
        { district: 'Nashik', total: 642, verified: 598, pending: 44, riskRate: 4.2 },
        { district: 'Pune', total: 810, verified: 772, pending: 38, riskRate: 3.8 },
        { district: 'Nagpur', total: 490, verified: 450, pending: 40, riskRate: 5.1 },
        { district: 'Aurangabad (CSN)', total: 380, verified: 345, pending: 35, riskRate: 6.0 },
        { district: 'Lucknow', total: 512, verified: 480, pending: 32, riskRate: 4.9 }
      ],
      riskDistribution: [
        { level: 'Low Risk (0-35%)', count: 48, percentage: 76 },
        { level: 'Medium Risk (36-70%)', count: 11, percentage: 17 },
        { level: 'High Risk (71-100%)', count: 4, percentage: 7 }
      ]
    };
  }
}

export const db = new BhulekhDatabase();
