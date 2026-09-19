/**
 * Bhulekh AI - External Integration Services & Module Manifest
 * Coordinates real-world integrations with Indian e-Governance ecosystems:
 * - Gemini 2.5 / Flash AI (OCR & NLP)
 * - DigiLocker & Aadhaar e-KYC
 * - ISRO Bhuvan / National Cadastral Geospatial Service (NCMS)
 * - NIC / CDAC Mobile Service Delivery Gateway (SMS/WhatsApp)
 * - State Treasury / Bharatkosh / GRAS Payment Gateway
 * - NGDRS (Sub-Registrar Registration System)
 * - e-Courts NJDG (Litigation & Caveat verification)
 */

export interface IntegrationModuleStatus {
  id: string;
  name: string;
  category: 'AI & Intelligence' | 'Identity & Citizen Vault' | 'Geospatial & Satellite' | 'Telecom & Alerts' | 'Payments & Treasury' | 'Judiciary & Registry';
  provider: string;
  status: 'CONNECTED' | 'STANDALONE_FALLBACK' | 'KEY_REQUIRED';
  requiredEnvVars: string[];
  description: string;
  liveEndpoints?: string;
  docsUrl: string;
}

export function getIntegrationModulesStatus(): IntegrationModuleStatus[] {
  const hasGemini = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 5);
  const hasDigiLocker = Boolean(process.env.DIGILOCKER_CLIENT_ID && process.env.DIGILOCKER_CLIENT_SECRET);
  const hasBhuvan = Boolean(process.env.BHUVAN_GIS_API_KEY && process.env.BHUVAN_GIS_API_KEY.trim().length > 0);
  const hasSms = Boolean(process.env.SMS_GATEWAY_API_KEY && process.env.SMS_GATEWAY_API_KEY.trim().length > 0);
  const hasPayment = Boolean(process.env.PAYMENT_GATEWAY_KEY_ID && process.env.PAYMENT_GATEWAY_KEY_SECRET);
  const hasNgdrs = Boolean(process.env.NGDRS_API_KEY && process.env.NGDRS_API_KEY.trim().length > 0);
  const hasEcourts = Boolean(process.env.ECOURTS_API_KEY && process.env.ECOURTS_API_KEY.trim().length > 0);

  return [
    {
      id: 'gemini-multimodal-ocr',
      name: 'Gemini 2.5 Multimodal Land Record OCR & AI NLP',
      category: 'AI & Intelligence',
      provider: 'Google DeepMind / Google Cloud GenAI SDK (@google/genai)',
      status: hasGemini ? 'CONNECTED' : 'KEY_REQUIRED',
      requiredEnvVars: ['GEMINI_API_KEY'],
      description: 'Performs document vision OCR on historical physical 7/12 records, Devanagari/vernacular name transliteration, and semantic cadastral parcel queries.',
      docsUrl: 'https://ai.google.dev/'
    },
    {
      id: 'digilocker-aadhaar-vault',
      name: 'DigiLocker & Aadhaar e-KYC Identity Gateway',
      category: 'Identity & Citizen Vault',
      provider: 'National e-Governance Division (NeGD) / MeitY',
      status: hasDigiLocker ? 'CONNECTED' : 'STANDALONE_FALLBACK',
      requiredEnvVars: ['DIGILOCKER_CLIENT_ID', 'DIGILOCKER_CLIENT_SECRET'],
      description: 'Validates citizen Aadhaar credentials and pushes digitally signed, QR-verifiable 7/12 and RoR extracts directly to citizen DigiLocker document vaults.',
      docsUrl: 'https://partners.digitallocker.gov.in/'
    },
    {
      id: 'isro-bhuvan-cadastral',
      name: 'ISRO Bhuvan & National Cadastral Geospatial Service (NCMS)',
      category: 'Geospatial & Satellite',
      provider: 'National Remote Sensing Centre (NRSC) / ISRO & Survey of India (SOI)',
      status: hasBhuvan ? 'CONNECTED' : 'STANDALONE_FALLBACK',
      requiredEnvVars: ['BHUVAN_GIS_API_KEY'],
      description: 'High-resolution geospatial tile feeds, Survey of India CORS ground baselines, and drone orthomosaic imagery layers under the SVAMITVA scheme.',
      docsUrl: 'https://bhuvan.nrsc.gov.in/'
    },
    {
      id: 'msdg-citizen-sms-alerts',
      name: 'Mobile Service Delivery Gateway (MSDG) / NIC SMS Alerts',
      category: 'Telecom & Alerts',
      provider: 'CDAC / National Informatics Centre (NIC)',
      status: hasSms ? 'CONNECTED' : 'STANDALONE_FALLBACK',
      requiredEnvVars: ['SMS_GATEWAY_API_KEY', 'SMS_SENDER_ID'],
      description: 'Sends automated statutory notifications (Section 149/150 Notice, 15-day objection countdown, Revenue Court summons) to registered citizen mobiles.',
      docsUrl: 'https://mgov.gov.in/'
    },
    {
      id: 'state-gras-payment-gateway',
      name: 'Government Receipt Accounting System (GRAS / Bharatkosh)',
      category: 'Payments & Treasury',
      provider: 'State Finance Department / Bharatkosh / Razorpay Gateway',
      status: hasPayment ? 'CONNECTED' : 'STANDALONE_FALLBACK',
      requiredEnvVars: ['PAYMENT_GATEWAY_KEY_ID', 'PAYMENT_GATEWAY_KEY_SECRET'],
      description: 'Collects statutory revenue fees (nominal ₹15 - ₹25 per RoR extract or ₹100 search report) with instant e-challan generation and reconciliation.',
      docsUrl: 'https://bharatkosh.gov.in/'
    },
    {
      id: 'ngdrs-sro-interop',
      name: 'National Generic Document Registration System (NGDRS)',
      category: 'Judiciary & Registry',
      provider: 'Department of Land Resources (DoLR) / NIC',
      status: hasNgdrs ? 'CONNECTED' : 'STANDALONE_FALLBACK',
      requiredEnvVars: ['NGDRS_API_KEY', 'NGDRS_API_ENDPOINT'],
      description: 'Automatically triggers revenue mutation when a sale deed, gift deed, or partition deed is registered at the Sub-Registrar Office (SRO).',
      docsUrl: 'https://ngdrs.gov.in/'
    },
    {
      id: 'ecourts-njdg-litigation',
      name: 'e-Courts National Judicial Data Grid (NJDG) Caveat Sync',
      category: 'Judiciary & Registry',
      provider: 'e-Committee, Supreme Court of India / NIC',
      status: hasEcourts ? 'CONNECTED' : 'STANDALONE_FALLBACK',
      requiredEnvVars: ['ECOURTS_API_KEY'],
      description: 'Checks for pending civil court cases, temporary injunctions, and stay orders against any parcel survey number before granting mutation sanction.',
      docsUrl: 'https://njdg.ecourts.gov.in/'
    },
    {
      id: 'pki-cryptographic-dsc',
      name: 'PKI Digital Signature & SHA-256 Tamper Evident Engine',
      category: 'Identity & Citizen Vault',
      provider: 'Native Cryptographic Module (HMAC-SHA256 & JWT PKI)',
      status: 'CONNECTED',
      requiredEnvVars: ['JWT_SECRET', 'JWT_REFRESH_SECRET'],
      description: 'Generates tamper-evident cryptographic QR hashes, digital officer seals, and secure tokenized authentication credentials.',
      docsUrl: 'https://cca.gov.in/'
    }
  ];
}
