import bcrypt from 'bcryptjs';
import {
  UserEntity,
  LandRecordEntity,
  OCRResultEntity,
  AuditLogEntity,
  GISParcelEntity,
  DisputeScoreEntity,
  TamperReportEntity,
  NotificationEntity,
  VerificationLogEntity
} from './schema';

const DEFAULT_HASH = bcrypt.hashSync('GovPortal@2026', 10);

export const SEED_USERS: UserEntity[] = [
  {
    id: 'usr_gov_01',
    employeeId: 'MH-REV-NSK-1042',
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@bhulekh.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 98230 44102',
    district: 'Nashik',
    taluka: 'Trimbakeshwar',
    role: 'GOVERNMENT_OFFICER',
    designation: 'Sub-Divisional Revenue Officer',
    active: true,
    createdAt: '2025-01-15 09:00:00',
    lastLogin: '2026-09-18 09:30 AM',
  },
  {
    id: 'usr_ver_01',
    employeeId: 'MH-REV-NSK-0489',
    name: 'Dr. Sunita Kulkarni',
    email: 'sunita.kulkarni@bhulekh.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 94222 18944',
    district: 'Nashik',
    taluka: 'Nashik',
    role: 'VERIFICATION_OFFICER',
    designation: 'Senior Tehsildar & Verification Magistrate',
    active: true,
    createdAt: '2025-01-10 09:00:00',
    lastLogin: '2026-09-18 10:15 AM',
  },
  {
    id: 'usr_adm_01',
    employeeId: 'IAS-MH-2016-88',
    name: 'Vikramaditya Roy, IAS',
    email: 'dm.nashik@maharashtra.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 94000 00108',
    district: 'Nashik',
    taluka: 'Nashik',
    role: 'DISTRICT_ADMIN',
    designation: 'District Magistrate & Collector',
    active: true,
    createdAt: '2024-11-01 09:00:00',
    lastLogin: '2026-09-18 08:45 AM',
  },
  {
    id: 'usr_cit_01',
    employeeId: 'CIT-MH-NSK-9901',
    name: 'Anurudh Singh',
    email: 'anurudh.singh@gmail.com',
    passwordHash: DEFAULT_HASH,
    phone: '+91 98901 22390',
    district: 'Nashik',
    taluka: 'Trimbakeshwar',
    role: 'CITIZEN',
    designation: 'Landowner / Citizen',
    active: true,
    createdAt: '2025-03-20 14:00:00',
    lastLogin: '2026-09-18 11:10 AM',
  },
  {
    id: 'usr_gov_02',
    employeeId: 'MH-REV-PUN-2031',
    name: 'Amitabh Verma',
    email: 'amitabh.verma@bhulekh.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 97654 32109',
    district: 'Pune',
    taluka: 'Haveli',
    role: 'GOVERNMENT_OFFICER',
    designation: 'Assistant Land Records Officer (Haveli)',
    active: true,
    createdAt: '2025-02-01 09:00:00',
    lastLogin: '2026-09-17 04:20 PM',
  },
  {
    id: 'usr_ver_02',
    employeeId: 'MH-REV-PUN-0914',
    name: 'Pooja Deshmukh',
    email: 'pooja.deshmukh@bhulekh.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 98811 55678',
    district: 'Pune',
    taluka: 'Baramati',
    role: 'VERIFICATION_OFFICER',
    designation: 'Sub-Divisional Verification Magistrate',
    active: true,
    createdAt: '2025-02-10 09:00:00',
    lastLogin: '2026-09-18 10:40 AM',
  },
  {
    id: 'usr_adm_02',
    employeeId: 'IAS-MH-2014-41',
    name: 'Dr. Rajesh Deshpande, IAS',
    email: 'dm.pune@maharashtra.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 98221 00998',
    district: 'Pune',
    taluka: 'Pune City',
    role: 'DISTRICT_ADMIN',
    designation: 'District Collector (Pune Division)',
    active: true,
    createdAt: '2024-08-15 09:00:00',
    lastLogin: '2026-09-18 08:30 AM',
  },
  {
    id: 'usr_gov_03',
    employeeId: 'MH-REV-NGP-3105',
    name: 'Suresh Patil',
    email: 'suresh.patil@bhulekh.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 94231 77621',
    district: 'Nagpur',
    taluka: 'Hingna',
    role: 'GOVERNMENT_OFFICER',
    designation: 'Circle Officer & Talathi Supervisor',
    active: true,
    createdAt: '2025-03-01 09:00:00',
    lastLogin: '2026-09-16 11:15 AM',
  },
  {
    id: 'usr_ver_03',
    employeeId: 'MH-REV-NGP-0520',
    name: 'Anand Deshpande',
    email: 'anand.deshpande@bhulekh.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 97632 11094',
    district: 'Nagpur',
    taluka: 'Nagpur Rural',
    role: 'VERIFICATION_OFFICER',
    designation: 'Additional Tehsildar (Cadastral Verification)',
    active: true,
    createdAt: '2025-03-05 09:00:00',
    lastLogin: '2026-09-17 02:45 PM',
  },
  {
    id: 'usr_gov_04',
    employeeId: 'MH-REV-AUR-4112',
    name: 'Balasaheb Kadam',
    email: 'balasaheb.kadam@bhulekh.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 99214 55012',
    district: 'Aurangabad',
    taluka: 'Paithan',
    role: 'GOVERNMENT_OFFICER',
    designation: 'Taluka Land Revenue Inspector',
    active: true,
    createdAt: '2025-04-01 09:00:00',
    lastLogin: '2026-09-18 07:50 AM',
  },
  {
    id: 'usr_ver_04',
    employeeId: 'MH-REV-AUR-0812',
    name: 'Sneha Gaikwad',
    email: 'sneha.gaikwad@bhulekh.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 98229 66014',
    district: 'Aurangabad',
    taluka: 'Gangapur',
    role: 'VERIFICATION_OFFICER',
    designation: 'Sub-Divisional Officer & Land Scrutinizer',
    active: true,
    createdAt: '2025-04-10 09:00:00',
    lastLogin: '2026-09-17 05:20 PM',
  },
  {
    id: 'usr_gov_05',
    employeeId: 'MH-REV-MUM-5001',
    name: 'Priya More',
    email: 'priya.more@bhulekh.gov.in',
    passwordHash: DEFAULT_HASH,
    phone: '+91 98200 11984',
    district: 'Mumbai',
    taluka: 'Kurla',
    role: 'GOVERNMENT_OFFICER',
    designation: 'City Survey Officer & Naib Tehsildar',
    active: true,
    createdAt: '2025-05-01 09:00:00',
    lastLogin: '2026-09-18 09:10 AM',
  }
];

