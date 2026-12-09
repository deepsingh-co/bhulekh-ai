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
    <footer className="mt-auto shrink-0 select-none border-t border-white/10 bg-forest-deep text-emerald-50/60">
      {/* 1. Official Government of India Tricolor Ribbon */}
      <div className="h-1.5 w-full flex">
        <div className="h-full w-1/3 bg-[#FF9933]"></div>
        <div className="h-full w-1/3 bg-white"></div>
        <div className="h-full w-1/3 bg-[#138808]"></div>
      </div>

      {/* 2. Top Banner: Ministry & National Identity */}
      <div className="border-b border-white/10 bg-white/[0.03] px-4 py-5 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#1c5c3f] to-[#0a2a1d] font-bold text-white shadow-md">
              <Building2 className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-white sm:text-lg">
                <span>{t('platform_name')}</span>
                <span className="rounded border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  DILRMP Certified
                </span>
              </div>
              <p className="mt-0.5 text-xs text-emerald-50/45">
                Department of Land Resources • Ministry of Rural Development, Government of India
              </p>
            </div>
          </div>

          {/* Contact & Support Hotline Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs">
              <Phone className="w-3.5 h-3.5 text-amber-300" />
              <div>
                <span className="block text-[10px] leading-tight text-emerald-50/40">National Toll-Free Helpline</span>
                <span className="font-mono font-bold text-white">1800-11-2026</span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs">
              <Mail className="w-3.5 h-3.5 text-amber-300" />
              <div>
                <span className="block text-[10px] leading-tight text-emerald-50/40">Revenue Grievance Email</span>
                <span className="font-mono text-emerald-50/80">helpdesk-bhulekh@nic.in</span>
              </div>
            </div>

            {onOpenLanguageModal && (
              <button
                onClick={onOpenLanguageModal}
                className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-emerald-50/80 transition hover:bg-white/10 hover:text-white"
                title="Change Portal Language"
              >
                <Globe2 className="w-3.5 h-3.5 text-amber-300" />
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
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-white/10">
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span>Citizen Cadastral Services</span>
            </h4>
            <ul className="space-y-2 text-xs text-emerald-50/55">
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
                  <ExternalLink className="w-3 h-3 text-emerald-50/30" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Operations & AI Verification (officer workspaces only) */}
          {!isCitizen && (
            <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-white/10">
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              <span>AI Verification Grid</span>
            </h4>
            <ul className="space-y-2 text-xs text-emerald-50/55">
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
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-white/10">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>National Portals</span>
            </h4>
            <ul className="space-y-2 text-xs text-emerald-50/55">
              <li>
                <a
                  href="https://www.india.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span>
                  <span>National Portal of India</span>
                  <ExternalLink className="w-3 h-3 text-emerald-50/30" />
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
                  <ExternalLink className="w-3 h-3 text-emerald-50/30" />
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
                  <ExternalLink className="w-3 h-3 text-emerald-50/30" />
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
                  <ExternalLink className="w-3 h-3 text-emerald-50/30" />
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
                  <ExternalLink className="w-3 h-3 text-emerald-50/30" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Compliance, Security & Audit */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3.5 flex items-center gap-2 pb-2 border-b border-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>Governance & Security</span>
            </h4>
            <ul className="space-y-2 text-xs text-emerald-50/55">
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
                <div className="flex items-center gap-1.5 text-emerald-50/55">
                  <span className="text-purple-400">›</span>
                  <span>GIGW 3.0 Web Accessibility</span>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-1.5 text-emerald-50/55">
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
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-emerald-50/50">
            <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Smart India Hackathon 2026</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1">
              <FileCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>NIC Cyber Security Audited</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1">
              <Lock className="w-3.5 h-3.5 text-amber-300" />
              <span>ISO 27001 Certified Standards</span>
            </span>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-emerald-50/80 shadow-sm transition hover:bg-white/10 hover:text-white"
            aria-label="Back to top of page"
          >
            <span>Back to Top</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 4. Bottom Legal & Copyright Bar */}
      <div className="border-t border-white/10 bg-black/30 px-4 py-4 text-[11px] text-emerald-50/40 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
          <div>
            <span>© 2026 Department of Land Resources, Ministry of Rural Development, Government of India.</span>
            <span className="hidden md:inline ml-2 text-white/20">|</span>
            <span className="block md:inline md:ml-2 text-emerald-50/40">
              Designed & Hosted by National Informatics Centre (NIC)
            </span>
          </div>
          <div className="font-mono text-[10px] text-emerald-50/35">
            Platform Version 2.8.4-SIH • Live Cloud Sync
          </div>
        </div>
      </div>
    </footer>
  );
};
