import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Landmark,
  Languages,
  LogIn,
  Menu,
  Search,
  UserPlus,
  X,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { LanguageSelectorModal } from '../LanguageSelectorModal';

export type PublicView = 'landing' | 'login' | 'signup' | 'citizen-portal';

interface PublicLayoutProps {
  children: React.ReactNode;
  currentView: PublicView;
  onNavigate: (view: PublicView) => void;
  onSection?: (id: string) => void;
}

const NAV_ITEMS = [
  { label: 'Platform', sectionId: 'features' },
  { label: 'How it works', sectionId: 'workflow' },
  { label: 'Roles', sectionId: 'roles' },
  { label: 'Security', sectionId: 'security' },
];

export const PublicLayout: React.FC<PublicLayoutProps> = ({
  children,
  currentView,
  onNavigate,
  onSection,
}) => {
  const { languageOption, t } = useLanguage();
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const goTo = (view: PublicView) => {
    onNavigate(view);
    setIsMenuOpen(false);
  };

  const goToSection = (sectionId: string) => {
    onSection?.(sectionId);
    setIsMenuOpen(false);
  };

  const signInButton = (
    <button
      type="button"
      onClick={() => goTo('login')}
      className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line bg-paper/80 px-3.5 py-2 text-[11px] font-bold text-slate-700 shadow-sm transition hover:border-emerald-300 hover:bg-white hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
    >
      <LogIn className="h-3.5 w-3.5" />
      Sign in
    </button>
  );

  const signUpButton = (
    <button
      type="button"
      onClick={() => goTo('signup')}
      className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-forest px-3.5 py-2 text-[11px] font-bold text-white shadow-md shadow-emerald-950/20 transition hover:bg-[#0d3323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
    >
      <UserPlus className="h-3.5 w-3.5" />
      Create account
    </button>
  );

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-slate-900 selection:bg-emerald-200 selection:text-emerald-950">
      <a
        href="#public-main"
        className="sr-only z-50 rounded-md bg-emerald-800 px-3 py-2 text-xs font-bold text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      {/* Government Tricolor Top Ribbon */}
      <div className="flex h-1.5 w-full shrink-0" aria-hidden="true">
        <div className="h-full w-1/3 bg-[#FF9933]" />
        <div className="h-full w-1/3 bg-white" />
        <div className="h-full w-1/3 bg-[#138808]" />
      </div>

      {/* Public Header */}
      <header className="sticky top-0 z-30 border-b border-line/80 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => goTo('landing')}
            className="flex min-w-0 cursor-pointer items-center gap-3 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1c5c3f] to-[#0a2a1d] text-white shadow-lg shadow-emerald-950/25 ring-1 ring-white/20">
              <Landmark className="h-5 w-5 text-amber-300" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-canvas bg-amber-400" />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className="truncate font-display text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">
                  {t('platform_name')}
                </span>
                <span className="hidden shrink-0 items-center rounded-full border border-emerald-200 bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800 xl:inline-flex">
                  Govt of India
                </span>
              </span>
              <span className="block truncate text-[11px] text-slate-600 sm:text-xs">
                {t('department')}
              </span>
            </span>
          </button>

          {currentView === 'landing' ? (
            <nav className="hidden flex-1 items-center justify-center min-[1100px]:flex" aria-label="Public navigation">
              <div className="flex items-center gap-0.5 rounded-full border border-line bg-paper/70 p-1 shadow-sm">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.sectionId}
                    type="button"
                    onClick={() => goToSection(item.sectionId)}
                    className="cursor-pointer whitespace-nowrap rounded-full px-2 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:bg-white hover:text-emerald-900 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    {item.label}
                  </button>
                ))}
                <span className="mx-1 h-4 w-px bg-line" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => goTo('citizen-portal')}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-amber-300/70 bg-amber-100/70 px-3 py-1.5 text-[11px] font-extrabold text-emerald-950 shadow-sm transition hover:border-amber-400 hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <Search className="h-3 w-3 text-amber-700" aria-hidden="true" />
                  Citizen portal
                </button>
              </div>
            </nav>
          ) : (
            <nav className="hidden flex-1 items-center justify-center gap-2 min-[1100px]:flex" aria-label="Breadcrumb">
              <button
                type="button"
                onClick={() => goTo('landing')}
                className="inline-flex cursor-pointer items-center whitespace-nowrap rounded py-1.5 text-[11px] font-semibold text-slate-600 transition hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                Home
              </button>
              <ChevronRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
              <span aria-current="page" className="whitespace-nowrap text-[11px] font-bold text-slate-700">
                {currentView === 'login' ? 'Secure sign-in' : 'Citizen registration'}
              </span>
            </nav>
          )}

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setIsLangModalOpen(true)}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-300/80 bg-paper/80 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-900 shadow-sm transition hover:border-emerald-400 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              aria-label={`${t('select_language')}: ${languageOption.name} (${languageOption.code.toUpperCase()})`}
            >
              <Languages className="h-4 w-4 text-emerald-700" />
              <span className="hidden text-sm leading-none sm:inline">{languageOption.flag}</span>
              <span className="uppercase sm:hidden">{languageOption.code}</span>
              <span className="hidden uppercase sm:max-xl:inline">{languageOption.code}</span>
              <span className="hidden xl:inline">{languageOption.nativeName}</span>
            </button>

            <span className="hidden h-6 w-px bg-slate-200 sm:block" aria-hidden="true" />

            <div className="hidden items-center gap-2 md:flex">
              {currentView !== 'login' && signInButton}
              {currentView !== 'signup' && signUpButton}
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-paper/80 text-slate-700 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 min-[1100px]:hidden"
              aria-expanded={isMenuOpen}
              aria-controls="public-mobile-menu"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Compact navigation menu for mobile and tablet */}
        {isMenuOpen && (
          <div id="public-mobile-menu" className="border-t border-line bg-canvas px-4 py-3 min-[1100px]:hidden">
            <nav className="flex flex-col gap-1" aria-label="Public navigation">
              {currentView === 'landing' ? (
                <>
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.sectionId}
                      type="button"
                      onClick={() => goToSection(item.sectionId)}
                      className="rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => goTo('citizen-portal')}
                    className="mt-1 flex items-center justify-between rounded-lg border border-amber-300/70 bg-amber-100/70 px-3 py-2.5 text-left text-xs font-extrabold text-emerald-950 transition hover:border-amber-400 hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Search className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                      Citizen portal
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => goTo('landing')}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-emerald-700" />
                  Back to landing page
                </button>
              )}
            </nav>
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-200/80 pt-3 md:hidden">
              {currentView !== 'login' && signInButton}
              {currentView !== 'signup' && signUpButton}
            </div>
          </div>
        )}
      </header>

      <main id="public-main" className="relative flex-1">
        {children}
      </main>

      {/* Public Footer */}
      <footer className="border-t border-white/10 bg-forest-deep text-emerald-50/70">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.9fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5 font-display text-sm font-extrabold text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-amber-300 ring-1 ring-white/10">
                  <Landmark className="h-4 w-4" />
                </span>
                {t('platform_name')}
              </div>
              <p className="mt-3 max-w-xs text-[11px] leading-relaxed text-emerald-100/55">
                AI-assisted land record digitization, verification and citizen access under DILRMP 2.0.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-emerald-100/70">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                SIH 2026 · Digital India
              </span>
            </div>

            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300/80">Platform</h2>
              <ul className="mt-3 space-y-1.5 text-[11px]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.sectionId}>
                    <button
                      type="button"
                      onClick={() => goToSection(item.sectionId)}
                      className="inline-block cursor-pointer rounded py-1 text-emerald-100/60 transition hover:text-amber-200"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300/80">Access</h2>
              <ul className="mt-3 space-y-1.5 text-[11px]">
                <li>
                  <button
                    type="button"
                    onClick={() => goTo('login')}
                    className="inline-flex cursor-pointer items-center gap-1 py-1 text-emerald-100/60 transition hover:text-amber-200"
                  >
                    Secure sign-in <ArrowRight className="h-3 w-3" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => goTo('signup')}
                    className="inline-flex cursor-pointer items-center gap-1 py-1 text-emerald-100/60 transition hover:text-amber-200"
                  >
                    Citizen registration <ArrowRight className="h-3 w-3" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => goToSection('workflow')}
                    className="inline-block cursor-pointer rounded py-1 text-emerald-100/60 transition hover:text-amber-200"
                  >
                    How verification works
                  </button>
                </li>
              </ul>
            </div>

            <div className="text-[11px] text-emerald-100/55">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300/80">Programme</h2>
              <p className="mt-3 leading-relaxed">
                Digital India Land Records Modernisation Programme
              </p>
              <p className="mt-2 flex items-center gap-2 text-[10px]">
                <span className="h-px flex-1 bg-white/10" />
                Government of India
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-1.5 border-t border-white/10 pt-4 text-[10px] text-emerald-100/40 sm:flex-row sm:items-center">
            <p>© 2026 Government of India · Ministry of Rural Development</p>
            <p>Demonstration platform · Not an official Government of India service</p>
          </div>
        </div>
      </footer>

      <LanguageSelectorModal isOpen={isLangModalOpen} onClose={() => setIsLangModalOpen(false)} />
    </div>
  );
};