// District geography templates for generating 100 realistic land records
// Multi-State Pan-India Cadastral Geography
export interface CadastralDistrictInfo {
  state: string;
  stateCode: string;
  stateNameHi: string;
  recordType: string;
  district: string;
  districtMr?: string;
  districtHi?: string;
  code: string;
  centerLat: number;
  centerLng: number;
  talukas: {
    name: string;
    mr?: string;
    hi?: string;
    villages: string[];
  }[];
}

const DISTRICT_DATA: CadastralDistrictInfo[] = [
  // --- MAHARASHTRA ---
  {
    state: 'Maharashtra',
    stateCode: 'MH',
    stateNameHi: 'महाराष्ट्र',
    recordType: '7/12 Satbara',
    district: 'Nashik',
    districtMr: 'नाशिक',
    districtHi: 'नासिक',
    code: 'NSK',
    centerLat: 19.9975,
    centerLng: 73.7898,
    talukas: [
      { name: 'Trimbakeshwar', mr: 'त्र्यंबकेश्वर', hi: 'त्र्यंबकेश्वर', villages: ['Trimbak', 'Anjaneri', 'Brahma Valley', 'Pegalwadi', 'Harsul'] },
      { name: 'Nashik', mr: 'नाशिक', hi: 'नासिक', villages: ['Deolali', 'Makhmalabad', 'Mhasrul', 'Pathardi', 'Gangapur'] },
      { name: 'Igatpuri', mr: 'इगतपुरी', hi: 'इगतपुरी', villages: ['Ghoti', 'Bhavali', 'Tringalwadi', 'Kavnai', 'Vaitarna'] },
      { name: 'Dindori', mr: 'दिंडोरी', hi: 'दिंडोरी', villages: ['Vani', 'Janori', 'Umrale', 'Khedgaon', 'Mhasane'] },
    ]
  },
  {
    state: 'Maharashtra',
    stateCode: 'MH',
    stateNameHi: 'महाराष्ट्र',
    recordType: '7/12 Satbara',
    district: 'Pune',
    districtMr: 'पुणे',
    districtHi: 'पुणे',
    code: 'PUN',
    centerLat: 18.5204,
    centerLng: 73.8567,
    talukas: [
      { name: 'Haveli', mr: 'हवेली', hi: 'हवेली', villages: ['Wagholi', 'Hadapsar', 'Uruli Kanchan', 'Loni Kalbhor', 'Khadakwasla'] },
      { name: 'Baramati', mr: 'बारामती', hi: 'बारामती', villages: ['Malegaon', 'Songaon', 'Medad', 'Khandaj', 'Supa'] },
      { name: 'Mulshi', mr: 'मुळशी', hi: 'मुळशी', villages: ['Pirangut', 'Paud', 'Lavale', 'Hinjawadi', 'Tamhini'] },
    ]
  },
  {
    state: 'Maharashtra',
    stateCode: 'MH',
    stateNameHi: 'महाराष्ट्र',
    recordType: '7/12 Satbara',
    district: 'Nagpur',
    districtMr: 'नागपूर',
    districtHi: 'नागपुर',
    code: 'NGP',
    centerLat: 21.1458,
    centerLng: 79.0882,
    talukas: [
      { name: 'Hingna', mr: 'हिंगणा', hi: 'हिंगणा', villages: ['Wadi', 'Wanadongri', 'Gumgaon', 'Nildoh', 'Raipur'] },
      { name: 'Umred', mr: 'उमरेड', hi: 'उमरेड', villages: ['Bhiwapur', 'Kuhi', 'Makardhokda', 'Salai', 'Sirsi'] },
    ]
  },
  {
    state: 'Maharashtra',
    stateCode: 'MH',
    stateNameHi: 'महाराष्ट्र',
    recordType: '7/12 Satbara',
    district: 'Chhatrapati Sambhajinagar',
    districtMr: 'छत्रपती संभाजीनगर',
    districtHi: 'औरंगाबाद',
    code: 'AUR',
    centerLat: 19.8762,
    centerLng: 75.3433,
    talukas: [
      { name: 'Paithan', mr: 'पैठण', hi: 'पैठन', villages: ['Shevgaon Road', 'Pachod', 'Bidkin', 'Balepur', 'Navgaon'] },
      { name: 'Gangapur', mr: 'गंगापूर', hi: 'गंगापुर', villages: ['Waluj', 'Lasur', 'Bhendala', 'Doregaon', 'Turkabad'] },
    ]
  },

  // --- UTTAR PRADESH ---
  {
    state: 'Uttar Pradesh',
    stateCode: 'UP',
    stateNameHi: 'उत्तर प्रदेश',
    recordType: 'Khasra-Khatauni (खसरा-खतौनी)',
    district: 'Lucknow',
    districtMr: 'लखनौ',
    districtHi: 'लखनऊ',
    code: 'LKO',
    centerLat: 26.8467,
    centerLng: 80.9462,
    talukas: [
      { name: 'Mohanlalganj', hi: 'मोहनलालगंज', villages: ['Gosainganj', 'Nagram', 'Khujauli', 'Dehwa', 'Sisendi'] },
      { name: 'Malihabad', hi: 'मलिहाबाद', villages: ['Rahimabad', 'Kasmandi Kalan', 'Mirzapur', 'Saspan'] },
      { name: 'Sadar', hi: 'सदर', villages: ['Gomti Nagar Ext', 'Chinhat', 'Sarojini Nagar', 'Bijnor', 'Kakori'] }
    ]
  },
  {
    state: 'Uttar Pradesh',
    stateCode: 'UP',
    stateNameHi: 'उत्तर प्रदेश',
    recordType: 'Khasra-Khatauni (खसरा-खतौनी)',
    district: 'Varanasi',
    districtMr: 'वाराणसी',
    districtHi: 'वाराणसी',
    code: 'VNS',
    centerLat: 25.3176,
    centerLng: 82.9739,
    talukas: [
      { name: 'Pindra', hi: 'पिंडरा', villages: ['Phulpur', 'Babatpur', 'Mangari', 'Kathiraon', 'Sindhora'] },
      { name: 'Sadar', hi: 'सदर', villages: ['Shivpur', 'Ramnagar', 'Sarnath', 'Lohta', 'Kandwa'] }
    ]
  },
  {
    state: 'Uttar Pradesh',
    stateCode: 'UP',
    stateNameHi: 'उत्तर प्रदेश',
    recordType: 'Khasra-Khatauni (खसरा-खतौनी)',
    district: 'Agra',
    districtMr: 'आग्रा',
    districtHi: 'आगरा',
    code: 'AGR',
    centerLat: 27.1767,
    centerLng: 78.0081,
    talukas: [
      { name: 'Fatehabad', hi: 'फतेहाबाद', villages: ['Doki', 'Mutnai', 'Barauda', 'Shamshabad', 'Dhimshri'] },
      { name: 'Kheragarh', hi: 'खेरागढ़', villages: ['Saiya', 'Jagner', 'Chitahat', 'Kagarol', 'Barauli'] }
    ]
  },

  // --- KARNATAKA ---
  {
    state: 'Karnataka',
    stateCode: 'KA',
    stateNameHi: 'कर्नाटक',
    recordType: 'Bhoomi RTC Pahani (ಪಹಣಿ)',
    district: 'Bengaluru Urban',
    districtMr: 'बंगळुरू',
    districtHi: 'बेंगलुरु शहरी',
    code: 'BLR',
    centerLat: 12.9716,
    centerLng: 77.5946,
    talukas: [
      { name: 'Bengaluru North', hi: 'बेंगलुरु उत्तर', villages: ['Yelahanka', 'Hesaraghatta', 'Jala', 'Dasanapura'] },
      { name: 'Anekal', hi: 'अनेकल', villages: ['Attibele', 'Sarjapura', 'Jigani', 'Chandapura', 'Bannerghatta'] }
    ]
  },
  {
    state: 'Karnataka',
    stateCode: 'KA',
    stateNameHi: 'कर्नाटक',
    recordType: 'Bhoomi RTC Pahani (ಪಹಣಿ)',
    district: 'Mysuru',
    districtMr: 'म्हैसूर',
    districtHi: 'मैसूरु',
    code: 'MYS',
    centerLat: 12.2958,
    centerLng: 76.6394,
    talukas: [
      { name: 'Nanjangud', hi: 'नंजनगुड', villages: ['Hullahalli', 'Debur', 'Hedathale', 'Kavalande'] },
      { name: 'Hunsur', hi: 'हुंसूर', villages: ['Biligere', 'Dharmapura', 'Gavadagere', 'Kallahalli'] }
    ]
  },

  // --- GUJARAT ---
  {
    state: 'Gujarat',
    stateCode: 'GJ',
    stateNameHi: 'गुजरात',
    recordType: 'AnyRoR 7/12 & 8A (૭/૧૨)',
    district: 'Ahmedabad',
    districtMr: 'अहमदाबाद',
    districtHi: 'अहमदाबाद',
    code: 'AMD',
    centerLat: 23.0225,
    centerLng: 72.5714,
    talukas: [
      { name: 'Sanand', hi: 'साणंद', villages: ['Nidhrad', 'Chekhla', 'Telav', 'Goraj', 'Manipuri'] },
      { name: 'Daskroi', hi: 'दसक्रोई', villages: ['Bareja', 'Bhat', 'Kathwada', 'Kuha', 'Aslali'] }
    ]
  },
  {
    state: 'Gujarat',
    stateCode: 'GJ',
    stateNameHi: 'गुजरात',
    recordType: 'AnyRoR 7/12 & 8A (૭/૧૨)',
    district: 'Surat',
    districtMr: 'सुरत',
    districtHi: 'सूरत',
    code: 'SRT',
    centerLat: 21.1702,
    centerLng: 72.8311,
    talukas: [
      { name: 'Olpad', hi: 'ओलपाड', villages: ['Karanj', 'Masma', 'Sayan', 'Kudiana', 'Kim'] },
      { name: 'Choryasi', hi: 'चोर्यासी', villages: ['Sachin', 'Dumas', 'Bhimrad', 'Hazira'] }
    ]
  },

  // --- RAJASTHAN ---
  {
    state: 'Rajasthan',
    stateCode: 'RJ',
    stateNameHi: 'राजस्थान',
    recordType: 'Apna Khata Jamabandi (जमाबंदी)',
    district: 'Jaipur',
    districtMr: 'जयपूर',
    districtHi: 'जयपुर',
    code: 'JPR',
    centerLat: 26.9124,
    centerLng: 75.7873,
    talukas: [
      { name: 'Sanganer', hi: 'सांगानेर', villages: ['Watika', 'Muhana', 'Nevta', 'Shyosinghpura', 'Sitapura'] },
      { name: 'Amer', hi: 'आमेर', villages: ['Kukas', 'Achrol', 'Bhatton Ki Gali', 'Kantal'] }
    ]
  },
  {
    state: 'Rajasthan',
    stateCode: 'RJ',
    stateNameHi: 'राजस्थान',
    recordType: 'Apna Khata Jamabandi (जमाबंदी)',
    district: 'Jodhpur',
    districtMr: 'जोधपूर',
    districtHi: 'जोधपुर',
    code: 'JDH',
    centerLat: 26.2389,
    centerLng: 73.0243,
    talukas: [
      { name: 'Osian', hi: 'ओसियां', villages: ['Tiwari', 'Mathania', 'Balesar', 'Cherai'] },
      { name: 'Bilara', hi: 'बिलाड़ा', villages: ['Pipar City', 'Bhavi', 'Ransigaon', 'Borunda'] }
    ]
  },

  // --- TAMIL NADU ---
  {
    state: 'Tamil Nadu',
    stateCode: 'TN',
    stateNameHi: 'तमिलनाडु',
    recordType: 'Patta Chitta (பட்டா)',
    district: 'Coimbatore',
    districtMr: 'कोइम्बतूर',
    districtHi: 'कोयम्बटूर',
    code: 'CBE',
    centerLat: 11.0168,
    centerLng: 76.9558,
    talukas: [
      { name: 'Pollachi', hi: 'पोलाची', villages: ['Anaimalai', 'Kinathukadavu', 'Samathur', 'Zamin Uthukuli'] },
      { name: 'Sulur', hi: 'सुलूर', villages: ['Irugur', 'Kallapalayam', 'Arasur', 'Kaniyur'] }
    ]
  },

  // --- MADHYA PRADESH ---
  {
    state: 'Madhya Pradesh',
    stateCode: 'MP',
    stateNameHi: 'मध्य प्रदेश',
    recordType: 'MP Khasra B1 (खसरा / खतौनी)',
    district: 'Indore',
    districtMr: 'इंदूर',
    districtHi: 'इंदौर',
    code: 'IND',
    centerLat: 22.7196,
    centerLng: 75.8577,
    talukas: [
      { name: 'Sanwer', hi: 'सांवेर', villages: ['Dharmapuri', 'Chandrawatiganj', 'Ajnod', 'Mangliya'] },
      { name: 'Depalpur', hi: 'देपालपुर', villages: ['Betma', 'Gautampura', 'Rala', 'Atoor'] }
    ]
  },

  // --- PUNJAB ---
  {
    state: 'Punjab',
    stateCode: 'PB',
    stateNameHi: 'पंजाब',
    recordType: 'PLRS Jamabandi Fard (ਫ਼ਰਦ)',
    district: 'Ludhiana',
    districtMr: 'लुधियाना',
    districtHi: 'लुधियाना',
    code: 'LDH',
    centerLat: 30.9010,
    centerLng: 75.8573,
    talukas: [
      { name: 'Khanna', hi: 'खन्ना', villages: ['Ikolaha', 'Bhadla', 'Alour', 'Rohno Kalan'] },
      { name: 'Jagraon', hi: 'जगरांव', villages: ['Sidhwan Bet', 'Swaddi Kalan', 'Manuke', 'Akhara'] }
    ]
  },

  // --- BIHAR ---
  {
    state: 'Bihar',
    stateCode: 'BR',
    stateNameHi: 'बिहार',
    recordType: 'Bihar Bhumi RoR (दाखिल खारिज)',
    district: 'Patna',
    districtMr: 'पाटणा',
    districtHi: 'पटना',
    code: 'PAT',
    centerLat: 25.5941,
    centerLng: 85.1376,
    talukas: [
      { name: 'Danapur', hi: 'दानापुर', villages: ['Khagaul', 'Shahpur', 'Usri', 'Jalalpur'] },
      { name: 'Phulwari Sharif', hi: 'फुलवारी शरीफ', villages: ['Sampatchak', 'Nohsa', 'Kurkuri', 'Chiksaura'] }
    ]
  },

  // --- WEST BENGAL ---
  {
    state: 'West Bengal',
    stateCode: 'WB',
    stateNameHi: 'पश्चिम बंगाल',
    recordType: 'Banglarbhumi Khatian (খতিয়ান)',
    district: 'Kolkata & North 24 Pgs',
    districtMr: 'कोलकाता',
    districtHi: 'कोलकाता',
    code: 'KOL',
    centerLat: 22.5726,
    centerLng: 88.3639,
    talukas: [
      { name: 'Barasat', hi: 'बारासात', villages: ['Madhyamgram', 'Deganga', 'Rajarhat', 'Badu'] },
      { name: 'Barrackpore', hi: 'बैरकपुर', villages: ['Titagarh', 'Khardah', 'Panihati', 'Ichhapur'] }
    ]
  },

  // --- KERALA ---
  {
    state: 'Kerala',
    stateCode: 'KL',
    stateNameHi: 'केरल',
    recordType: 'e-Rekha Thandaper RoR',
    district: 'Ernakulam',
    districtMr: 'एर्नाकुलम',
    districtHi: 'एर्नाकुलम',
    code: 'EKM',
    centerLat: 9.9816,
    centerLng: 76.2999,
    talukas: [
      { name: 'Aluva', hi: 'अलुवा', villages: ['Angamaly', 'Chengamanad', 'Nedumbassery', 'Kalady'] },
      { name: 'Kanayannur', hi: 'कणयन्नूर', villages: ['Kakkanad', 'Thrikkakara', 'Edappally', 'Kadavanthra'] }
    ]
  },

  // --- TELANGANA ---
  {
    state: 'Telangana',
    stateCode: 'TS',
    stateNameHi: 'तेलंगाना',
    recordType: 'Dharani Passbook (ధరణి)',
    district: 'Hyderabad & Ranga Reddy',
    districtMr: 'हैदराबाद',
    districtHi: 'हैदराबाद',
    code: 'HYD',
    centerLat: 17.3850,
    centerLng: 78.4867,
    talukas: [
      { name: 'Rajendranagar', hi: 'राजेंद्रनगर', villages: ['Shamshabad', 'Attapur', 'Gaganpahad', 'Budvel'] },
      { name: 'Serilingampally', hi: 'सेरिलिंगमपल्ली', villages: ['Gachibowli', 'Madhapur', 'Kondapur', 'Hafeezpet'] }
    ]
  },

  // --- ANDHRA PRADESH ---
  {
    state: 'Andhra Pradesh',
    stateCode: 'AP',
    stateNameHi: 'आंध्र प्रदेश',
    recordType: 'Meebhoomi 1B Adangal (అడంగల్)',
    district: 'Visakhapatnam',
    districtMr: 'विशाखापट्टनम',
    districtHi: 'विशाखापट्टनम',
    code: 'VZG',
    centerLat: 17.6868,
    centerLng: 83.2185,
    talukas: [
      { name: 'Bheemunipatnam', hi: 'भीमुनिपटनम', villages: ['Bheemili', 'Tagarapuvalasa', 'Nidigattu', 'Kapuluppada'] },
      { name: 'Anandapuram', hi: 'आनंदपुरम', villages: ['Gandi Gundam', 'Vemulavalasa', 'Gambheeram'] }
    ]
  },

  // --- HARYANA ---
  {
    state: 'Haryana',
    stateCode: 'HR',
    stateNameHi: 'हरियाणा',
    recordType: 'Jamabandi Nakal (जमाबंदी नकल)',
    district: 'Gurugram',
    districtMr: 'गुरुग्राम',
    districtHi: 'गुरुग्राम',
    code: 'GGN',
    centerLat: 28.4595,
    centerLng: 77.0266,
    talukas: [
      { name: 'Sohna', hi: 'सोहना', villages: ['Badshahpur', 'Bhondsi', 'Silani', 'Damdama', 'Khedla'] },
      { name: 'Pataudi', hi: 'पटौदी', villages: ['Haileymandi', 'Bhora Kalan', 'Jatauli', 'Inchhapuri'] }
    ]
  },

  // --- ODISHA ---
  {
    state: 'Odisha',
    stateCode: 'OD',
    stateNameHi: 'ओडिशा',
    recordType: 'Bhulekh Odisha RoR (ପଟ୍ଟା)',
    district: 'Khordha (Bhubaneswar)',
    districtMr: 'भुवनेश्वर',
    districtHi: 'खोर्धा (भुवनेश्वर)',
    code: 'BBI',
    centerLat: 20.2961,
    centerLng: 85.8245,
    talukas: [
      { name: 'Jatni', hi: 'जटनी', villages: ['Khurda Road', 'Kantabad', 'Madanpur', 'Chatabar'] },
      { name: 'Balianta', hi: 'बलियन्ता', villages: ['Hanspal', 'Pahal', 'Satyabhamapur', 'Pratapsasan'] }
    ]
  },

  // --- DELHI (NCT) ---
  {
    state: 'Delhi (NCT)',
    stateCode: 'DL',
    stateNameHi: 'दिल्ली (रा.रा.क्षे.)',
    recordType: 'Delhi Bhulekh RoR (खसरा-खतौनी)',
    district: 'South Delhi & Mehrauli',
    districtMr: 'दक्षिण दिल्ली',
    districtHi: 'दक्षिण दिल्ली',
    code: 'SDL',
    centerLat: 28.5244,
    centerLng: 77.1855,
    talukas: [
      { name: 'Mehrauli', hi: 'मेहरौली', villages: ['Chhatarpur', 'Sultanpur', 'Gadaipur', 'Fatehpur Beri', 'Jonapur'] },
      { name: 'Hauz Khas', hi: 'हौज़ खास', villages: ['Begumpur', 'Shahpur Jat', 'Kalu Sarai', 'Adchini'] }
    ]
  }
];

