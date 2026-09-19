import React, { useState, useEffect } from 'react';
import {
  Boxes,
  CheckCircle2,
  AlertCircle,
  Key,
  Globe2,
  ShieldCheck,
  Satellite,
  MessageSquare,
  CreditCard,
  FileCode2,
  RefreshCw,
  Copy,
  Check,
  ExternalLink,
  Lock,
  Cpu,
  Server
} from 'lucide-react';
import { getSystemIntegrations } from '../services/api';

interface ModuleStatus {
  id: string;
  name: string;
  category: string;
  provider: string;
  status: 'CONNECTED' | 'STANDALONE_FALLBACK' | 'KEY_REQUIRED';
  requiredEnvVars: string[];
  description: string;
  docsUrl: string;
}

export const IntegrationsView: React.FC = () => {
  const [modules, setModules] = useState<ModuleStatus[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedKey, setCopiedKey] = useState(false);
  const [stats, setStats] = useState({ total: 0, connected: 0, fallback: 0, required: 0 });

  const fetchIntegrations = async () => {
    setIsLoading(true);
    try {
      const res = await getSystemIntegrations();
      if (res.success && res.data) {
        setModules(res.data.modules || []);
        setStats({
          total: res.data.totalModules || 0,
          connected: res.data.connected || 0,
          fallback: res.data.fallbackReady || 0,
          required: res.data.keyRequired || 0
        });
      }
    } catch (err) {
      console.error('Failed to load system integrations status:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIntegrations();
  }, []);

  const envTemplate = `# =================================================================
# BHULEKH AI - PAN-INDIA LAND RECORDS MODERNIZATION PLATFORM (.env)
# =================================================================

# 1. AI Vision & Vernacular OCR (Multimodal Extraction & Transliteration)
GEMINI_API_KEY=""

# 2. Host Application URL
APP_URL="http://localhost:3000"
NODE_ENV="development"
PORT=3000

# 3. Cryptographic Security & Officer Token Signing
JWT_SECRET="bhulekh_gov_jwt_secret_key_2026_district_collectorate"
JWT_REFRESH_SECRET="bhulekh_gov_refresh_secret_2026_super_secure"

# 4. DigiLocker & Aadhaar e-KYC Identity Gateway
DIGILOCKER_CLIENT_ID=""
DIGILOCKER_CLIENT_SECRET=""

# 5. ISRO Bhuvan / National Cadastral Geospatial Service (NCMS)
BHUVAN_GIS_API_KEY=""

# 6. Mobile Service Delivery Gateway (MSDG) / NIC SMS Alerts
SMS_GATEWAY_API_KEY=""
SMS_SENDER_ID="BHULEK"

# 7. Government Receipt Accounting System (GRAS / Bharatkosh / Razorpay)
PAYMENT_GATEWAY_KEY_ID=""
PAYMENT_GATEWAY_KEY_SECRET=""

# 8. National Generic Document Registration System (NGDRS) API
NGDRS_API_KEY=""
NGDRS_API_ENDPOINT="https://ngdrs.gov.in/api/v1"

# 9. e-Courts National Judicial Data Grid (NJDG) Caveat Sync
ECOURTS_API_KEY=""`;

  const copyEnvToClipboard = () => {
    navigator.clipboard.writeText(envTemplate);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI & Intelligence':
        return <Cpu className="w-4 h-4 text-purple-600" />;
      case 'Identity & Citizen Vault':
        return <ShieldCheck className="w-4 h-4 text-emerald-600" />;
      case 'Geospatial & Satellite':
        return <Satellite className="w-4 h-4 text-blue-600" />;
      case 'Telecom & Alerts':
        return <MessageSquare className="w-4 h-4 text-amber-600" />;
      case 'Payments & Treasury':
        return <CreditCard className="w-4 h-4 text-emerald-700" />;
      default:
        return <Globe2 className="w-4 h-4 text-indigo-600" />;
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <Boxes className="w-4 h-4" />
              Pan-India Real Module Ecosystem & API Gateways
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
            Production Integration Modules & Environment Configuration
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 max-w-2xl">
            Full-stack integration directory for National e-Governance services, ISRO satellite GIS, DigiLocker, Treasury payment gateways, and Gemini AI.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full md:w-auto">
          <button
            onClick={fetchIntegrations}
            disabled={isLoading}
            className="flex-1 sm:flex-initial px-3 py-1.5 border border-slate-300 hover:bg-slate-50 rounded-lg text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-blue-600' : ''}`} />
            Refresh Status
          </button>

          <button
            onClick={copyEnvToClipboard}
            className="flex-1 sm:flex-initial px-3 py-1.5 bg-[#166534] hover:bg-[#14532d] text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer"
          >
            {copiedKey ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedKey ? 'Copied .env' : 'Copy .env Config'}
          </button>
        </div>
      </div>

      {/* Summary KPI Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[11px] font-bold uppercase text-slate-400">Total Integrated Modules</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{stats.total || 8}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">All DILRMP pillars covered</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-emerald-200 bg-emerald-50/20 shadow-2xs">
          <div className="text-[11px] font-bold uppercase text-emerald-700 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Connected & Live
          </div>
          <div className="text-2xl font-black text-emerald-800 mt-1">{stats.connected}</div>
          <div className="text-[11px] text-emerald-600 mt-0.5">Active cryptographic & AI services</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-blue-200 bg-blue-50/20 shadow-2xs">
          <div className="text-[11px] font-bold uppercase text-blue-700 flex items-center gap-1">
            <Server className="w-3.5 h-3.5 text-blue-600" />
            Standalone Fallback Mode
          </div>
          <div className="text-2xl font-black text-blue-800 mt-1">{stats.fallback}</div>
          <div className="text-[11px] text-blue-600 mt-0.5">Seamless offline mock simulations</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-amber-200 bg-amber-50/20 shadow-2xs">
          <div className="text-[11px] font-bold uppercase text-amber-700 flex items-center gap-1">
            <Key className="w-3.5 h-3.5 text-amber-600" />
            API Key Optional / Pending
          </div>
          <div className="text-2xl font-black text-amber-800 mt-1">{stats.required}</div>
          <div className="text-[11px] text-amber-600 mt-0.5">Add to .env or Secrets to switch live</div>
        </div>
      </div>

      {/* Grid of Real Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map((m) => (
          <div
            key={m.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between hover:border-slate-300 transition"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                    {getCategoryIcon(m.category)}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {m.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 leading-tight">
                      {m.name}
                    </h3>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                    m.status === 'CONNECTED'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : m.status === 'STANDALONE_FALLBACK'
                      ? 'bg-blue-100 text-blue-800 border border-blue-200'
                      : 'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}
                >
                  {m.status === 'CONNECTED'
                    ? 'LIVE CONNECTED'
                    : m.status === 'STANDALONE_FALLBACK'
                    ? 'FALLBACK READY'
                    : 'CONFIG REQUIRED'}
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                {m.description}
              </p>

              <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
                <div className="text-[11px] text-slate-500 font-medium">
                  <span className="text-slate-400">Provider:</span> {m.provider}
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] text-slate-400 font-medium">Required .env Keys:</span>
                  {m.requiredEnvVars.map((v) => (
                    <code
                      key={v}
                      className="px-1.5 py-0.5 bg-slate-100 text-slate-800 rounded font-mono text-[10px] border border-slate-200 font-bold"
                    >
                      {v}
                    </code>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <a
                href={m.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 text-[11px]"
              >
                Documentation Portal <ExternalLink className="w-3 h-3" />
              </a>

              <span className="text-[11px] text-slate-400">
                {m.status === 'CONNECTED' ? 'Active in Runtime' : 'Sandbox Emulator Active'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Implementation Guidance & Architecture Checklist */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <FileCode2 className="w-5 h-5 text-slate-700" />
            <h3 className="text-base font-bold text-slate-900">
              Module Activation Architecture & Production Checklist
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-medium">
            Files: <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">.env</code> & <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">.env.example</code>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs text-slate-700">
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              1. How These Modules Work in This System
            </h4>
            <ul className="space-y-2 pl-4 list-disc text-slate-600 leading-relaxed">
              <li>
                <strong>Graceful Dual-Mode Operation:</strong> Every single module is engineered with a high-fidelity standalone fallback. The portal operates 100% smoothly immediately, and automatically connects to live government endpoints when corresponding API keys are detected.
              </li>
              <li>
                <strong>Gemini AI OCR & Multilingual NLP:</strong> Powered by the official Google Cloud GenAI SDK (<code className="font-mono text-slate-800">@google/genai</code>), processing scanned 7/12 land records, transliterating vernacular farmer names, and extracting cadastral polygon coordinates.
              </li>
              <li>
                <strong>Cryptographic PKI Seals:</strong> Digital signatures, SHA-256 HMAC proofs, and tamper-evident QR codes are verified locally using <code className="font-mono text-slate-800">jsonwebtoken</code> and cryptographic hash digests.
              </li>
              <li>
                <strong>Cadastral GIS:</strong> Integrates high-resolution Esri World Imagery and OpenStreetMap basemaps alongside Survey of India coordinate standards.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">
              <Lock className="w-4 h-4 text-blue-600" />
              2. Production Deployment Steps
            </h4>
            <ol className="space-y-2 pl-4 list-decimal text-slate-600 leading-relaxed">
              <li>
                <strong>AI Studio Secrets Panel:</strong> Configure your <code className="font-mono text-slate-800">GEMINI_API_KEY</code> via Settings &gt; Secrets in Google AI Studio to unlock live live generative extraction.
              </li>
              <li>
                <strong>Local / Container Environment:</strong> Edit your root <code className="font-mono text-slate-800">.env</code> file with credentials from NIC, NeGD (DigiLocker), and state treasury gateways.
              </li>
              <li>
                <strong>Zero Downtime Restart:</strong> The Express dev server automatically reads <code className="font-mono text-slate-800">dotenv</code> on startup and refreshes gateway connections immediately.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
