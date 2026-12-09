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
      className={`my-3 flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-xs transition ${
        variant === 'dark'
          ? 'border-white/10 bg-forest-deep text-emerald-50/70'
          : variant === 'card'
          ? 'border-line bg-paper text-slate-700 shadow-sm'
          : 'border-line bg-canvas text-slate-700'
      }`}
    >
      <div className="flex shrink-0 items-center gap-2 font-medium">
        <Globe className="h-3.5 w-3.5 text-emerald-600" />
        <span>{t('regional_lang_bar')}</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto py-0.5">
        {supportedLanguages.map((lang) => {
          const isActive = currentLanguage === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium transition ${
                isActive
                  ? 'bg-forest font-bold text-white shadow-sm'
                  : 'text-slate-600 hover:bg-canvas hover:text-emerald-900'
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
            className="ml-1 flex cursor-pointer items-center gap-0.5 text-[11px] font-semibold text-emerald-700 underline transition hover:text-emerald-900"
          >
            <Sparkles className="h-3 w-3" />
            More...
          </button>
        )}
      </div>
    </div>
  );
};