const FIRST_NAMES = [
  { en: 'Anurudh', mr: 'अनुरुध', hi: 'अनुरुध' },
  { en: 'Devidas', mr: 'देविदास', hi: 'देविदास' },
  { en: 'Sunita', mr: 'सुनिता', hi: 'सुनीता' },
  { en: 'Ramesh', mr: 'रमेश', hi: 'रमेश' },
  { en: 'Eknath', mr: 'एकनाथ', hi: 'एकनाथ' },
  { en: 'Pandurang', mr: 'पांडुरंग', hi: 'पांडुरंग' },
  { en: 'Tukaram', mr: 'तुकाराम', hi: 'तुकाराम' },
  { en: 'Dnyaneshwar', mr: 'ज्ञानेश्वर', hi: 'ज्ञानेश्वर' },
  { en: 'Chandrakant', mr: 'चंद्रकांत', hi: 'चंद्रकांत' },
  { en: 'Bhaurao', mr: 'भाऊराव', hi: 'भाऊराव' },
  { en: 'Ganpatrao', mr: 'गणपतराव', hi: 'गणपतराव' },
  { en: 'Shantaram', mr: 'शांताराम', hi: 'शांताराम' },
  { en: 'Vasantrao', mr: 'वसंतराव', hi: 'वसंतराव' },
  { en: 'Sambhaji', mr: 'संभाजी', hi: 'संभाजी' },
  { en: 'Kisan', mr: 'किसन', hi: 'किसन' },
  { en: 'Maruti', mr: 'मारुती', hi: 'मारुति' },
  { en: 'Shobha', mr: 'शोभा', hi: 'शोभा' },
  { en: 'Mangala', mr: 'मंगला', hi: 'मंगला' },
  { en: 'Laxmibai', mr: 'लक्ष्मीबाई', hi: 'लक्ष्मीबाई' },
  { en: 'Harishchandra', mr: 'हरिश्चंद्र', hi: 'हरिश्चंद्र' }
];

