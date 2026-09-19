import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelectorModal } from './LanguageSelectorModal';
import {
  Building2,
  UserCircle,
  LogOut,
  ChevronDown,
  CheckCircle2,
  RefreshCw,
  Globe2,
  Volume2,
  VolumeX,
  Menu,
  X,
} from 'lucide-react';

interface GovernmentHeaderProps {
  currentUser: User;
  onSwitchRole?: (role: UserRole) => void;
  onRoleChange?: (role: UserRole) => void;
  onLogout: () => void;
  isProcessingQueueCount?: number;
  selectedLanguage?: any;
  onLanguageChange?: (lang: any) => void;
  onToggleMobileMenu?: () => void;
  isMobileMenuOpen?: boolean;
}

export const GovernmentHeader: React.FC<GovernmentHeaderProps> = ({
  currentUser,
  onSwitchRole,
  onRoleChange,
  onLogout,
  onToggleMobileMenu,
  isMobileMenuOpen,
}) => {
  const { currentLanguage, languageOption, setLanguage, supportedLanguages, isSpeechActive, speakText, stopSpeech, t } = useLanguage();
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);

  const handleRoleSwitch = (role: UserRole) => {
    if (onRoleChange) onRoleChange(role);
    else if (onSwitchRole) onSwitchRole(role);
  };

  const rolesList: { role: UserRole; title: string; subtitle: string }[] = [
    { role: 'GOVERNMENT_OFFICER', title: t('role_gov_officer'), subtitle: t('role_gov_officer_sub') },
    { role: 'VERIFICATION_OFFICER', title: t('role_ver_officer'), subtitle: t('role_ver_officer_sub') },
    { role: 'DISTRICT_ADMIN', title: t('role_dist_admin'), subtitle: t('role_dist_admin_sub') },
    { role: 'CITIZEN', title: t('role_citizen'), subtitle: t('role_citizen_sub') },
  ];

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'GOVERNMENT_OFFICER':
        return (
          <span className="bg-blue-50 text-blue-800 border border-blue-200 text-xs px-2 sm:px-2.5 py-0.5 rounded font-semibold whitespace-nowrap">
            <span className="hidden sm:inline">{t('role_gov_officer')}</span>
            <span className="sm:hidden">Gov Officer</span>
          </span>
        );
      case 'VERIFICATION_OFFICER':
        return (
          <span className="bg-amber-50 text-amber-800 border border-amber-200 text-xs px-2 sm:px-2.5 py-0.5 rounded font-semibold whitespace-nowrap">
            <span className="hidden sm:inline">{t('role_ver_officer')}</span>
            <span className="sm:hidden">Verif Officer</span>
          </span>
        );
      case 'DISTRICT_ADMIN':
        return (
          <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs px-2 sm:px-2.5 py-0.5 rounded font-semibold whitespace-nowrap">
            <span className="hidden sm:inline">{t('role_dist_admin')}</span>
            <span className="sm:hidden">Dist Admin</span>
          </span>
        );
      case 'CITIZEN':
        return (
          <span className="bg-slate-100 text-slate-800 border border-slate-300 text-xs px-2 sm:px-2.5 py-0.5 rounded font-semibold whitespace-nowrap">
            <span className="hidden sm:inline">{t('role_citizen')}</span>
            <span className="sm:hidden">Citizen</span>
          </span>
        );
    }
  };

  const handleToggleVoice = () => {
    if (isSpeechActive) {
      stopSpeech();
    } else {
      const greeting = `${t('platform_name')}. ${t('platform_sub')}. ${t('current_role')} ${t(
        currentUser.role === 'GOVERNMENT_OFFICER' ? 'role_gov_officer' :
        currentUser.role === 'VERIFICATION_OFFICER' ? 'role_ver_officer' :
        currentUser.role === 'DISTRICT_ADMIN' ? 'role_dist_admin' : 'role_citizen'
      )}.`;
      speakText(greeting);
    }
  };

  const closeDropdowns = () => {
    setShowRoleDropdown(false);
    setShowLangDropdown(false);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      {/* Official Government of India Tricolor Top Strip */}
      <div className="h-1 w-full flex shrink-0">
        <div className="h-full w-1/3 bg-[#FF9933]"></div>
        <div className="h-full w-1/3 bg-white"></div>
        <div className="h-full w-1/3 bg-[#138808]"></div>
      </div>

      {/* Top Banner with Ministry information */}
      <div className="bg-slate-900 text-slate-200 px-3 sm:px-6 py-1 text-[10px] sm:text-[11px] flex justify-between items-center tracking-wide font-mono">
        <div className="flex items-center gap-1.5 sm:gap-2 truncate">
          <span className="font-semibold text-amber-400 shrink-0">{t('gov_india')}</span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline text-slate-300 truncate">{t('department')}</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 text-slate-300 shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="hidden xs:inline">{t('nicnet_connected')}</span>
            <span className="xs:hidden">NICNET</span>
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-amber-300 font-medium">{t('sih_edition')}</span>
        </div>
      </div>

      {/* Backdrop for closing open dropdowns */}
      {(showRoleDropdown || showLangDropdown) && (
        <div
          className="fixed inset-0 z-40 bg-black/10 backdrop-blur-[0.5px]"
          onClick={closeDropdowns}
          aria-hidden="true"
        />
      )}

      {/* Main Header Bar */}
      <div className="px-3 sm:px-6 py-2 flex items-center justify-between gap-2 relative z-50">
        {/* Left: Mobile Drawer Hamburger + National Emblem & Title Branding */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Three-Bar Hamburger Menu Toggle (Visible on mobile/tablet < lg for all users) */}
          {onToggleMobileMenu && (
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden p-1.5 sm:p-2 -ml-1 text-slate-700 hover:text-slate-950 hover:bg-slate-100 active:bg-slate-200 rounded-lg transition shrink-0 cursor-pointer border border-slate-200 shadow-2xs"
              aria-label="Toggle Navigation Menu"
              title="Toggle Sidebar Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-emerald-800" />
              ) : (
                <Menu className="w-5 h-5 text-slate-800" />
              )}
            </button>
          )}

          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#166534] text-white flex items-center justify-center font-bold shadow-xs shrink-0">
            <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <h1 className="text-sm sm:text-lg md:text-xl font-bold text-slate-900 tracking-tight leading-none truncate">
                {t('platform_name')}
              </h1>
              <span className="hidden xs:inline-block bg-emerald-100 text-[#166534] text-[9px] sm:text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded shrink-0">
                Gov of India
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-500 leading-tight mt-0.5 truncate max-w-[130px] xs:max-w-[190px] sm:max-w-xs md:max-w-md">
              {t('platform_sub')}
            </p>
          </div>
        </div>

        {/* Right: User Session, Language & Role Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Multilingual Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowLangDropdown(!showLangDropdown);
                setShowRoleDropdown(false);
              }}
              className="flex items-center gap-1 sm:gap-1.5 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-300 text-emerald-900 rounded-md px-2 sm:px-2.5 py-1.5 text-xs font-semibold transition shadow-2xs cursor-pointer"
              title="Change Language / भाषा बदलें"
            >
              <Globe2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="text-xs">{languageOption.flag}</span>
              <span className="font-bold text-slate-900 hidden sm:inline">{languageOption.nativeName}</span>
              <span className="font-bold text-slate-900 sm:hidden text-[11px]">{languageOption.code.toUpperCase()}</span>
              <ChevronDown className="w-3 h-3 text-emerald-700 shrink-0" />
            </button>

            {showLangDropdown && (
              <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-24px)] bg-white border border-slate-200 rounded-lg shadow-xl z-50 py-1 divide-y divide-slate-100 animate-in fade-in zoom-in-95 duration-100">
                <div className="px-3 py-2 bg-emerald-50/50 flex items-center justify-between">
                  <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                    {t('select_language')}
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">11 Languages</span>
                </div>
                <div className="py-1 max-h-72 overflow-y-auto">
                  {supportedLanguages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setShowLangDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-emerald-50 transition cursor-pointer ${
                        currentLanguage === lang.code ? 'bg-emerald-50 font-bold text-emerald-900' : 'text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{lang.flag}</span>
                        <div>
                          <span className="font-bold">{lang.nativeName}</span>
                          <span className="text-slate-400 text-[11px] ml-1.5">({lang.name})</span>
                        </div>
                      </div>
                      {currentLanguage === lang.code && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="p-1.5 bg-slate-50">
                  <button
                    onClick={() => {
                      setShowLangDropdown(false);
                      setIsLangModalOpen(true);
                    }}
                    className="w-full py-1 text-center text-[11px] font-bold text-emerald-700 hover:text-emerald-800 transition cursor-pointer"
                  >
                    View Pan-India Regional Guide & Audio →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick Audio Voice Guide */}
          <button
            onClick={handleToggleVoice}
            className={`p-1.5 rounded-md border transition hidden md:flex items-center justify-center cursor-pointer ${
              isSpeechActive
                ? 'bg-amber-100 border-amber-300 text-amber-800 animate-pulse'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-300 text-slate-600'
            }`}
            title={isSpeechActive ? t('stop_audio') : t('voice_reader')}
          >
            {isSpeechActive ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Quick Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowRoleDropdown(!showRoleDropdown);
                setShowLangDropdown(false);
              }}
              className="flex items-center gap-1.5 sm:gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-md px-2 sm:px-3 py-1.5 text-xs text-slate-800 transition shadow-2xs cursor-pointer"
              title="Switch demo user role"
            >
              <RefreshCw className="w-3 h-3 text-slate-400 hidden xs:inline shrink-0" />
              <span className="hidden md:inline font-medium text-slate-600">{t('current_role')}</span>
              <span className="font-bold text-slate-900">{getRoleBadge(currentUser.role)}</span>
              <ChevronDown className="w-3 h-3 text-slate-500 shrink-0" />
            </button>

            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-24px)] bg-white border border-slate-200 rounded-lg shadow-xl z-50 py-1 divide-y divide-slate-100 animate-in fade-in zoom-in-95 duration-100">
                <div className="px-3 py-2 bg-slate-50">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    {t('switch_role')}
                  </div>
                  <div className="text-xs text-slate-600">
                    Demonstration roles across the platform:
                  </div>
                </div>
                <div className="py-1">
                  {rolesList.map((item) => (
                    <button
                      key={item.role}
                      onClick={() => {
                        handleRoleSwitch(item.role);
                        setShowRoleDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-start justify-between hover:bg-emerald-50 transition cursor-pointer ${
                        currentUser.role === item.role ? 'bg-emerald-50/70 font-semibold' : ''
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-slate-900">{item.title}</div>
                        <div className="text-[11px] text-slate-500">{item.subtitle}</div>
                      </div>
                      {currentUser.role === item.role && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Active Officer Identity */}
          <div className="hidden xl:flex items-center gap-2 pl-3 border-l border-slate-200 text-right">
            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-600">
              <UserCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-900">{currentUser.name}</div>
              <div className="text-[11px] text-slate-500">
                {currentUser.district} District • {currentUser.designation}
              </div>
            </div>
          </div>

          {/* Logout button */}
          <button
            onClick={onLogout}
            className="text-slate-600 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-md border border-slate-200 transition cursor-pointer shrink-0"
            title={t('logout')}
          >
            <LogOut className="w-4 h-4" />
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
