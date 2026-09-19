import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Globe, Sparkles } from 'lucide-react';

interface RegionalLanguageBarProps {
  onOpenLanguageModal?: () => void;
  variant?: 'light' | 'dark' | 'card';
}

export const RegionalLanguageBar: React.FC<RegionalLanguageBarProps> = ({
  onOpenLanguageModal,
  variant = 'light',
}) => {
  const { currentLanguage, setLanguage, supportedLanguages, t } = useLanguage();

  return (
    <div
      className={`w-full px-4 py-2 flex flex-wrap items-center justify-between gap-2 border-b text-xs transition ${
        variant === 'dark'
          ? 'bg-slate-900 text-slate-300 border-slate-800'
          : variant === 'card'
          ? 'bg-emerald-50/70 text-emerald-950 border-emerald-200/80 rounded-lg my-3'
          : 'bg-slate-100/80 text-slate-700 border-slate-200'
      }`}
    >
      <div className="flex items-center gap-2 font-medium shrink-0">
        <Globe className="w-3.5 h-3.5 text-emerald-600" />
        <span>{t('regional_lang_bar')}</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto py-0.5">
        {supportedLanguages.map((lang) => {
          const isActive = currentLanguage === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition whitespace-nowrap flex items-center gap-1 ${
                isActive
                  ? 'bg-emerald-700 text-white font-bold shadow-2xs'
                  : 'hover:bg-white hover:text-emerald-900 text-slate-700'
              }`}
              title={`${lang.name} (${lang.region})`}
            >
              <span>{lang.nativeName}</span>
            </button>
          );
        })}

        {onOpenLanguageModal && (
          <button
            onClick={onOpenLanguageModal}
            className="text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 underline ml-1 flex items-center gap-0.5"
          >
            <Sparkles className="w-3 h-3" />
            More...
          </button>
        )}
      </div>
    </div>
  );
};
