import React, { useState } from 'react';
import { User, UserRole } from '../types';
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
  ShieldCheck,
  Landmark,
  UserRound,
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

const ROLE_META: Record<
  UserRole,
  { labelKey: string; shortLabel: string; dot: string; icon: React.ComponentType<{ className?: string }> }
> = {
  GOVERNMENT_OFFICER: {
    labelKey: 'role_gov_officer',
    shortLabel: 'Gov Officer',
    dot: 'bg-emerald-500',
    icon: Building2,
  },
  VERIFICATION_OFFICER: {
    labelKey: 'role_ver_officer',
    shortLabel: 'Verification',
    dot: 'bg-amber-500',
    icon: ShieldCheck,
  },
  DISTRICT_ADMIN: {
    labelKey: 'role_dist_admin',
    shortLabel: 'Dist. Admin',
    dot: 'bg-teal-500',
    icon: Landmark,
  },
  CITIZEN: {
    labelKey: 'role_citizen',
    shortLabel: 'Citizen',
    dot: 'bg-slate-400',
    icon: UserRound,
  },
};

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
  const roleMeta = ROLE_META[currentUser.role];
  const RoleIcon = roleMeta.icon;
  const roleLabel = t(roleMeta.labelKey);

  const handleToggleVoice = () => {
    if (isSpeechActive) {
      stopSpeech();
    } else {
      const greeting = `${t('platform_name')}. ${t('platform_sub')}. ${t('current_role')} ${roleLabel}.`;
      speakText(greeting);
    }
  };

  const closeDropdowns = () => {
    setShowLangDropdown(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 shadow-[0_1px_0_rgba(18,59,42,0.04)] backdrop-blur-md">
      {/* Official Government of India Tricolor Top Strip */}
      <div className="flex h-1 w-full shrink-0" aria-hidden="true">
        <div className="h-full w-1/3 bg-[#FF9933]" />
        <div className="h-full w-1/3 bg-[#f8f5ec]" />
        <div className="h-full w-1/3 bg-[#138808]" />
      </div>

      {/* Top Banner with Ministry information */}
      <div className="bg-forest-deep px-3 py-1.5 text-[10px] tracking-wide text-emerald-50/70 sm:px-5 sm:text-[11px]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="min-w-0 truncate font-bold text-amber-300" title={t('gov_india')}>
              {t('gov_india')}
            </span>
            <span className="hidden text-white/20 sm:inline">|</span>
            <span className="hidden truncate text-emerald-50/60 sm:inline">{t('department')}</span>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="hidden sm:inline">{t('nicnet_connected')}</span>
              <span className="sm:hidden">NICNET</span>
            </span>
            <span className="text-white/20">|</span>
            <span className="font-semibold text-amber-300">{t('sih_edition')}</span>
          </div>
        </div>
      </div>

      {/* Backdrop for closing open dropdowns */}
      {showLangDropdown && (
        <div
          className="fixed inset-0 z-40 bg-forest-deep/20 backdrop-blur-[1px]"
          onClick={closeDropdowns}
          aria-hidden="true"
        />
      )}

      {/* Main Header Bar */}
      <div className="relative z-50 flex flex-wrap items-center gap-x-2 gap-y-2 px-3 py-2.5 sm:px-5 md:flex-nowrap">
        {/* Left: Mobile Drawer Hamburger + National Emblem & Title Branding */}
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          {onToggleMobileMenu && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line bg-paper text-slate-700 shadow-sm transition hover:bg-canvas hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 lg:hidden"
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

          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1c5c3f] to-[#0a2a1d] text-white shadow-md shadow-emerald-950/25 ring-1 ring-white/20 sm:h-11 sm:w-11">
            <Building2 className="h-4.5 w-4.5 text-amber-300 sm:h-5 sm:w-5" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-amber-400" aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="truncate font-display text-[15px] font-extrabold tracking-tight text-slate-950 sm:text-lg md:text-xl">
                {t('platform_name')}
              </h1>
              <span className="hidden shrink-0 items-center rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-800 min-[520px]:inline-flex">
                Govt of India
              </span>
            </div>
            <p className="mt-0.5 truncate text-[10px] leading-tight text-slate-500 sm:text-[11px]">
              {t('platform_sub')}
            </p>
          </div>
        </div>

        {/* Right: Session, Language & Role Controls */}
        <div className="order-last flex w-full items-center gap-2 border-t border-line/80 pt-2 md:order-none md:ml-auto md:w-auto md:border-0 md:pt-0">
          {/* Signed-in role indicator */}
          <div
            className="hidden h-9 min-w-0 items-center gap-2 rounded-xl border border-line bg-canvas px-2.5 text-xs text-slate-700 md:flex"
            aria-label={`${t('current_role')} ${roleLabel}`}
            title={`${t('current_role')} ${roleLabel}`}
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${roleMeta.dot}`} aria-hidden="true" />
            <RoleIcon className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
            <span className="truncate font-semibold text-slate-900">
              <span className="lg:hidden">{roleMeta.shortLabel}</span>
              <span className="hidden lg:inline">{roleLabel}</span>
            </span>
          </div>

          {/* Multilingual Selector Dropdown */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/80 px-2.5 text-xs font-semibold text-emerald-900 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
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
              <div className="absolute left-0 z-50 mt-2 w-64 max-w-[calc(100vw-24px)] divide-y divide-line rounded-2xl border border-line bg-paper py-1 shadow-2xl md:left-auto md:right-0">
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
                <div className="bg-canvas p-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowLangDropdown(false);
                      setIsLangModalOpen(true);
                    }}
                    className="w-full cursor-pointer rounded-lg py-1.5 text-center text-[11px] font-bold text-emerald-700 transition hover:bg-paper hover:text-emerald-800"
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
            className={`hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 md:flex ${
              isSpeechActive
                ? 'border-amber-300 bg-amber-100 text-amber-800'
                : 'border-line bg-paper text-slate-500 hover:bg-canvas hover:text-slate-800'
            }`}
            aria-label={isSpeechActive ? t('stop_audio') : t('voice_reader')}
            title={isSpeechActive ? t('stop_audio') : t('voice_reader')}
          >
            {isSpeechActive ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          {/* Active Officer Identity */}
          <div className="hidden items-center gap-2.5 border-l border-line pl-3 lg:flex">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 text-[11px] font-bold text-emerald-900 ring-1 ring-emerald-200">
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
            className="ml-auto flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line bg-paper text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 md:ml-0"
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