const LAST_NAMES = [
  { en: 'Patil', mr: 'पाटील', hi: 'पाटिल' },
  { en: 'Shinde', mr: 'शिंदे', hi: 'शिंदे' },
  { en: 'Gaikwad', mr: 'गायकवाड', hi: 'गायकवाड़' },
  { en: 'Deshmukh', mr: 'देशमुख', hi: 'देशमुख' },
  { en: 'Pawar', mr: 'पवार', hi: 'पवार' },
  { en: 'Jadhav', mr: 'जाधव', hi: 'जाधव' },
  { en: 'Chavan', mr: 'चव्हाण', hi: 'चौहान' },
  { en: 'Kadam', mr: 'कदम', hi: 'कदम' },
  { en: 'Bhosale', mr: 'भोसले', hi: 'भोसले' },
  { en: 'More', mr: 'मोरे', hi: 'मोरे' },
  { en: 'Gite', mr: 'गिते', hi: 'गीते' },
  { en: 'Wagh', mr: 'वाघ', hi: 'वाघ' },
  { en: 'Sonawane', mr: 'सोनवणे', hi: 'सोनवणे' },
  { en: 'Thorat', mr: 'थोरात', hi: 'थोरात' }
];

const LAND_TYPES = [
  { en: 'Agricultural (Bagayat - Irrigated)', mr: 'जिरायत / बागायत (ओलिताखालील)', crops: 'Kharif: Soyabean & Cotton, Rabi: Gram & Wheat' },
  { en: 'Agricultural (Jirayat - Dry Crop)', mr: 'जिरायत कोरडवाहू शेतजमीन', crops: 'Kharif: Bajra & Moong, Rabi: Jowar' },
  { en: 'Commercial Horticulture (Orchard)', mr: 'फळबाग शेती (द्राक्ष व डाळिंब)', crops: 'Perennial: Grapes, Pomegranate & Guava' },
  { en: 'Non-Agricultural (Residential Approved)', mr: 'अकृषिक (निवासी वापरासाठी मंजूर)', crops: 'NA Layout Approved (Plotted Development)' },
  { en: 'Non-Agricultural (Industrial Zone)', mr: 'अकृषिक औद्योगिक भूखंड', crops: 'MIDC Ancillary Manufacturing Plot' },
];

