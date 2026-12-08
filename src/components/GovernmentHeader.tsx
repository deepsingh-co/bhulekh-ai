import React, { useState } from 'react';
import { User } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelectorModal } from './LanguageSelectorModal';
import {
  Building2,
  LogOut,
  ChevronDown,
  CheckCircle2,
  Globe2,
  Volume2,
  VolumeX,
  Menu,
  X,
} from 'lucide-react';

interface GovernmentHeaderProps {
  currentUser: User;
  onLogout: () => void;
  isProcessingQueueCount?: number;
  selectedLanguage?: any;
  onLanguageChange?: (lang: any) => void;
  onToggleMobileMenu?: () => void;
  isMobileMenuOpen?: boolean;
}

export const GovernmentHeader: React.FC<GovernmentHeaderProps> = ({
  currentUser,
  onLogout,
  onToggleMobileMenu,
  isMobileMenuOpen,
}) => {
  const { currentLanguage, languageOption, setLanguage, supportedLanguages, isSpeechActive, speakText, stopSpeech, t } = useLanguage();
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);

  const initials = currentUser.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  const identityMeta = [currentUser.designation, currentUser.district].filter(Boolean).join(' · ');

  const handleToggleVoice = () => {
    if (isSpeechActive) {
      stopSpeech();
    } else {
      const greeting = `${t('platform_name')}. ${t('platform_sub')}. ${t('current_role')} ${
        currentUser.role === 'GOVERNMENT_OFFICER' ? t('role_gov_officer') :
        currentUser.role === 'VERIFICATION_OFFICER' ? t('role_ver_officer') :
        currentUser.role === 'DISTRICT_ADMIN' ? t('role_dist_admin') : t('role_citizen')
      }.`;
      speakText(greeting);
    }
  };

  const closeDropdowns = () => {
    setShowLangDropdown(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      {/* Official Government of India Tricolor Top Strip */}
      <div className="flex h-1 w-full shrink-0" aria-hidden="true">
        <div className="h-full w-1/3 bg-[#FF9933]" />
        <div className="h-full w-1/3 bg-white" />
        <div className="h-full w-1/3 bg-[#138808]" />
      </div>

      {/* Top Banner with Ministry information */}
      <div className="bg-slate-950 px-3 py-1.5 text-[10px] tracking-wide text-slate-200 sm:px-6 sm:text-[11px]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="min-w-0 truncate font-semibold text-amber-400" title={t('gov_india')}>
              {t('gov_india')}
            </span>
            <span className="hidden text-slate-500 sm:inline">|</span>
            <span className="hidden truncate text-slate-300 sm:inline">{t('department')}</span>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="hidden sm:inline">{t('nicnet_connected')}</span>
              <span className="sm:hidden">NICNET</span>
            </span>
            <span className="text-slate-600">|</span>
            <span className="font-medium text-amber-300">{t('sih_edition')}</span>
          </div>
        </div>
      </div>

      {/* Backdrop for closing open dropdowns */}
      {showLangDropdown && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/10 backdrop-blur-[0.5px]"
          onClick={closeDropdowns}
          aria-hidden="true"
        />
      )}

      {/* Main Header Bar */}
      <div className="relative z-50 flex flex-wrap items-center gap-x-2 gap-y-2 px-3 py-2.5 sm:px-6 md:flex-nowrap">
        {/* Left: Mobile Drawer Hamburger + National Emblem & Title Branding */}
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          {onToggleMobileMenu && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 lg:hidden"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              title="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5 text-emerald-800" />
              ) : (
                <Menu className="h-5 w-5 text-slate-800" />
              )}
            </button>
          )}

          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#166534] to-[#0b3d22] text-white shadow-md shadow-emerald-900/15 ring-1 ring-white/20 sm:h-10 sm:w-10">
            <Building2 className="h-4 w-4 text-amber-300 sm:h-5 sm:w-5" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-amber-400" aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-base font-extrabold tracking-tight text-slate-950 sm:text-lg md:text-xl">
                {t('platform_name')}
              </h1>
              <span className="hidden shrink-0 items-center rounded-full border border-emerald-200 bg-emerald-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-800 min-[520px]:inline-flex">
                Govt of India
              </span>
            </div>
            <p className="mt-0.5 truncate text-[10px] leading-tight text-slate-500 sm:text-[11px]">
              {t('platform_sub')}
            </p>
          </div>
        </div>

        {/* Right: Session, Language & Role Controls */}
        <div className="order-last flex w-full items-center gap-2 border-t border-slate-100 pt-2 md:order-none md:ml-auto md:w-auto md:border-0 md:pt-0">
          {/* Multilingual Selector Dropdown */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 text-xs font-semibold text-emerald-900 shadow-sm transition hover:border-emerald-400 hover:bg-emerald-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              aria-haspopup="menu"
              aria-expanded={showLangDropdown}
              aria-label={`${t('select_language')}: ${languageOption.name} (${languageOption.code.toUpperCase()})`}
              title={t('select_language')}
            >
              <Globe2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
              <span className="text-sm leading-none">{languageOption.flag}</span>
              <span className="hidden font-bold text-slate-900 sm:inline">{languageOption.nativeName}</span>
              <span className="font-bold text-slate-900 sm:hidden">{languageOption.code.toUpperCase()}</span>
              <ChevronDown className={`h-3 w-3 shrink-0 text-emerald-700 transition-transform ${showLangDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showLangDropdown && (
              <div className="absolute left-0 z-50 mt-2 w-64 max-w-[calc(100vw-24px)] divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white py-1 shadow-xl md:left-auto md:right-0">
                <div className="flex items-center justify-between bg-emerald-50/60 px-3 py-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                    {t('select_language')}
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">11 Languages</span>
                </div>
                <div className="max-h-72 overflow-y-auto py-1">
                  {supportedLanguages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                        setShowLangDropdown(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs transition hover:bg-emerald-50 ${
                        currentLanguage === lang.code ? 'bg-emerald-50 font-bold text-emerald-900' : 'text-slate-700'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-sm">{lang.flag}</span>
                        <span>
                          <span className="font-bold">{lang.nativeName}</span>
                          <span className="ml-1.5 text-[11px] text-slate-400">({lang.name})</span>
                        </span>
                      </span>
                      {currentLanguage === lang.code && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="bg-slate-50 p-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowLangDropdown(false);
                      setIsLangModalOpen(true);
                    }}
                    className="w-full cursor-pointer rounded-lg py-1.5 text-center text-[11px] font-bold text-emerald-700 transition hover:bg-white hover:text-emerald-800"
                  >
                    View Pan-India Regional Guide & Audio
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick Audio Voice Guide */}
          <button
            type="button"
            onClick={handleToggleVoice}
            className={`hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 md:flex ${
              isSpeechActive
                ? 'border-amber-300 bg-amber-100 text-amber-800'
                : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
            aria-label={isSpeechActive ? t('stop_audio') : t('voice_reader')}
            title={isSpeechActive ? t('stop_audio') : t('voice_reader')}
          >
            {isSpeechActive ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          {/* Active Officer Identity */}
          <div className="hidden items-center gap-2.5 border-l border-slate-200 pl-3 lg:flex">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-[11px] font-bold text-emerald-800">
              {initials || 'GS'}
            </span>
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-slate-900">{currentUser.name}</div>
              {identityMeta && (
                <div className="hidden max-w-[190px] truncate text-[10.5px] text-slate-500 xl:block">
                  {identityMeta}
                </div>
              )}
            </div>
          </div>

          {/* Logout button */}
          <button
            type="button"
            onClick={onLogout}
            className="ml-auto flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 md:ml-0"
            aria-label={t('logout')}
            title={t('logout')}
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Language Selector Modal */}
      <LanguageSelectorModal
        isOpen={isLangModalOpen}
        onClose={() => setIsLangModalOpen(false)}
      />
    </header>
  );
};
