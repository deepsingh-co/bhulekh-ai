// Comprehensive Pan-India Cadastral Geography Database
// Covers all major Indian States, Districts, Tehsils/Talukas, and Villages
// Includes real geographic centroid coordinates for GIS mapping

export interface VillageInfo {
  name: string;
  nameHi?: string;
  nameRegional?: string;
  taluka: string;
  lat?: number;
  lng?: number;
}

export interface DistrictInfo {
  name: string;
  nameHi?: string;
  nameRegional?: string;
  code: string;
  centerLat: number;
  centerLng: number;
  talukas: {
    name: string;
    nameHi?: string;
    villages: string[];
  }[];
}

export interface StateInfo {
  name: string;
  code: string;
  nameHi: string;
  nameRegional?: string;
  regionalLanguage: string;
  recordTerm: string; // e.g. "7/12 Satbara", "Khasra-Khatauni", "RTC Pahani", "Patta Chitta"
  centerLat: number;
  centerLng: number;
  defaultZoom: number;
  districts: DistrictInfo[];
}

export const INDIA_STATES_DATA: StateInfo[] = [
  {
    name: 'Maharashtra',
    code: 'MH',
    nameHi: 'महाराष्ट्र',
    nameRegional: 'महाराष्ट्र',
    regionalLanguage: 'mr',
    recordTerm: '7/12 Satbara (सातबारा)',
    centerLat: 19.7515,
    centerLng: 75.7139,
    defaultZoom: 7,
    districts: [
      {
        name: 'Nashik',
        code: 'NSK',
        nameHi: 'नासिक',
        nameRegional: 'नाशिक',
        centerLat: 19.9975,
        centerLng: 73.7898,
        talukas: [
          { name: 'Trimbakeshwar', nameHi: 'त्र्यंबकेश्वर', villages: ['Trimbak', 'Anjaneri', 'Brahma Valley', 'Pegalwadi', 'Harsul', 'Behedpada'] },
          { name: 'Nashik', nameHi: 'नाशिक', villages: ['Deolali', 'Makhmalabad', 'Mhasrul', 'Pathardi', 'Gangapur', 'Adgaon'] },
          { name: 'Igatpuri', nameHi: 'इगतपुरी', villages: ['Ghoti', 'Bhavali', 'Tringalwadi', 'Kavnai', 'Vaitarna'] },
          { name: 'Sinnar', nameHi: 'सिन्नर', villages: ['Musalgaon', 'Pangri', 'Baragaon Pimpri', 'Dapur', 'Wavi'] },
          { name: 'Niphad', nameHi: 'निफाड', villages: ['Pimpalgaon Baswant', 'Ozar', 'Kundewadi', 'Ranwad', 'Sukena'] },
          { name: 'Dindori', nameHi: 'दिंडोरी', villages: ['Vani', 'Janori', 'Umrale', 'Khedgaon', 'Mhasane'] },
        ]
      },
      {
        name: 'Pune',
        code: 'PUN',
        nameHi: 'पुणे',
        nameRegional: 'पुणे',
        centerLat: 18.5204,
        centerLng: 73.8567,
        talukas: [
          { name: 'Haveli', nameHi: 'हवेली', villages: ['Wagholi', 'Hadapsar', 'Uruli Kanchan', 'Loni Kalbhor', 'Khadakwasla'] },
          { name: 'Baramati', nameHi: 'बारामती', villages: ['Malegaon', 'Songaon', 'Medad', 'Khandaj', 'Supa', 'Katewadi'] },
          { name: 'Shirur', nameHi: 'शिरूर', villages: ['Sanaswadi', 'Ranjangaon', 'Shikrapur', 'Koregaon Bhima', 'Nhavare'] },
          { name: 'Mulshi', nameHi: 'मुळशी', villages: ['Pirangut', 'Paud', 'Lavale', 'Hinjawadi', 'Tamhini'] },
          { name: 'Khed', nameHi: 'खेड', villages: ['Chakan', 'Alandi', 'Rajgurunagar', 'Kadus', 'Bham'] },
        ]
      },
      {
        name: 'Nagpur',
        code: 'NGP',
        nameHi: 'नागपुर',
        nameRegional: 'नागपूर',
        centerLat: 21.1458,
        centerLng: 79.0882,
        talukas: [
          { name: 'Hingna', nameHi: 'हिंगणा', villages: ['Wadi', 'Wanadongri', 'Gumgaon', 'Nildoh', 'Raipur'] },
          { name: 'Umred', nameHi: 'उमरेड', villages: ['Bhiwapur', 'Kuhi', 'Makardhokda', 'Salai', 'Sirsi'] },
          { name: 'Kamptee', nameHi: 'कामठी', villages: ['Kanhan', 'Yerkheda', 'Bhilgaon', 'Kapsi', 'Gondegaon'] },
          { name: 'Saoner', nameHi: 'सावनेर', villages: ['Khapa', 'Kelod', 'Bichwa', 'Patan', 'Ghatrohana'] },
        ]
      },
      {
        name: 'Chhatrapati Sambhajinagar',
        code: 'AUR',
        nameHi: 'छत्रपति संभाजीनगर',
        nameRegional: 'छत्रपती संभाजीनगर',
        centerLat: 19.8762,
        centerLng: 75.3433,
        talukas: [
          { name: 'Paithan', nameHi: 'पैठन', villages: ['Shevgaon Road', 'Pachod', 'Bidkin', 'Balepur', 'Navgaon'] },
          { name: 'Gangapur', nameHi: 'गंगापुर', villages: ['Waluj', 'Lasur', 'Bhendala', 'Doregaon', 'Turkabad'] },
          { name: 'Khuldabad', nameHi: 'खुलताबाद', villages: ['Ellora', 'Verul', 'Bhadra Maruti', 'Kagzipura', 'Roza'] },
          { name: 'Vaijapur', nameHi: 'वैजापुर', villages: ['Rotegaon', 'Shiur', 'Khandala', 'Borsar', 'Mahalgaon'] }
        ]
      },
      {
        name: 'Mumbai Suburb',
        code: 'MUM',
        nameHi: 'मुंबई उपनगर',
        nameRegional: 'मुंबई उपनगर',
        centerLat: 19.0760,
        centerLng: 72.8777,
        talukas: [
          { name: 'Kurla', nameHi: 'कुर्ला', villages: ['Kurla CTS', 'Ghatkopar', 'Vikhroli', 'Kanjurmarg', 'Bhandup'] },
          { name: 'Andheri', nameHi: 'अंधेरी', villages: ['Marol', 'Saki Naka', 'Versova', 'Oshiwara', 'Juhu CTS'] },
          { name: 'Borivali', nameHi: 'बोरिवली', villages: ['Kandivali', 'Dahisar', 'Gorai', 'Malad CTS', 'Charkop'] }
        ]
      },
      {
        name: 'Kolhapur',
        code: 'KOP',
        nameHi: 'कोल्हापुर',
        nameRegional: 'कोल्हापूर',
        centerLat: 16.7050,
        centerLng: 74.2433,
        talukas: [
          { name: 'Karveer', nameHi: 'करवीर', villages: ['Uchgaon', 'Shiroli', 'Kagal Road', 'Vadange', 'Chikhali'] },
          { name: 'Panhala', nameHi: 'पन्हाला', villages: ['Panhala Fort', 'Kodoli', 'Warna Nagar', 'Bazar Bhogaon'] },
          { name: 'Shirol', nameHi: 'शिरोळ', villages: ['Jaysingpur', 'Kurundwad', 'Nandani', 'Ganeshwadi'] }
        ]
      }
    ]
  },
  {
    name: 'Uttar Pradesh',
    code: 'UP',
    nameHi: 'उत्तर प्रदेश',
    nameRegional: 'उत्तर प्रदेश',
    regionalLanguage: 'hi',
    recordTerm: 'Khasra-Khatauni (खसरा-खतौनी / RoR)',
    centerLat: 26.8467,
    centerLng: 80.9462,
    defaultZoom: 7,
    districts: [
      {
        name: 'Lucknow',
        code: 'LKO',
        nameHi: 'लखनऊ',
        centerLat: 26.8467,
        centerLng: 80.9462,
        talukas: [
          { name: 'Mohanlalganj', nameHi: 'मोहनलालगंज', villages: ['Gosainganj', 'Nagram', 'Khujauli', 'Dehwa', 'Sisendi', 'Kankaha'] },
          { name: 'Malihabad', nameHi: 'मलिहाबाद', villages: ['Rahimabad', 'Kasmandi Kalan', 'Mirzapur', 'Saspan', 'Bakhtiyarnagar'] },
          { name: 'Bakshi Ka Talab', nameHi: 'बख्शी का तालाब', villages: ['Itaunja', 'Mahona', 'Kathwara', 'Astauna', 'Mampur'] },
          { name: 'Sadar', nameHi: 'सदर', villages: ['Gomti Nagar Ext', 'Chinhat', 'Sarojini Nagar', 'Bijnor', 'Kakori'] }
        ]
      },
      {
        name: 'Varanasi',
        code: 'VNS',
        nameHi: 'वाराणसी',
        centerLat: 25.3176,
        centerLng: 82.9739,
        talukas: [
          { name: 'Pindra', nameHi: 'पिंडरा', villages: ['Phulpur', 'Babatpur', 'Mangari', 'Kathiraon', 'Sindhora'] },
          { name: 'Sadar', nameHi: 'सदर', villages: ['Shivpur', 'Ramnagar', 'Sarnath', 'Lohta', 'Kandwa'] },
          { name: 'Rohaniya', nameHi: 'रोहनिया', villages: ['Mohansarai', 'Raja Talab', 'Mirzamurad', 'Kachnar', 'Gangapur'] }
        ]
      },
      {
        name: 'Agra',
        code: 'AGR',
        nameHi: 'आगरा',
        centerLat: 27.1767,
        centerLng: 78.0081,
        talukas: [
          { name: 'Fatehabad', nameHi: 'फतेहाबाद', villages: ['Doki', 'Mutnai', 'Barauda', 'Shamshabad', 'Dhimshri'] },
          { name: 'Kheragarh', nameHi: 'खेरागढ़', villages: ['Saiya', 'Jagner', 'Chitahat', 'Kagarol', 'Barauli'] },
          { name: 'Bah', nameHi: 'बाह', villages: ['Pinahat', 'Jaitpur', 'Bateshwar', 'Kachhpura', 'Chambal Border'] },
          { name: 'Etmadpur', nameHi: 'एत्मादपुर', villages: ['Khandauli', 'Barhan', 'Semra', 'Rundh', 'Dhanoli'] }
        ]
      },
      {
        name: 'Kanpur Nagar',
        code: 'KNP',
        nameHi: 'कानपुर नगर',
        centerLat: 26.4499,
        centerLng: 80.3319,
        talukas: [
          { name: 'Bilhaur', nameHi: 'बिल्हौर', villages: ['Araul', 'Makanpur', 'Kakwan', 'Chaubepur', 'Shivrajpur'] },
          { name: 'Ghatampur', nameHi: 'घाटमपुर', villages: ['Bhitargaon', 'Sajeti', 'Patara', 'Koran', 'Reona'] },
          { name: 'Sadar', nameHi: 'सदर', villages: ['Kalyanpur', 'Bithoor', 'Mandhana', 'Panki', 'Chakeri'] }
        ]
      },
      {
        name: 'Prayagraj',
        code: 'PRY',
        nameHi: 'प्रयागराज',
        centerLat: 25.4358,
        centerLng: 81.8463,
        talukas: [
          { name: 'Phulpur', nameHi: 'फूलपुर', villages: ['Sahson', 'Jhusi', 'Mubarakpur', 'Bahadurpur', 'Kotiya'] },
          { name: 'Soraon', nameHi: 'सोरांव', villages: ['Mauaima', 'Holagarh', 'Dahiyawan', 'Shantipur', 'Malaka'] },
          { name: 'Karchhana', nameHi: 'करछना', villages: ['Naini Industrial', 'Kohdar', 'Bara', 'Jasra', 'Shankargarh'] }
        ]
      },
      {
        name: 'Gorakhpur',
        code: 'GKP',
        nameHi: 'गोरखपुर',
        centerLat: 26.7606,
        centerLng: 83.3732,
        talukas: [
          { name: 'Sahjanwa', nameHi: 'सहजनवा', villages: ['Pipraich', 'Bhangha', 'Ghaghragram', 'Gida', 'Tehsil Road'] },
          { name: 'Chauri Chaura', nameHi: 'चौरी चौरा', villages: ['Mundera Bazar', 'Sardar Nagar', 'Brahmpur', 'Bhaironpur'] },
          { name: 'Bansgaon', nameHi: 'बांसगांव', villages: ['Kauriram', 'Uruwa', 'Gola', 'Barhalganj'] }
        ]
      }
    ]
  },
  {
    name: 'Karnataka',
    code: 'KA',
    nameHi: 'कर्नाटक',
    nameRegional: 'ಕರ್ನಾಟಕ',
    regionalLanguage: 'kn',
    recordTerm: 'Bhoomi RTC Pahani (ಪಹಣಿ / Record of Rights)',
    centerLat: 15.3173,
    centerLng: 75.7139,
    defaultZoom: 7,
    districts: [
      {
        name: 'Bengaluru Urban',
        code: 'BLR',
        nameHi: 'बेंगलुरु शहरी',
        nameRegional: 'ಬೆಂಗಳೂರು ನಗರ',
        centerLat: 12.9716,
        centerLng: 77.5946,
        talukas: [
          { name: 'Bengaluru North', nameHi: 'बेंगलुरु उत्तर', villages: ['Yelahanka', 'Hesaraghatta', 'Jala', 'Dasanapura', 'Chikkabanavara'] },
          { name: 'Bengaluru South', nameHi: 'बेंगलुरु दक्षिण', villages: ['Kengeri', 'Begur', 'Uttarahalli', 'Tavarekere', 'Vajarahalli'] },
          { name: 'Bengaluru East', nameHi: 'बेंगलुरु पूर्व', villages: ['K.R. Puram', 'Varthur', 'Bidarahalli', 'Mahadevapura', 'Kadugodi'] },
          { name: 'Anekal', nameHi: 'अनेकल', villages: ['Attibele', 'Sarjapura', 'Jigani', 'Chandapura', 'Bannerghatta'] }
        ]
      },
      {
        name: 'Mysuru',
        code: 'MYS',
        nameHi: 'मैसूरु',
        nameRegional: 'ಮೈಸೂರು',
        centerLat: 12.2958,
        centerLng: 76.6394,
        talukas: [
          { name: 'Nanjangud', nameHi: 'नंजनगुड', villages: ['Hullahalli', 'Debur', 'Hedathale', 'Kavalande', 'Bilikere'] },
          { name: 'Hunsur', nameHi: 'हुंसूर', villages: ['Biligere', 'Dharmapura', 'Gavadagere', 'Kallahalli', 'Ratnapuri'] },
          { name: 'T. Narasipura', nameHi: 'टी. नरसीपुर', villages: ['Bannur', 'Sosale', 'Muguru', 'Alagodu', 'Madapura'] }
        ]
      },
      {
        name: 'Belagavi',
        code: 'BEL',
        nameHi: 'बेलगावी',
        nameRegional: 'ಬೆಳಗಾವಿ',
        centerLat: 15.8497,
        centerLng: 74.4977,
        talukas: [
          { name: 'Gokak', nameHi: 'गोकाक', villages: ['Koujalgi', 'Arabhavi', 'Ghataprabha', 'Lolasur', 'Mamdapur'] },
          { name: 'Chikkodi', nameHi: 'चिक्कोडी', villages: ['Nipani', 'Sadalga', 'Kabbur', 'Examba', 'Kerur'] },
          { name: 'Khanapur', nameHi: 'खानापुर', villages: ['Nandgad', 'Bidi', 'Gunji', 'Jamboti', 'Londa'] }
        ]
      },
      {
        name: 'Dharwad',
        code: 'DHD',
        nameHi: 'धारवाड़',
        nameRegional: 'ಧಾರವಾಡ',
        centerLat: 15.4589,
        centerLng: 75.0078,
        talukas: [
          { name: 'Hubballi', nameHi: 'हुब्बली', villages: ['Navalgund', 'Amargol', 'Bhairidevarakoppa', 'Unkal', 'Kusugal'] },
          { name: 'Kundgol', nameHi: 'कुंडगोल', villages: ['Kamadolli', 'Saunshi', 'Yeliwal', 'Gudenakatti'] }
        ]
      }
    ]
  },
  {
    name: 'Gujarat',
    code: 'GJ',
    nameHi: 'गुजरात',
    nameRegional: 'ગુજરાત',
    regionalLanguage: 'gu',
    recordTerm: 'AnyRoR 7/12 & 8A (૭/૧૨ અને ૮-અ)',
    centerLat: 22.2587,
    centerLng: 71.1924,
    defaultZoom: 7,
    districts: [
      {
        name: 'Ahmedabad',
        code: 'AMD',
        nameHi: 'अहमदाबाद',
        nameRegional: 'અમદાવાદ',
        centerLat: 23.0225,
        centerLng: 72.5714,
        talukas: [
          { name: 'Sanand', nameHi: 'साणंद', villages: ['Nidhrad', 'Chekhla', 'Telav', 'Goraj', 'Manipuri', 'Rampur'] },
          { name: 'Daskroi', nameHi: 'दसक्रोई', villages: ['Bareja', 'Bhat', 'Kathwada', 'Kuha', 'Aslali', 'Gatrad'] },
          { name: 'Dholka', nameHi: 'धोलका', villages: ['Bavla', 'Saragwala', 'Koth', 'Rampur', 'Ambaliyara'] },
          { name: 'Viramgam', nameHi: 'विरामगाम', villages: ['Mandal', 'Detroj', 'Hansalpur', 'Sitapur', 'Jakhwada'] }
        ]
      },
      {
        name: 'Surat',
        code: 'SRT',
        nameHi: 'सूरत',
        nameRegional: 'સુરત',
        centerLat: 21.1702,
        centerLng: 72.8311,
        talukas: [
          { name: 'Olpad', nameHi: 'ओलपाड', villages: ['Karanj', 'Masma', 'Sayan', 'Kudiana', 'Kim'] },
          { name: 'Choryasi', nameHi: 'चोर्यासी', villages: ['Sachin', 'Dumas', 'Bhimrad', 'Hazira', 'Mora'] },
          { name: 'Kamrej', nameHi: 'कामरेज', villages: ['Dholrun', 'Kholwad', 'Navagam', 'Pasodara', 'Sevni'] }
        ]
      },
      {
        name: 'Vadodara',
        code: 'BRD',
        nameHi: 'वडोदरा',
        nameRegional: 'વડોદરા',
        centerLat: 22.3072,
        centerLng: 73.1812,
        talukas: [
          { name: 'Padra', nameHi: 'पादरा', villages: ['Dabhasa', 'Mobha', 'Samiyala', 'Mujpur', 'Chokari'] },
          { name: 'Waghodia', nameHi: 'वाघोडिया', villages: ['Piparia', 'Jarod', 'Gajaravadi', 'Limda', 'Kotambi'] }
        ]
      },
      {
        name: 'Rajkot',
        code: 'RJK',
        nameHi: 'राजकोट',
        nameRegional: 'રાજકોટ',
        centerLat: 22.3039,
        centerLng: 70.8022,
        talukas: [
          { name: 'Kotda Sangani', nameHi: 'कोटड़ा सांगाणी', villages: ['Shapar', 'Veraval', 'Rajpara', 'Ardoi', 'Navagadh'] },
          { name: 'Gondal', nameHi: 'गोंडल', villages: ['Bhadva', 'Derdi', 'Ribda', 'Virpur', 'Gomta'] }
        ]
      }
    ]
  },
  {
    name: 'Rajasthan',
    code: 'RJ',
    nameHi: 'राजस्थान',
    nameRegional: 'राजस्थान',
    regionalLanguage: 'hi',
    recordTerm: 'Apna Khata Jamabandi (अपना खाता जमाबंदी / नकल)',
    centerLat: 27.0238,
    centerLng: 74.2179,
    defaultZoom: 7,
    districts: [
      {
        name: 'Jaipur',
        code: 'JPR',
        nameHi: 'जयपुर',
        centerLat: 26.9124,
        centerLng: 75.7873,
        talukas: [
          { name: 'Sanganer', nameHi: 'सांगानेर', villages: ['Watika', 'Muhana', 'Nevta', 'Shyosinghpura', 'Bilwa', 'Sitapura'] },
          { name: 'Amer', nameHi: 'आमेर', villages: ['Kukas', 'Achrol', 'Bhatton Ki Gali', 'Kantal', 'Labana'] },
          { name: 'Bassi', nameHi: 'बस्सी', villages: ['Kanota', 'Bansho', 'Jhar', 'Toonga', 'Ramsar Palawala'] },
          { name: 'Chaksu', nameHi: 'चाकसू', villages: ['Kothun', 'Shivdaspura', 'Titariya', 'Chandlai', 'Padampura'] }
        ]
      },
      {
        name: 'Jodhpur',
        code: 'JDH',
        nameHi: 'जोधपुर',
        centerLat: 26.2389,
        centerLng: 73.0243,
        talukas: [
          { name: 'Osian', nameHi: 'ओसियां', villages: ['Tiwari', 'Mathania', 'Balesar', 'Cherai', 'Samrau'] },
          { name: 'Bilara', nameHi: 'बिलाड़ा', villages: ['Pipar City', 'Bhavi', 'Ransigaon', 'Borunda', 'Tilwasni'] },
          { name: 'Luni', nameHi: 'लूणी', villages: ['Salawas', 'Doli', 'Shikarpura', 'Jhalamand', 'Mogra'] }
        ]
      },
      {
        name: 'Udaipur',
        code: 'UDP',
        nameHi: 'उदयपुर',
        centerLat: 24.5854,
        centerLng: 73.7125,
        talukas: [
          { name: 'Girwa', nameHi: 'गिर्वा', villages: ['Bhuwana', 'Sukher', 'Savina', 'Balicha', 'Titardi'] },
          { name: 'Mavli', nameHi: 'मावली', villages: ['Fatehnagar', 'Dabok', 'Ghasa', 'Kamlighat', 'Ladpura'] }
        ]
      }
    ]
  },
  {
    name: 'Tamil Nadu',
    code: 'TN',
    nameHi: 'तमिलनाडु',
    nameRegional: 'தமிழ்நாடு',
    regionalLanguage: 'ta',
    recordTerm: 'AnyService Patta Chitta (பட்டா & சிட்டா)',
    centerLat: 11.1271,
    centerLng: 78.6569,
    defaultZoom: 7,
    districts: [
      {
        name: 'Chennai',
        code: 'CHN',
        nameHi: 'चेन्नई',
        nameRegional: 'சென்னை',
        centerLat: 13.0827,
        centerLng: 80.2707,
        talukas: [
          { name: 'Tambaram', nameHi: 'तांबरम', villages: ['Chromepet', 'Pallavaram', 'Selaiyur', 'Madambakkam', 'Perungalathur'] },
          { name: 'Sholinganallur', nameHi: 'शोलिंगनल्लूर', villages: ['Perungudi', 'Thoraipakkam', 'Semmancheri', 'Navalur', 'Karapakkam'] }
        ]
      },
      {
        name: 'Coimbatore',
        code: 'CBE',
        nameHi: 'कोयम्बटूर',
        nameRegional: 'கோயம்புத்தூர்',
        centerLat: 11.0168,
        centerLng: 76.9558,
        talukas: [
          { name: 'Pollachi', nameHi: 'पोलाची', villages: ['Anaimalai', 'Kinathukadavu', 'Samathur', 'Zamin Uthukuli', 'Vettaikaranpudur'] },
          { name: 'Sulur', nameHi: 'सुलूर', villages: ['Irugur', 'Kallapalayam', 'Muthugoundenpudur', 'Arasur', 'Kaniyur'] },
          { name: 'Mettupalayam', nameHi: 'मेट्टुपालयम', villages: ['Sirumugai', 'Karamadai', 'Bellaepalayam', 'Chikkadasampalayam'] }
        ]
      },
      {
        name: 'Madurai',
        code: 'MDU',
        nameHi: 'मदुरै',
        nameRegional: 'மதுரை',
        centerLat: 9.9252,
        centerLng: 78.1198,
        talukas: [
          { name: 'Vadipatti', nameHi: 'वादिपट्टी', villages: ['Alanganallur', 'Palamedu', 'Katchakatti', 'Kulasekarankottai'] },
          { name: 'Melur', nameHi: 'मेलूर', villages: ['Kottampatti', 'Therkuvalavavu', 'Keelavalavu', 'Vellalur'] }
        ]
      }
    ]
  },
  {
    name: 'Madhya Pradesh',
    code: 'MP',
    nameHi: 'मध्य प्रदेश',
    nameRegional: 'मध्य प्रदेश',
    regionalLanguage: 'hi',
    recordTerm: 'MP Bhulekh Khasra B1 (खसरा / बी-१ खतौनी)',
    centerLat: 22.9734,
    centerLng: 78.6569,
    defaultZoom: 7,
    districts: [
      {
        name: 'Indore',
        code: 'IND',
        nameHi: 'इंदौर',
        centerLat: 22.7196,
        centerLng: 75.8577,
        talukas: [
          { name: 'Sanwer', nameHi: 'सांवेर', villages: ['Dharmapuri', 'Chandrawatiganj', 'Ajnod', 'Kshipra', 'Mangliya'] },
          { name: 'Depalpur', nameHi: 'देपालपुर', villages: ['Betma', 'Gautampura', 'Rala', 'Atoor', 'Jalodiya'] },
          { name: 'Mhow (Dr. Ambedkar Nagar)', nameHi: 'महू', villages: ['Harsola', 'Jamli', 'Bargonda', 'Kodariya', 'Patalpani'] }
        ]
      },
      {
        name: 'Bhopal',
        code: 'BPL',
        nameHi: 'भोपाल',
        centerLat: 23.2599,
        centerLng: 77.4126,
        talukas: [
          { name: 'Huzur', nameHi: 'हुजूर', villages: ['Bairagarh', 'Misrod', 'Mandideep Border', 'Neelbad', 'Ratibad'] },
          { name: 'Berasia', nameHi: 'बैरसिया', villages: ['Narsinghgarh Road', 'Gunga', 'Lalariya', 'Dungariya', 'Barkheda'] }
        ]
      },
      {
        name: 'Gwalior',
        code: 'GWL',
        nameHi: 'ग्वालियर',
        centerLat: 26.2183,
        centerLng: 78.1828,
        talukas: [
          { name: 'Morar', nameHi: 'मुरार', villages: ['Badagaon', 'Hastinapur', 'Bahodapur', 'Baretha', 'Chitora'] },
          { name: 'Dabra', nameHi: 'डबरा', villages: ['Pichhore', 'Bilaua', 'Bhitarwar', 'Antari', 'Karahiya'] }
        ]
      }
    ]
  },
  {
    name: 'Punjab',
    code: 'PB',
    nameHi: 'पंजाब',
    nameRegional: 'ਪੰਜਾਬ',
    regionalLanguage: 'pa',
    recordTerm: 'PLRS Jamabandi Fard (ਜਮ੍ਹਾਂਬੰਦੀ / ਫ਼ਰਦ)',
    centerLat: 31.1471,
    centerLng: 75.3412,
    defaultZoom: 7,
    districts: [
      {
        name: 'Ludhiana',
        code: 'LDH',
        nameHi: 'लुधियाना',
        nameRegional: 'ਲੁਧਿਆਣਾ',
        centerLat: 30.9010,
        centerLng: 75.8573,
        talukas: [
          { name: 'Khanna', nameHi: 'खन्ना', villages: ['Ikolaha', 'Bhadla', 'Alour', 'Rohno Kalan', 'Daudpur'] },
          { name: 'Jagraon', nameHi: 'जगरांव', villages: ['Sidhwan Bet', 'Swaddi Kalan', 'Manuke', 'Akhara', 'Gureh'] },
          { name: 'Samrala', nameHi: 'समराला', villages: ['Machhiwara', 'Otal', 'Bondli', 'Seh', 'Sarwarpur'] }
        ]
      },
      {
        name: 'Amritsar',
        code: 'ASR',
        nameHi: 'अमृतसर',
        nameRegional: 'ਅੰਮ੍ਰਿਤਸਰ',
        centerLat: 31.6340,
        centerLng: 74.8723,
        talukas: [
          { name: 'Ajnala', nameHi: 'अजनाला', villages: ['Chogawan', 'Ramdas', 'Bhindian', 'Boparai', 'Gaggomahal'] },
          { name: 'Baba Bakala', nameHi: 'बाबा बकाला', villages: ['Rayya', 'Beas', 'Sathiala', 'Butala', 'Wazir Bhullar'] }
        ]
      },
      {
        name: 'Patiala',
        code: 'PTL',
        nameHi: 'पटियाला',
        nameRegional: 'ਪਟਿਆਲਾ',
        centerLat: 30.3398,
        centerLng: 76.3869,
        talukas: [
          { name: 'Nabha', nameHi: 'नाभा', villages: ['Bhadson', 'Rohti Chhanna', 'Kakrala', 'Alhoran', 'Aloarkh'] },
          { name: 'Rajpura', nameHi: 'राजपुरा', villages: ['Shambhu', 'Ghanaur', 'Sehra', 'Jansua', 'Ugani'] }
        ]
      }
    ]
  },
  {
    name: 'Bihar',
    code: 'BR',
    nameHi: 'बिहार',
    nameRegional: 'बिहार',
    regionalLanguage: 'hi',
    recordTerm: 'Bihar Bhumi Dakhil Kharij (दाखिल खारिज व जमाबंदी)',
    centerLat: 25.0961,
    centerLng: 85.3131,
    defaultZoom: 7,
    districts: [
      {
        name: 'Patna',
        code: 'PAT',
        nameHi: 'पटना',
        centerLat: 25.5941,
        centerLng: 85.1376,
        talukas: [
          { name: 'Danapur', nameHi: 'दानापुर', villages: ['Khagaul', 'Shahpur', 'Usri', 'Jalalpur', 'Maner Road'] },
          { name: 'Phulwari Sharif', nameHi: 'फुलवारी शरीफ', villages: ['Sampatchak', 'Nohsa', 'Kurkuri', 'Chiksaura', 'Alampur'] },
          { name: 'Barh', nameHi: 'बाढ़', villages: ['Mokama', 'Bakhtiyarpur', 'Ghoswari', 'Athmalgola', 'Belchi'] },
          { name: 'Bikram', nameHi: 'बिक्रम', villages: ['Bihta', 'Dulhin Bazar', 'Paliganj', 'Naubatpur', 'Patepur'] }
        ]
      },
      {
        name: 'Gaya',
        code: 'GAY',
        nameHi: 'गया',
        centerLat: 24.7914,
        centerLng: 85.0002,
        talukas: [
          { name: 'Bodh Gaya', nameHi: 'बोध गया', villages: ['Bakrour', 'Mastipur', 'Mora Tal', 'Mocharim', 'Tikuna'] },
          { name: 'Sherghati', nameHi: 'शेरघाटी', villages: ['Dobhi', 'Barachatti', 'Gurua', 'Amas', 'Banke Bazar'] }
        ]
      },
      {
        name: 'Muzaffarpur',
        code: 'MUZ',
        nameHi: 'मुजफ्फरपुर',
        centerLat: 26.1209,
        centerLng: 85.3647,
        talukas: [
          { name: 'Kanti', nameHi: 'कांटी', villages: ['Damodarpur', 'Mustafapur', 'Repura', 'Kolhua', 'Paigambarpur'] },
          { name: 'Motipur', nameHi: 'मोतीपुर', villages: ['Baruraj', 'Mahmadpur', 'Tajpur', 'Singhai', 'Kathaiya'] }
        ]
      }
    ]
  },
  {
    name: 'West Bengal',
    code: 'WB',
    nameHi: 'पश्चिम बंगाल',
    nameRegional: 'পশ্চিমবঙ্গ',
    regionalLanguage: 'bn',
    recordTerm: 'Banglarbhumi Khatian & Plot (খতিয়ান ও দাগের তথ্য)',
    centerLat: 22.9868,
    centerLng: 87.8550,
    defaultZoom: 7,
    districts: [
      {
        name: 'Kolkata & North 24 Pgs',
        code: 'KOL',
        nameHi: 'कोलकाता एवं उत्तर २४ परगना',
        nameRegional: 'কলকাতা ও উত্তর ২৪ পরগণা',
        centerLat: 22.5726,
        centerLng: 88.3639,
        talukas: [
          { name: 'Barasat', nameHi: 'बारासात', villages: ['Madhyamgram', 'Deganga', 'Rajarhat', 'Badu', 'Rohanda'] },
          { name: 'Barrackpore', nameHi: 'बैरकपुर', villages: ['Titagarh', 'Khardah', 'Panihati', 'Ichhapur', 'Naihati Rural'] }
        ]
      },
      {
        name: 'Hooghly',
        code: 'HGL',
        nameHi: 'हुगली',
        nameRegional: 'হুগলী',
        centerLat: 22.9030,
        centerLng: 88.3968,
        talukas: [
          { name: 'Singur', nameHi: 'सिंगूर', villages: ['Gopalnagar', 'Beraberi', 'Khaserbheri', 'Joymolla', 'Balarambati'] },
          { name: 'Chandannagar', nameHi: 'चंदननगर', villages: ['Bhadreshwar', 'Champdani', 'Mankundu', 'Haripal'] }
        ]
      },
      {
        name: 'Darjeeling',
        code: 'DJL',
        nameHi: 'दार्जिलिंग',
        nameRegional: 'দার্জিলিং',
        centerLat: 27.0410,
        centerLng: 88.2663,
        talukas: [
          { name: 'Siliguri', nameHi: 'सिलीगुड़ी', villages: ['Matigara', 'Naxalbari', 'Phansidewa', 'Kharibari', 'Bagdogra'] },
          { name: 'Kurseong', nameHi: 'कुर्सियांग', villages: ['Mirik', 'Tung', 'Sonada', 'Pankhabari', 'Giddapahar'] }
        ]
      }
    ]
  },
  {
    name: 'Kerala',
    code: 'KL',
    nameHi: 'केरल',
    nameRegional: 'കേരളം',
    regionalLanguage: 'ml',
    recordTerm: 'e-Rekha Thandaper RoR (തണ്ടപ്പേര് / റവന്യൂ റെക്കോർഡ്)',
    centerLat: 10.8505,
    centerLng: 76.2711,
    defaultZoom: 7,
    districts: [
      {
        name: 'Ernakulam',
        code: 'EKM',
        nameHi: 'एर्नाकुलम',
        nameRegional: 'എറണാകുളം',
        centerLat: 9.9816,
        centerLng: 76.2999,
        talukas: [
          { name: 'Aluva', nameHi: 'अलुवा', villages: ['Angamaly', 'Chengamanad', 'Nedumbassery', 'Kalady', 'Choornikkara'] },
          { name: 'Kanayannur', nameHi: 'कणयन्नूर', villages: ['Kakkanad', 'Thrikkakara', 'Edappally', 'Kadavanthra', 'Mulavukad'] },
          { name: 'Kochi', nameHi: 'कोच्चि', villages: ['Mattancherry', 'Fort Kochi', 'Palluruthy', 'Kumbalangi', 'Chellanam'] }
        ]
      },
      {
        name: 'Thiruvananthapuram',
        code: 'TVM',
        nameHi: 'तिरुवनंतपुरम',
        nameRegional: 'തിരുവനന്തപുരം',
        centerLat: 8.5241,
        centerLng: 76.9366,
        talukas: [
          { name: 'Neyyattinkara', nameHi: 'नेय्याट्टिनकरा', villages: ['Balaramapuram', 'Parassala', 'Poovar', 'Vizhinjam', 'Kanjiramkulam'] },
          { name: 'Nedumangad', nameHi: 'नेडुमंगाड', villages: ['Aruvikkara', 'Karakulam', 'Vithura', 'Palode', 'Aryanad'] }
        ]
      }
    ]
  },
  {
    name: 'Telangana',
    code: 'TS',
    nameHi: 'तेलंगाना',
    nameRegional: 'తెలంగాణ',
    regionalLanguage: 'te',
    recordTerm: 'Dharani Passbook & Pahani (ధరణి పాస్‌బుక్ / పహాణీ)',
    centerLat: 18.1124,
    centerLng: 79.0193,
    defaultZoom: 7,
    districts: [
      {
        name: 'Hyderabad & Ranga Reddy',
        code: 'HYD',
        nameHi: 'हैदराबाद एवं रंगा रेड्डी',
        nameRegional: 'హైదరాబాద్ & రంగారెడ్డి',
        centerLat: 17.3850,
        centerLng: 78.4867,
        talukas: [
          { name: 'Rajendranagar', nameHi: 'राजेंद्रनगर', villages: ['Shamshabad', 'Attapur', 'Gaganpahad', 'Budvel', 'Kismatpur'] },
          { name: 'Serilingampally', nameHi: 'सेरिलिंगमपल्ली', villages: ['Gachibowli', 'Madhapur', 'Kondapur', 'Hafeezpet', 'Chandanagar'] },
          { name: 'Ibrahimpatnam', nameHi: 'इब्राहिमपटनम', villages: ['Manchal', 'Yacharam', 'Adibatla', 'Bongloor', 'Turkayamjal'] }
        ]
      },
      {
        name: 'Warangal',
        code: 'WGL',
        nameHi: 'वारंगल',
        nameRegional: 'వరంగల్',
        centerLat: 17.9689,
        centerLng: 79.5941,
        talukas: [
          { name: 'Hanamkonda', nameHi: 'हनमकोंडा', villages: ['Kazipet', 'Hasanparthy', 'Gopalapuram', 'Madikonda', 'Bhimaram'] },
          { name: 'Wardhannapet', nameHi: 'वर्धन्नापेट', villages: ['Rayaparthy', 'Parvathagiri', 'Inavole', 'Kothapalli'] }
        ]
      }
    ]
  },
  {
    name: 'Andhra Pradesh',
    code: 'AP',
    nameHi: 'आंध्र प्रदेश',
    nameRegional: 'ఆంధ్ర ప్రదేశ్',
    regionalLanguage: 'te',
    recordTerm: 'Meebhoomi 1B Adangal (మీభూమి అడంగల్ / 1-బి)',
    centerLat: 15.9129,
    centerLng: 79.7400,
    defaultZoom: 7,
    districts: [
      {
        name: 'Visakhapatnam',
        code: 'VZG',
        nameHi: 'विशाखापट्टनम',
        nameRegional: 'విశాఖపట్నం',
        centerLat: 17.6868,
        centerLng: 83.2185,
        talukas: [
          { name: 'Bheemunipatnam', nameHi: 'भीमुनिपटनम', villages: ['Bheemili', 'Tagarapuvalasa', 'Nidigattu', 'Kapuluppada', 'Mangamaripeta'] },
          { name: 'Anandapuram', nameHi: 'आनंदपुरम', villages: ['Gandi Gundam', 'Vemulavalasa', 'Gambheeram', 'Sontyam'] }
        ]
      },
      {
        name: 'Vijayawada (NTR)',
        code: 'BZA',
        nameHi: 'विजयवाड़ा',
        nameRegional: 'విజయవాడ',
        centerLat: 16.5062,
        centerLng: 80.6480,
        talukas: [
          { name: 'Mangalagiri (Amaravati)', nameHi: 'मंगलगिरि', villages: ['Navuluru', 'Atmakuru', 'Nowluru', 'Nidamarru', 'Kuragallu'] },
          { name: 'Gannavaram', nameHi: 'गन्नवरम', villages: ['Kesarapalli', 'Savargudem', 'Chinnautapalli', 'Mustabad'] }
        ]
      }
    ]
  },
  {
    name: 'Haryana',
    code: 'HR',
    nameHi: 'हरियाणा',
    nameRegional: 'हरियाणा',
    regionalLanguage: 'hi',
    recordTerm: 'Jamabandi Nakal (जमाबंदी नकल / फर्द)',
    centerLat: 29.0588,
    centerLng: 76.0856,
    defaultZoom: 7,
    districts: [
      {
        name: 'Gurugram',
        code: 'GGN',
        nameHi: 'गुरुग्राम',
        centerLat: 28.4595,
        centerLng: 77.0266,
        talukas: [
          { name: 'Sohna', nameHi: 'सोहना', villages: ['Badshahpur', 'Bhondsi', 'Silani', 'Damdama', 'Khedla', 'Raipur'] },
          { name: 'Pataudi', nameHi: 'पटौदी', villages: ['Haileymandi', 'Bhora Kalan', 'Jatauli', 'Inchhapuri', 'Uncha Majra'] },
          { name: 'Farrukhnagar', nameHi: 'फर्रुखनगर', villages: ['Siwari', 'Daultabad', 'Wazirpur', 'Garhi Harsaru', 'Khentawas'] }
        ]
      },
      {
        name: 'Karnal',
        code: 'KRL',
        nameHi: 'करनाल',
        centerLat: 29.6857,
        centerLng: 76.9905,
        talukas: [
          { name: 'Nilokheri', nameHi: 'नीलोखेड़ी', villages: ['Taraori', 'Nadana', 'Samanabahu', 'Pujam', 'Sultanpur'] },
          { name: 'Gharaunda', nameHi: 'घरौंडा', villages: ['Kohand', 'Arainpura', 'Kutail', 'Chaura', 'Bastada'] }
        ]
      }
    ]
  },
  {
    name: 'Odisha',
    code: 'OD',
    nameHi: 'ओडिशा',
    nameRegional: 'ଓଡ଼ିଶା',
    regionalLanguage: 'or',
    recordTerm: 'Bhulekh Odisha RoR (ଭୂଲେଖ ପଟ୍ଟା / RoR)',
    centerLat: 20.9517,
    centerLng: 85.0985,
    defaultZoom: 7,
    districts: [
      {
        name: 'Khordha (Bhubaneswar)',
        code: 'BBI',
        nameHi: 'खोर्धा (भुवनेश्वर)',
        nameRegional: 'ଖୋର୍ଦ୍ଧା',
        centerLat: 20.2961,
        centerLng: 85.8245,
        talukas: [
          { name: 'Jatni', nameHi: 'जटनी', villages: ['Khurda Road', 'Kantabad', 'Madanpur', 'Chatabar', 'Kudiary'] },
          { name: 'Balianta', nameHi: 'बलियन्ता', villages: ['Hanspal', 'Pahal', 'Satyabhamapur', 'Pratapsasan', 'Bhingarpur'] }
        ]
      },
      {
        name: 'Cuttack',
        code: 'CTC',
        nameHi: 'कटक',
        nameRegional: 'କଟକ',
        centerLat: 20.4625,
        centerLng: 85.8830,
        talukas: [
          { name: 'Athagarh', nameHi: 'अठगढ़', villages: ['Radhakishorepur', 'Kuntara', 'Khuntuni', 'Ghantikhal', 'Oranda'] },
          { name: 'Banki', nameHi: 'बांकी', villages: ['Subarnapur', 'Bilipada', 'Kalapathar', 'Charchika', 'Baidyeswar'] }
        ]
      }
    ]
  },
  {
    name: 'Delhi (NCT)',
    code: 'DL',
    nameHi: 'दिल्ली (रा.रा.क्षे.)',
    nameRegional: 'दिल्ली',
    regionalLanguage: 'hi',
    recordTerm: 'Delhi Bhulekh RoR Khasra (खसरा-खतौनी)',
    centerLat: 28.6139,
    centerLng: 77.2090,
    defaultZoom: 10,
    districts: [
      {
        name: 'South Delhi & Mehrauli',
        code: 'SDL',
        nameHi: 'दक्षिण दिल्ली',
        centerLat: 28.5244,
        centerLng: 77.1855,
        talukas: [
          { name: 'Mehrauli', nameHi: 'मेहरौली', villages: ['Chhatarpur', 'Sultanpur', 'Gadaipur', 'Fatehpur Beri', 'Jonapur', 'Aya Nagar'] },
          { name: 'Hauz Khas', nameHi: 'हौज़ खास', villages: ['Begumpur', 'Shahpur Jat', 'Kalu Sarai', 'Adchini'] }
        ]
      },
      {
        name: 'North West & Alipur',
        code: 'NWDL',
        nameHi: 'उत्तर पश्चिम दिल्ली',
        centerLat: 28.7997,
        centerLng: 77.1328,
        talukas: [
          { name: 'Alipur', nameHi: 'अलीपुर', villages: ['Bakhtawarpur', 'Singhu', 'Khammpur', 'Hiranki', 'Holambi Kalan', 'Narela'] },
          { name: 'Kanjhawala', nameHi: 'कंझावला', villages: ['Bawana', 'Qutabgarh', 'Ladpur', 'Chandpur', 'Bazidpur'] }
        ]
      }
    ]
  },
  {
    name: 'Assam',
    code: 'AS',
    nameHi: 'असम',
    nameRegional: 'অসম',
    regionalLanguage: 'bn',
    recordTerm: 'Dharitree Jamabandi (জমাবন্দী / পট্টা)',
    centerLat: 26.2006,
    centerLng: 92.9376,
    defaultZoom: 7,
    districts: [
      {
        name: 'Kamrup Metro (Guwahati)',
        code: 'GHY',
        nameHi: 'कामरूप मेट्रो',
        centerLat: 26.1445,
        centerLng: 91.7362,
        talukas: [
          { name: 'Dispur', nameHi: 'दिसपुर', villages: ['Beltola', 'Hatigaon', 'Khanapara', 'Panjabari', 'Birkuchi'] },
          { name: 'Sonapur', nameHi: 'सोनापुर', villages: ['Khetri', 'Digaru', 'Tetelia', 'Dimoria', 'Nartap'] }
        ]
      }
    ]
  },
  {
    name: 'Uttarakhand',
    code: 'UK',
    nameHi: 'उत्तराखंड',
    nameRegional: 'उत्तराखंड',
    regionalLanguage: 'hi',
    recordTerm: 'Devbhoomi Bhulekh RoR (खतौनी / नकल)',
    centerLat: 30.0668,
    centerLng: 79.0193,
    defaultZoom: 7,
    districts: [
      {
        name: 'Dehradun',
        code: 'DDN',
        nameHi: 'देहरादून',
        centerLat: 30.3165,
        centerLng: 78.0322,
        talukas: [
          { name: 'Rishikesh', nameHi: 'ऋषिकेश', villages: ['Raiwala', 'Shyampur', 'Virbhadra', 'Chiddarwala', 'Barkot'] },
          { name: 'Vikasnagar', nameHi: 'विकासनगर', villages: ['Dakpathar', 'Herbertpur', 'Sahaspur', 'Selaqui', 'Dharmawala'] }
        ]
      },
      {
        name: 'Haridwar',
        code: 'HWR',
        nameHi: 'हरिद्वार',
        centerLat: 29.9457,
        centerLng: 78.1642,
        talukas: [
          { name: 'Roorkee', nameHi: 'रुड़की', villages: ['Bhagwanpur', 'Manglaur', 'Jhabrera', 'Piran Kaliyar', 'Dhandera'] },
          { name: 'Laksar', nameHi: 'लक्सर', villages: ['Sultanpur', 'Raisi', 'Bhopatpur', 'Gordhanpur'] }
        ]
      }
    ]
  }
];