export function generate100LandRecords(): {
  records: LandRecordEntity[];
  ocrResults: OCRResultEntity[];
  auditLogs: AuditLogEntity[];
  gisParcels: GISParcelEntity[];
  disputeScores: DisputeScoreEntity[];
  tamperReports: TamperReportEntity[];
  notifications: NotificationEntity[];
  verificationLogs: VerificationLogEntity[];
} {
  const records: LandRecordEntity[] = [];
  const ocrResults: OCRResultEntity[] = [];
  const auditLogs: AuditLogEntity[] = [];
  const gisParcels: GISParcelEntity[] = [];
  const disputeScores: DisputeScoreEntity[] = [];
  const tamperReports: TamperReportEntity[] = [];
  const notifications: NotificationEntity[] = [];
  const verificationLogs: VerificationLogEntity[] = [];

  // Generate 140 realistic records covering all Indian States & Districts
  for (let i = 1; i <= 140; i++) {
    const distInfo = DISTRICT_DATA[(i - 1) % DISTRICT_DATA.length];
    const talukaObj = distInfo.talukas[(i - 1) % distInfo.talukas.length];
    const villageName = talukaObj.villages[(i - 1) % talukaObj.villages.length];

    const fn = FIRST_NAMES[(i * 3) % FIRST_NAMES.length];
    const fathN = FIRST_NAMES[(i * 7 + 1) % FIRST_NAMES.length];
    const ln = LAST_NAMES[(i * 5) % LAST_NAMES.length];
    const landTypeObj = LAND_TYPES[(i * 2) % LAND_TYPES.length];

    const ownerNameEn = `${fn.en} ${fathN.en} ${ln.en}`;
    const ownerNameMr = `${fn.mr} ${fathN.mr} ${ln.mr}`;
    const fatherNameEn = `${fathN.en} ${ln.en}`;
    const fatherNameMr = `${fathN.mr} ${ln.mr}`;

    const numStr = String(i).padStart(3, '0');
    const id = `BHL-${distInfo.stateCode}-${distInfo.code}-2026-${numStr}`;
    const surveyNumber = `${100 + (i % 80)}/${(i % 5) + 1}${String.fromCharCode(65 + (i % 3))}`;
    const khataNumber = `KH-${3000 + i * 17}`;
    const mutationNumber = `MUT/2026/${1000 + i * 9}`;

    const areaHectares = Number((0.65 + ((i * 7) % 380) / 100).toFixed(2));
    const areaAcre = (areaHectares * 2.47105).toFixed(2);
    const areaText = `${areaHectares} Hectares (${areaAcre} Acres)`;

    // Distribution of statuses:
    // Mostly Published for citizen accessibility, verified, and some in-review
    let status: LandRecordEntity['status'] = 'Published';
    if (i % 7 === 0) status = 'Verified';
    else if (i % 11 === 0) status = 'Pending Verification';
    else if (i === 139) status = 'Processing';
    else if (i === 140) status = 'Uploaded';

    // Disputed / Risk records: around 12% high risk, 25% medium risk
    let disputeRiskScore = 10 + ((i * 13) % 25);
    let disputeRiskLevel: 'Low' | 'Medium' | 'High' = 'Low';
    const disputeReasons: string[] = [];

    if (i % 8 === 0) {
      disputeRiskScore = 75 + (i % 20);
      disputeRiskLevel = 'High';
      disputeReasons.push(`Civil Court Suit No. ${(200 + i)}/2024 pending at ${distInfo.district} District Court`);
      disputeReasons.push(`Contested succession entry under State Land Revenue Code`);
    } else if (i % 4 === 0) {
      disputeRiskScore = 45 + (i % 22);
      disputeRiskLevel = 'Medium';
      disputeReasons.push(`Boundary friction with adjacent Survey ${100 + ((i + 1) % 80)}`);
    }

    // Confidence distribution
    let overallConfidence = 95.5 + ((i * 7) % 40) / 10;
    if (disputeRiskLevel === 'High') overallConfidence = 68.0 + (i % 18);
    else if (status === 'Pending Verification') overallConfidence = 82.0 + (i % 12);
    else if (status === 'Uploaded' || status === 'Processing') overallConfidence = 0;
    overallConfidence = Number(overallConfidence.toFixed(1));

    // GIS Coordinates around district center
    const latOffset = (((i * 17) % 100) - 50) * 0.0015;
    const lngOffset = (((i * 23) % 100) - 50) * 0.0015;
    const centerLat = Number((distInfo.centerLat + latOffset).toFixed(6));
    const centerLng = Number((distInfo.centerLng + lngOffset).toFixed(6));

    const polygon: [number, number][] = [
      [Number((centerLat - 0.0010).toFixed(6)), Number((centerLng - 0.0012).toFixed(6))],
      [Number((centerLat + 0.0015).toFixed(6)), Number((centerLng - 0.0006).toFixed(6))],
      [Number((centerLat + 0.0011).toFixed(6)), Number((centerLng + 0.0015).toFixed(6))],
      [Number((centerLat - 0.0008).toFixed(6)), Number((centerLng + 0.0011).toFixed(6))],
      [Number((centerLat - 0.0010).toFixed(6)), Number((centerLng - 0.0012).toFixed(6))]
    ];

    let rawOcrText = '';
    if (distInfo.state === 'Maharashtra') {
      rawOcrText = `महाराष्ट्र शासन - महसूल व वन विभाग
गाव नमुना सात (अधिकार अभिलेख पत्रक)
गाव: ${talukaObj.mr || talukaObj.name} | तालुका: ${talukaObj.mr || talukaObj.name} | जिल्हा: ${distInfo.districtMr || distInfo.district}
भूमापन क्रमांक व उपविभाग: ${surveyNumber} | खाते क्रमांक: ${khataNumber}
भोगवटादाराचे नाव: ${ownerNameMr}
फेरफार क्रमांक: ${mutationNumber}
एकूण क्षेत्र: ${areaHectares} हेक्टर | आकार: रु. ${(areaHectares * 12.5).toFixed(2)}
इतर हक्क व बोजा: ${disputeRiskLevel === 'High' ? 'दिवाणी न्यायालय दावा प्रलंबित व मनाई हुकूम' : 'बँक ऑफ महाराष्ट्र पीक कर्ज बोजा रु. १,५०,०००'}`;
    } else {
      rawOcrText = `GOVERNMENT OF ${distInfo.state.toUpperCase()} - REVENUE DEPARTMENT
Official Cadastral Record: ${distInfo.recordType}
Village: ${villageName} | Tehsil/Taluka: ${talukaObj.name} | District: ${distInfo.district} (${distInfo.districtHi || distInfo.district})
Survey / Khasra No: ${surveyNumber} | Khata No: ${khataNumber}
Recorded Landholder: ${ownerNameEn} s/o ${fatherNameEn}
Mutation Register Entry: ${mutationNumber}
Total Parcel Extent: ${areaText}
Encumbrances & Remarks: ${disputeRiskLevel === 'High' ? `Civil Injunction Pending at ${distInfo.district} District Court` : 'Clear Title - Certified by Revenue Authority'}`;
    }

    const fields: LandRecordEntity['fields'] = {
      ownerName: {
        fieldName: 'ownerName',
        label: 'Owner Name',
        value: ownerNameEn,
        confidence: overallConfidence ? Math.min(99.4, overallConfidence + 1.2) : 0,
        ocrSource: ownerNameMr,
        aiCorrectedValue: ownerNameEn,
        originalValue: ownerNameEn,
        isLowConfidence: overallConfidence < 70,
        isMediumConfidence: overallConfidence >= 70 && overallConfidence < 95,
        isHighConfidence: overallConfidence >= 95,
        status: status === 'Published' ? 'accepted' : 'pending'
      },
      fatherName: {
        fieldName: 'fatherName',
        label: "Father's Name",
        value: fatherNameEn,
        confidence: overallConfidence ? Math.min(98.8, overallConfidence + 0.5) : 0,
        ocrSource: fatherNameMr,
        aiCorrectedValue: fatherNameEn,
        originalValue: fatherNameEn,
        isLowConfidence: overallConfidence < 70,
        isMediumConfidence: overallConfidence >= 70 && overallConfidence < 95,
        isHighConfidence: overallConfidence >= 95,
        status: status === 'Published' ? 'accepted' : 'pending'
      },
      surveyNumber: {
        fieldName: 'surveyNumber',
        label: 'Survey Number',
        value: surveyNumber,
        confidence: overallConfidence ? Math.min(99.6, overallConfidence + 1.5) : 0,
        ocrSource: surveyNumber,
        aiCorrectedValue: surveyNumber,
        originalValue: surveyNumber,
        isLowConfidence: false,
        isMediumConfidence: overallConfidence < 95,
        isHighConfidence: overallConfidence >= 95,
        status: status === 'Published' ? 'accepted' : 'pending'
      },
      khataNumber: {
        fieldName: 'khataNumber',
        label: 'Khata Number',
        value: khataNumber,
        confidence: overallConfidence ? Math.min(97.9, overallConfidence) : 0,
        ocrSource: khataNumber.replace('KH-', ''),
        aiCorrectedValue: khataNumber,
        originalValue: khataNumber,
        isLowConfidence: overallConfidence < 70,
        isMediumConfidence: overallConfidence >= 70 && overallConfidence < 95,
        isHighConfidence: overallConfidence >= 95,
        status: status === 'Published' ? 'accepted' : 'pending'
      },
      mutationNumber: {
        fieldName: 'mutationNumber',
        label: 'Mutation Number',
        value: mutationNumber,
        confidence: overallConfidence ? Math.min(96.5, overallConfidence) : 0,
        ocrSource: mutationNumber,
        aiCorrectedValue: mutationNumber,
        originalValue: mutationNumber,
        isLowConfidence: overallConfidence < 70,
        isMediumConfidence: overallConfidence >= 70 && overallConfidence < 95,
        isHighConfidence: overallConfidence >= 95,
        status: status === 'Published' ? 'accepted' : 'pending'
      },
      village: {
        fieldName: 'village',
        label: 'Village',
        value: villageName,
        confidence: 99.1,
        ocrSource: talukaObj.mr || villageName,
        aiCorrectedValue: villageName,
        originalValue: villageName,
        isLowConfidence: false,
        isMediumConfidence: false,
        isHighConfidence: true,
        status: 'accepted'
      },
      taluka: {
        fieldName: 'taluka',
        label: 'Taluka',
        value: talukaObj.name,
        confidence: 99.2,
        ocrSource: talukaObj.mr || talukaObj.name,
        aiCorrectedValue: talukaObj.name,
        originalValue: talukaObj.name,
        isLowConfidence: false,
        isMediumConfidence: false,
        isHighConfidence: true,
        status: 'accepted'
      },
      district: {
        fieldName: 'district',
        label: 'District',
        value: distInfo.district,
        confidence: 99.7,
        ocrSource: distInfo.districtMr || distInfo.district,
        aiCorrectedValue: distInfo.district,
        originalValue: distInfo.district,
        isLowConfidence: false,
        isMediumConfidence: false,
        isHighConfidence: true,
        status: 'accepted'
      },
      area: {
        fieldName: 'area',
        label: 'Land Area',
        value: areaText,
        confidence: overallConfidence ? Math.min(96.2, overallConfidence) : 0,
        ocrSource: `${areaHectares} हेक्टर`,
        aiCorrectedValue: areaText,
        originalValue: areaText,
        isLowConfidence: overallConfidence < 70,
        isMediumConfidence: overallConfidence >= 70 && overallConfidence < 95,
        isHighConfidence: overallConfidence >= 95,
        status: status === 'Published' ? 'accepted' : 'pending'
      },
      landType: {
        fieldName: 'landType',
        label: 'Land Classification',
        value: landTypeObj.en,
        confidence: overallConfidence ? Math.min(95.0, overallConfidence - 1) : 0,
        ocrSource: landTypeObj.mr,
        aiCorrectedValue: landTypeObj.en,
        originalValue: landTypeObj.en,
        isLowConfidence: overallConfidence < 70,
        isMediumConfidence: overallConfidence >= 70 && overallConfidence < 95,
        isHighConfidence: overallConfidence >= 95,
        status: status === 'Published' ? 'accepted' : 'pending'
      }
    };

    const record: LandRecordEntity = {
      id,
      surveyNumber,
      khataNumber,
      mutationNumber,
      ownerName: ownerNameEn,
      ownerNameMr,
      fatherName: fatherNameEn,
      fatherNameMr,
      village: villageName,
      taluka: talukaObj.name,
      district: distInfo.district,
      districtMr: distInfo.districtMr || distInfo.district,
      state: distInfo.state,
      area: areaText,
      areaHectares,
      landType: landTypeObj.en,
      landTypeMr: landTypeObj.mr,
      cropDetails: landTypeObj.crops,
      registrationDate: `202${(i % 4) + 2}-0${(i % 9) + 1}-1${(i % 8) + 1}`,
      boundaryDetails: {
        north: `Survey No. Adjacent (${ln.en} Family)`,
        south: `Panchayat Water Channel / Road`,
        east: `Survey No. ${101 + ((i + 2) % 80)}`,
        west: `Village Public Boundary`
      },
      documentUrl: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80',
      documentType: i % 3 === 0 ? 'PDF' : i % 3 === 1 ? 'JPG' : 'PNG',
      documentName: `${distInfo.stateCode}_${distInfo.code}_${surveyNumber.replace(/[\/\\#]/g, '_')}.pdf`,
      fileSize: `${(1.8 + ((i * 3) % 25) / 10).toFixed(1)} MB`,
      overallConfidence,
      status,
      uploadedById: 'usr_gov_01',
      uploadedByName: 'Rajesh Sharma',
      assignedOfficerId: 'usr_ver_01',
      assignedOfficerName: 'Dr. Sunita Kulkarni',
      uploadDate: `2026-09-${String(10 + (i % 9)).padStart(2, '0')}`,
      verifiedDate: (status === 'Verified' || status === 'Published') ? '2026-09-18' : undefined,
      verifiedBy: (status === 'Verified' || status === 'Published') ? 'Dr. Sunita Kulkarni (Senior Tehsildar)' : undefined,
      verificationRemarks: (status === 'Verified' || status === 'Published')
        ? 'Cross-validated with Tahsil Revenue Register. Digital Signature & QR seal affixed.'
        : undefined,
      disputeRiskScore,
      disputeRiskLevel,
      disputeReasons,
      qrCodeData: `BHULEKH-GOV-IN|ID:${id}|SURVEY:${surveyNumber}|DIST:${distInfo.district}|STATUS:${status.toUpperCase()}`,
      digitalSignatureHash: `0x${((i * 123456789).toString(16) + 'abcdef0123456789').substring(0, 32)}`,
      gisCoordinates: { lat: centerLat, lng: centerLng },
      parcelPolygon: polygon,
      rawOcrText,
      fields,
      processingTimeline: [
        {
          stage: 'UPLOAD',
          title: 'Document Uploaded & Ingested',
          description: `Uploaded by Rajesh Sharma for ${distInfo.district} District`,
          status: 'completed',
          timestamp: `2026-09-18 09:${String(10 + (i % 40)).padStart(2, '0')}:00`,
          durationMs: 950
        },
        {
          stage: 'OCR',
          title: 'Sarvam Vision Multi-Lingual OCR',
          description: `Devanagari & English text extracted with ${overallConfidence}% recognition`,
          status: status === 'Uploaded' ? 'pending' : 'completed',
          timestamp: `2026-09-18 09:${String(10 + (i % 40)).padStart(2, '0')}:08`,
          durationMs: 6400
        },
        {
          stage: 'AI_EXTRACTION',
          title: 'Entity Validation & Classification',
          description: 'Survey fractions, Khata index, and owner hierarchy parsed',
          status: status === 'Uploaded' ? 'pending' : 'completed',
          timestamp: `2026-09-18 09:${String(10 + (i % 40)).padStart(2, '0')}:14`,
          durationMs: 5200
        },
        {
          stage: 'CONFIDENCE',
          title: 'Decision Engine Scoring',
          description: `Score: ${overallConfidence}% | Risk: ${disputeRiskLevel}`,
          status: status === 'Uploaded' || status === 'Processing' ? 'pending' : 'completed',
          timestamp: `2026-09-18 09:${String(10 + (i % 40)).padStart(2, '0')}:16`,
          durationMs: 600
        },
        {
          stage: 'VERIFICATION',
          title: status === 'Published' || status === 'Verified' ? 'Gazetted Endorsement Completed' : 'Awaiting Gazetted Endorsement',
          description: status === 'Published' || status === 'Verified' ? 'Verified by Dr. Sunita Kulkarni' : 'Assigned to Verification Queue',
          status: (status === 'Published' || status === 'Verified') ? 'completed' : status === 'Pending Verification' ? 'in_progress' : 'pending'
        }
      ],
      versions: [
        {
          version: 1,
          updatedAt: `2026-09-18 09:${String(10 + (i % 40)).padStart(2, '0')}:16`,
          updatedBy: 'AI Pipeline (Sarvam OCR + Groq)',
          changesSummary: 'Initial automated cadastral extraction'
        }
      ]
    };

    records.push(record);

    // OCR Result entity
    ocrResults.push({
      id: `ocr_${id}`,
      recordId: id,
      rawText: rawOcrText,
      engine: 'Sarvam Vision Multi-Lingual v2.4',
      languageDetected: 'Marathi (Devanagari) + English',
      confidence: overallConfidence,
      extractedJson: fields,
      createdAt: record.uploadDate
    });

    // GIS Parcel entity
    gisParcels.push({
      id: `gis_${id}`,
      recordId: id,
      surveyNumber,
      village: villageName,
      district: distInfo.district,
      state: distInfo.state,
      areaSqM: Math.round(areaHectares * 10000),
      centroid: { lat: centerLat, lng: centerLng },
      polygon,
      status,
      riskScore: disputeRiskScore,
      boundaryDescription: `N: Survey ${100 + i}, S: Canal, E: Survey ${102 + i}, W: Road`
    });

    // Dispute entity if high or medium risk
    if (disputeRiskLevel === 'High') {
      disputeScores.push({
        id: `disp_${id}`,
        recordId: id,
        surveyNumber,
        district: distInfo.district,
        riskScore: disputeRiskScore,
        riskLevel: 'High',
        courtCaseNumber: `Suit No. ${(200 + i)}/2024`,
        courtName: `${distInfo.district} District & Sessions Court`,
        disputeType: 'Civil Title & Succession Injunction',
        reasons: disputeReasons,
        createdAt: '2026-09-10 11:30:00'
      });
    }

    // Tamper report for 3 specific records
    if (i === 12 || i === 44 || i === 76) {
      tamperReports.push({
        id: `tamp_${id}`,
        recordId: id,
        surveyNumber,
        reportType: i === 12 ? 'HASH_MISMATCH' : i === 44 ? 'BOUNDARY_OVERLAP' : 'FALSIFIED_SEAL',
        severity: i === 12 ? 'CRITICAL' : 'WARNING',
        reportedBy: 'AI Cadastral Sentinel Engine',
        status: 'INVESTIGATING',
        description: `Potential irregularity identified in historical deed record ${id}`,
        findings: `Cryptographic SHA-256 seal delta detected between state ledger and digitized extract.`,
        createdAt: '2026-09-15 14:20:00'
      });
    }
  }

  // Initial audit logs
  auditLogs.push(
    {
      id: 'aud_001',
      recordId: 'SYSTEM',
      user: 'Vikramaditya Roy, IAS',
      role: 'DISTRICT_ADMIN',
      action: 'SYSTEM_BOOT',
      oldValue: 'None',
      newValue: 'Production Bhulekh System Online with 100 Verified Records',
      timestamp: '2026-09-18 08:00:00',
      ipAddress: '10.24.112.1',
      device: 'District HQ Primary Server',
      remarks: 'Full persistence database synchronized across 5 Maharashtra divisions'
    },
    {
      id: 'aud_002',
      recordId: 'BHL-MH-NSK-2026-001',
      surveyNumber: '142/3B',
      user: 'Dr. Sunita Kulkarni',
      role: 'VERIFICATION_OFFICER',
      action: 'APPROVE_RECORD',
      oldValue: 'Pending Verification',
      newValue: 'Published (Public Access Enabled)',
      timestamp: '2026-09-18 10:20:00',
      ipAddress: '10.24.112.92',
      device: 'Collectorate Desktop Chrome / Windows 11',
      remarks: 'Digital Signature SHA-256 generated and QR code affixed'
    }
  );

  // Initial notifications
  notifications.push(
    {
      id: 'notif_001',
      userId: 'usr_ver_01',
      title: 'New Verification Queue Assignment',
      message: 'Record BHL-MH-NSK-2026-088 requires scrutiny due to low confidence (78.5%).',
      type: 'VERIFICATION_ASSIGNED',
      isRead: false,
      link: 'verification_queue',
      createdAt: '2026-09-18 10:15:00'
    },
    {
      id: 'notif_002',
      userId: 'usr_gov_01',
      title: 'OCR Ingestion Pipeline Completed',
      message: 'Batch of 4 deeds in Trimbakeshwar successfully parsed and classified.',
      type: 'OCR_COMPLETED',
      isRead: false,
      link: 'processing_status',
      createdAt: '2026-09-18 09:45:00'
    },
    {
      id: 'notif_003',
      userId: 'usr_adm_01',
      title: 'High-Risk Dispute Escalated',
      message: 'Civil suit flag detected on Survey 142/3A in Nashik district.',
      type: 'SYSTEM_ALERT',
      isRead: true,
      link: 'analytics',
      createdAt: '2026-09-17 16:30:00'
    }
  );

  return {
    records,
    ocrResults,
    auditLogs,
    gisParcels,
    disputeScores,
    tamperReports,
    notifications,
    verificationLogs
  };
}
