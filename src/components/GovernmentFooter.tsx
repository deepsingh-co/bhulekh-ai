import React from 'react';
import { NavigationTab, User } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  Building2,
  Phone,
  Mail,
  ExternalLink,
  ShieldCheck,
  Lock,
  Globe2,
  ChevronUp,
  FileCheck,
  MapPin,
  Search,
  Cpu,
  Layers,
  Award,
} from 'lucide-react';

interface GovernmentFooterProps {
  currentUser?: User;
  onNavigateTab?: (tab: NavigationTab) => void;
  onOpenQrVerify?: () => void;
  onOpenLanguageModal?: () => void;
}

export const GovernmentFooter: React.FC<GovernmentFooterProps> = ({
  currentUser,
  onNavigateTab,
  onOpenQrVerify,
  onOpenLanguageModal,
}) => {
  const { t, currentLanguage, languageOption } = useLanguage();
  const isCitizen = currentUser?.role === 'CITIZEN';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (tab: NavigationTab) => {
    if (onNavigateTab) {
      onNavigateTab(tab);
      scrollToTop();
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-auto shrink-0 select-none">
      {/* 1. Official Government of India Tricolor Ribbon */}
      <div className="h-1.5 w-full flex">
        <div className="h-full w-1/3 bg-[#FF9933]"></div>
        <div className="h-full w-1/3 bg-white"></div>
        <div className="h-full w-1/3 bg-[#138808]"></div>
      </div>

      {/* 2. Top Banner: Ministry & National Identity */}
      <div className="bg-slate-900/90 border-b border-slate-800/80 px-4 sm:px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-lg bg-[#166534] text-white flex items-center justify-center font-bold shadow-md shrink-0 border border-emerald-500/30">
              <Building2 className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="text-white font-bold text-base sm:text-lg tracking-tight flex items-center gap-2">
                <span>{t('platform_name')}</span>
                <span className="bg-emerald-950 text-emerald-300 text-[10px] uppercase tracking-wider font-mono font-bold px-2 py-0.5 rounded border border-emerald-700/50">
                  DILRMP Certified
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Department of Land Resources • Ministry of Rural Development, Government of India
              </p>
            </div>
          </div>

          {/* Contact & Support Hotline Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/80 border border-slate-700/70 rounded-lg text-xs">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <div>
                <span className="text-[10px] text-slate-400 block leading-tight">National Toll-Free Helpline</span>
                <span className="font-mono font-bold text-slate-100">1800-11-2026</span>
              </div>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/80 border border-slate-700/70 rounded-lg text-xs">
              <Mail className="w-3.5 h-3.5 text-blue-400" />
              <div>
                <span className="text-[10px] text-slate-400 block leading-tight">Revenue Grievance Email</span>
                <span className="font-mono text-slate-200">helpdesk-bhulekh@nic.in</span>
              </div>
            </div>

            {onOpenLanguageModal && (
              <button
                onClick={onOpenLanguageModal}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                title="Change Portal Language"
              >
                <Globe2 className="w-3.5 h-3.5 text-amber-400" />
                <span>{languageOption.name}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. Main Footer Links Grid (Responsive 4-Columns) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-8 ${isCitizen ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {/* Column 1: Citizen Cadastral Services */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-slate-800">
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span>Citizen Cadastral Services</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => handleNav('citizen_portal')}
                  className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <span className="text-emerald-500">›</span>
                  <span>Certified 7/12 & Khatauni Search</span>
                </button>
              </li>
              {!isCitizen && (
                <>
                  <li>
                    <button
                      onClick={() => handleNav('gis_map')}
                      className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                    >
                      <span className="text-emerald-500">›</span>
                      <span>Cadastral GIS Map & Parcel Inspector</span>
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleNav('semantic_search')}
                      className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                    >
                      <span className="text-emerald-500">›</span>
                      <span>Multilingual Natural Language Query</span>
                    </button>
                  </li>
                </>
              )}
              <li>
                <button
                  onClick={onOpenQrVerify || (() => handleNav('citizen_portal'))}
                  className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <span className="text-emerald-500">›</span>
                  <span>Cryptographic QR RoR Validator</span>
                </button>
              </li>
              <li>
                <a
                  href="https://pgportal.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition flex items-center gap-1 text-left"
                >
                  <span className="text-emerald-500">›</span>
                  <span>CPGRAMS Public Grievances</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Operations & AI Verification (officer workspaces only) */}
          {!isCitizen && (
            <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-slate-800">
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              <span>AI Verification Grid</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => handleNav('upload_record')}
                  className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <span className="text-blue-400">›</span>
                  <span>Deed Digitization & Ingestion</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('processing_status')}
                  className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <span className="text-blue-400">›</span>
                  <span>Real-Time OCR Telemetry Queue</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('verification_queue')}
                  className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <span className="text-blue-400">›</span>
                  <span>Revenue Officer Scrutiny Console</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('records_list')}
                  className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <span className="text-blue-400">›</span>
                  <span>Master Cadastral Archive (Repository)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('integrations')}
                  className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <span className="text-blue-400">›</span>
                  <span>Pan-India State Registry APIs</span>
                </button>
              </li>
            </ul>
            </div>
          )}

          {/* Column 3: National Portals & State Links */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-slate-800">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>National Portals</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a
                  href="https://www.india.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span>
                  <span>National Portal of India</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://digitalindia.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span>
                  <span>Digital India Programme</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://dolr.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span>
                  <span>Dept of Land Resources (DoLR)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://bhunaksha.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span>
                  <span>BhuNaksha Cadastral Geoportal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.nic.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span>
                  <span>National Informatics Centre (NIC)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Compliance, Security & Audit */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>Governance & Security</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {!isCitizen && (
                <>
                  <li>
                    <button
                      onClick={() => handleNav('audit_logs')}
                      className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                    >
                      <span className="text-purple-400">›</span>
                      <span>Immutable Audit Logs & Trail</span>
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => handleNav('analytics')}
                      className="hover:text-white transition flex items-center gap-1.5 text-left cursor-pointer"
                    >
                      <span className="text-purple-400">›</span>
                      <span>District Modernization Analytics</span>
                    </button>
                  </li>
                </>
              )}
              <li>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <span className="text-purple-400">›</span>
                  <span>GIGW 3.0 Web Accessibility</span>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <span className="text-purple-400">›</span>
                  <span>Data Protection & Privacy Act, 2023</span>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <Lock className="w-3 h-3" />
                  <span className="font-mono text-[11px]">256-Bit SHA Encrypted Network</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Security & Standard Badges */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-md">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>Smart India Hackathon 2026</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-md">
              <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>NIC Cyber Security Audited</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-md">
              <Lock className="w-3.5 h-3.5 text-blue-400" />
              <span>ISO 27001 Certified Standards</span>
            </span>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
            aria-label="Back to top of page"
          >
            <span>Back to Top</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 4. Bottom Legal & Copyright Bar */}
      <div className="bg-black/80 border-t border-slate-900 px-4 sm:px-6 lg:px-8 py-4 text-[11px] text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
          <div>
            <span>© 2026 Department of Land Resources, Ministry of Rural Development, Government of India.</span>
            <span className="hidden md:inline ml-2 text-slate-600">|</span>
            <span className="block md:inline md:ml-2 text-slate-400">
              Designed & Hosted by National Informatics Centre (NIC)
            </span>
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            Platform Version 2.8.4-SIH • Live Cloud Sync
          </div>
        </div>
      </div>
    </footer>
  );
};