// Helper to get all state names
export function getAllIndianStates(): string[] {
  return INDIA_STATES_DATA.map(s => s.name);
}

// Helper to get districts for a state
export function getDistrictsForState(stateName: string): DistrictInfo[] {
  const st = INDIA_STATES_DATA.find(s => s.name.toLowerCase() === stateName.toLowerCase());
  return st ? st.districts : [];
}

// Helper to get all districts across all states
export function getAllDistricts(): { state: string; district: string }[] {
  const list: { state: string; district: string }[] = [];
  for (const s of INDIA_STATES_DATA) {
    for (const d of s.districts) {
      list.push({ state: s.name, district: d.name });
    }
  }
  return list;
}

// Helper to get villages for a district
export function getVillagesForDistrict(districtName: string, stateName?: string): string[] {
  for (const s of INDIA_STATES_DATA) {
    if (stateName && stateName !== 'All' && s.name.toLowerCase() !== stateName.toLowerCase()) continue;
    const d = s.districts.find(item => item.name.toLowerCase() === districtName.toLowerCase());
    if (d) {
      const villages: string[] = [];
      for (const t of d.talukas) {
        villages.push(...t.villages);
      }
      return villages;
    }
  }
  return [];
}

// Helper to find location centroid for map centering
export function getLocationCentroid(stateName?: string, districtName?: string, villageName?: string): { lat: number; lng: number; zoom: number } {
  // Default to India center
  const defaultCenter = { lat: 20.5937, lng: 78.9629, zoom: 5 };

  if (!stateName || stateName === 'All') {
    // If district is provided directly
    if (districtName && districtName !== 'All') {
      for (const s of INDIA_STATES_DATA) {
        const d = s.districts.find(item => item.name.toLowerCase() === districtName.toLowerCase());
        if (d) return { lat: d.centerLat, lng: d.centerLng, zoom: 11 };
      }
    }
    return defaultCenter;
  }

  const s = INDIA_STATES_DATA.find(item => item.name.toLowerCase() === stateName.toLowerCase());
  if (!s) return defaultCenter;

  if (!districtName || districtName === 'All') {
    return { lat: s.centerLat, lng: s.centerLng, zoom: s.defaultZoom };
  }

  const d = s.districts.find(item => item.name.toLowerCase() === districtName.toLowerCase());
  if (!d) return { lat: s.centerLat, lng: s.centerLng, zoom: s.defaultZoom };

  // Found district
  return { lat: d.centerLat, lng: d.centerLng, zoom: 12 };
}
