import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelectorModal } from './LanguageSelectorModal';
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  FileCheck2,
  Globe2,
  KeyRound,
  Landmark,
  Languages,
  Lock,
  Mail,
  MapPin,
  QrCode,
  ScanLine,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { loginUser } from '../services/api';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
}

interface RolePreset {
  role: UserRole;
  name: string;
  email: string;
  labelKey: string;
  icon: React.ComponentType<{ className?: string }>;
}

const LANDING_FEATURES = [
  {
    icon: ScanLine,
    title: 'AI-assisted OCR',
    description: 'Field extraction with human-in-the-loop review',
  },
  {
    icon: QrCode,
    title: 'Tamper-proof QR',
    description: 'SHA-256 sealed, instantly verifiable extracts',
  },
  {
    icon: MapPin,
    title: 'Cadastral GIS',
    description: 'Parcel-level boundaries and map intelligence',
  },
];

const COVERAGE_STATS = [
  { value: '28 + 8', label: 'States & Union Territories' },
  { value: '11', label: 'Scheduled languages' },
  { value: '99.2%', label: 'AI OCR accuracy' },
];

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const { currentLanguage, languageOption, setLanguage, supportedLanguages, t } = useLanguage();
  const [selectedRole, setSelectedRole] = useState<UserRole>('GOVERNMENT_OFFICER');
  const [email, setEmail] = useState('rajesh.sharma@bhulekh.gov.in');
  const [password, setPassword] = useState('GovPortal@2026');
  const [rememberMe, setRememberMe] = useState(true);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpMessage, setOtpMessage] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const rolePresets: RolePreset[] = [
    {
      role: 'GOVERNMENT_OFFICER',
      name: 'Rajesh Sharma',
      email: 'rajesh.sharma@bhulekh.gov.in',
      labelKey: 'role_gov_officer',
      icon: Building2,
    },
    {
      role: 'VERIFICATION_OFFICER',
      name: 'Dr. Sunita Kulkarni',
      email: 'sunita.kulkarni@bhulekh.gov.in',
      labelKey: 'role_ver_officer',
      icon: FileCheck2,
    },
    {
      role: 'DISTRICT_ADMIN',
      name: 'Vikramaditya Patil, IAS',
      email: 'dm.nashik@maharashtra.gov.in',
      labelKey: 'role_dist_admin',
      icon: Landmark,
    },
    {
      role: 'CITIZEN',
      name: 'Anurudh Singh',
      email: 'anurudh.singh@gmail.com',
      labelKey: 'role_citizen',
      icon: UserRound,
    },
  ];

  const handleRoleSelect = (preset: RolePreset) => {
    setSelectedRole(preset.role);
    setEmail(preset.email);
    setLoginError('');
  };

  const focusSignIn = (role: UserRole) => {
    const preset = rolePresets.find((item) => item.role === role);
    if (preset) handleRoleSelect(preset);
    document.getElementById('secure-signin')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleStandardLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError('');

    try {
      const res = await loginUser(email, password, selectedRole, rememberMe);
      setIsLoading(false);
      if (res.success && res.data) {
        onLoginSuccess(res.data.user);
      } else {
        setLoginError(res.message || 'Authentication failed. Please verify credentials.');
      }
    } catch (err: any) {
      setIsLoading(false);
      setLoginError('Unable to connect to government authentication gateway.');
    }
  };

  const handleSendOtp = async () => {
    setIsLoading(true);
    setOtpMessage('');
    try {
      const res = await fetch('/api/v1/auth/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setIsLoading(false);
      setOtpStep(true);
      setOtpMessage(data.message || 'Demonstration OTP code dispatched: 123456');
    } catch {
      setIsLoading(false);
      setOtpStep(true);
      setOtpMessage('Demonstration OTP code: 123456');
    }
  };

  const handleVerifyOtpAndLogin = async () => {
    if (otp === '123456' || otp.length === 6) {
      setIsLoading(true);
      const res = await loginUser(email, undefined, selectedRole, rememberMe);
      setIsLoading(false);
      if (res.success && res.data) {
        onLoginSuccess(res.data.user);
      } else {
        setOtpMessage('Login with OTP failed. Please try password login.');
      }
    } else {
      setOtpMessage('Invalid OTP. Please enter 123456.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7F2] text-slate-900 flex flex-col selection:bg-emerald-200 selection:text-emerald-950">
      {/* Government Tricolor Top Ribbon */}
      <div className="h-1.5 w-full flex shrink-0" aria-hidden="true">
        <div className="h-full w-1/3 bg-[#FF9933]" />
        <div className="h-full w-1/3 bg-white" />
        <div className="h-full w-1/3 bg-[#138808]" />
      </div>

      {/* Landing Header */}
      <header className="sticky top-0 z-30 border-b border-emerald-950/10 bg-[#F4F7F2]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#166534] to-[#0b3d22] text-white shadow-lg shadow-emerald-900/15 ring-1 ring-white/20">
              <Landmark className="h-5 w-5 text-amber-300" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#F4F7F2] bg-amber-400" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">
                  {t('platform_name')}
                </span>
                <span className="hidden shrink-0 items-center rounded-full border border-emerald-200 bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800 sm:inline-flex">
                  Govt of India
                </span>
              </div>
              <p className="truncate text-[11px] text-slate-500 sm:text-xs">{t('department')}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setIsLangModalOpen(true)}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-300 bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-900 shadow-sm transition hover:border-emerald-400 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              aria-label={`${t('select_language')}: ${languageOption.name}`}
            >
              <Languages className="h-4 w-4 text-emerald-700" />
              <span className="hidden sm:inline">{languageOption.flag}</span>
              <span>{languageOption.nativeName}</span>
            </button>
            <span className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600 md:flex">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              256-bit SSL
            </span>
          </div>
        </div>
      </header>

      {/* Main Landing Area */}
      <main className="relative flex-1">
        {/* Decorative backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="cadastral-grid absolute inset-0" />
          <div className="absolute -left-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-emerald-200/45 blur-3xl" />
          <div className="absolute right-[-10rem] top-24 h-[28rem] w-[28rem] rounded-full bg-amber-100/70 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
          <div className="grid items-start gap-10 min-[900px]:grid-cols-[1.05fr_0.95fr] min-[900px]:gap-8 lg:gap-14">
            {/* Hero Panel */}
            <section className="animate-landing-up" aria-labelledby="landing-title">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-800 shadow-sm backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                DILRMP 2.0 · Digital India Mission
              </div>

              <h1
                id="landing-title"
                className="mt-5 max-w-xl text-3xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-4xl min-[1200px]:text-[2.85rem]"
              >
                {t('citizen_hero_title')}
                <span className="mt-2 block bg-gradient-to-r from-[#166534] via-emerald-700 to-teal-600 bg-clip-text text-transparent">
                  Verified. Transparent. Yours.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {t('citizen_hero_sub')}
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => focusSignIn('CITIZEN')}
                  className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#166534] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-[#14532d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                >
                  <Search className="h-4 w-4" />
                  Search land records
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => focusSignIn('GOVERNMENT_OFFICER')}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-2.5 text-xs font-bold text-slate-800 shadow-sm backdrop-blur transition hover:border-emerald-300 hover:bg-white hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                >
                  <Building2 className="h-4 w-4 text-emerald-700" />
                  Officer sign-in
                </button>
              </div>

              <ul className="mt-7 grid gap-2.5 sm:grid-cols-3">
                {LANDING_FEATURES.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <li
                      key={feature.title}
                      className="group rounded-xl border border-slate-200/80 bg-white/70 p-3 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-white hover:shadow-md"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 transition group-hover:bg-emerald-600 group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h2 className="mt-2.5 text-[11px] font-bold text-slate-900">{feature.title}</h2>
                      <p className="mt-0.5 text-[10px] leading-snug text-slate-500">{feature.description}</p>
                    </li>
                  );
                })}
              </ul>

              <dl className="mt-5 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200/80 bg-white/70 py-3.5 shadow-sm backdrop-blur">
                {COVERAGE_STATS.map((stat) => (
                  <div key={stat.label} className="px-3 text-center first:text-left last:text-right">
                    <dd className="text-lg font-black tracking-tight text-emerald-900 sm:text-xl">{stat.value}</dd>
                    <dt className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[10px]">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                  NIC / NICNET compatible
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Aadhaar-ready authentication
                </span>
                <span className="inline-flex items-center gap-1">
                  <Globe2 className="h-3.5 w-3.5 text-emerald-600" />
                  Pan-India coverage
                </span>
              </p>
            </section>

            {/* Secure Sign-In Card */}
            <section
              id="secure-signin"
              aria-labelledby="signin-title"
              className="mx-auto w-full max-w-xl animate-landing-up-delayed scroll-mt-24 min-[900px]:max-w-none min-[900px]:sticky min-[900px]:top-24"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-b from-emerald-900/10 via-emerald-600/5 to-amber-500/10 blur-2xl"
                />
                <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white shadow-[0_24px_80px_-28px_rgba(6,78,59,0.45)] ring-1 ring-slate-900/5">
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#FF9933] via-amber-300 to-[#138808]" />

                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">
                          <ShieldCheck className="h-4 w-4" />
                          Secure single sign-on
                        </div>
                        <h2 id="signin-title" className="mt-1 text-xl font-black tracking-tight text-slate-950">
                          Access your dashboard
                        </h2>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          Authorised officers and citizens only.
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </span>
                        Online
                      </span>
                    </div>

                    {/* Language quick-switch */}
                    <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          <Globe2 className="h-3.5 w-3.5 text-emerald-600" />
                          {t('select_language')}
                        </span>
                        <button
                          type="button"
                          onClick={() => setIsLangModalOpen(true)}
                          className="inline-flex cursor-pointer items-center gap-0.5 rounded text-[10px] font-bold text-emerald-700 transition hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1"
                        >
                          All 11
                          <ChevronRight className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {supportedLanguages.slice(0, 7).map((lang) => (
                          <button
                            key={lang.code}
                            type="button"
                            aria-pressed={currentLanguage === lang.code}
                            onClick={() => setLanguage(lang.code)}
                            className={`cursor-pointer rounded-md px-2 py-1 text-[10.5px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 ${
                              currentLanguage === lang.code
                                ? 'bg-[#166534] text-white shadow-sm'
                                : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800'
                            }`}
                          >
                            {lang.nativeName}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Role selection */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Sign in as
                        </span>
                        <span className="text-[10px] text-slate-400">4 role-based dashboards</span>
                      </div>
                      <div role="group" aria-label="Select user role" className="mt-2 grid grid-cols-2 gap-1.5">
                        {rolePresets.map((preset) => {
                          const Icon = preset.icon;
                          const isSelected = selectedRole === preset.role;
                          return (
                            <button
                              key={preset.role}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => handleRoleSelect(preset)}
                              title={`${preset.name} — ${t(preset.labelKey)}`}
                              className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 ${
                                isSelected
                                  ? 'border-emerald-600 bg-emerald-50/70 shadow-sm ring-1 ring-emerald-600/20'
                                  : 'border-slate-200 bg-white hover:border-emerald-200 hover:bg-slate-50'
                              }`}
                            >
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition ${
                                  isSelected
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-slate-100 text-slate-500'
                                }`}
                              >
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[11px] font-bold leading-tight text-slate-900">
                                  {preset.name}
                                </span>
                                <span className="mt-0.5 block truncate text-[9.5px] font-medium leading-tight text-slate-500">
                                  {t(preset.labelKey)}
                                </span>
                              </span>
                              {isSelected && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Login Form */}
                    {!showForgotPassword ? (
                      <form onSubmit={handleStandardLogin} className="mt-4 space-y-3">
                        {loginError && (
                          <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-800">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                            <div>
                              <p className="font-semibold">Authentication failed</p>
                              <p className="mt-0.5 text-[11px] text-red-700">{loginError}</p>
                            </div>
                          </div>
                        )}

                        <div>
                          <label htmlFor="login-email" className="block text-[11px] font-semibold text-slate-700">
                            Registered email / Employee ID
                          </label>
                          <div className="relative mt-1">
                            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                              id="login-email"
                              type="email"
                              required
                              autoComplete="username"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs font-medium text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <label htmlFor="login-password" className="text-[11px] font-semibold text-slate-700">
                              Password
                            </label>
                            <button
                              type="button"
                              onClick={() => setShowForgotPassword(true)}
                              className="cursor-pointer rounded text-[10.5px] font-semibold text-emerald-700 transition hover:text-emerald-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1"
                            >
                              Forgot password?
                            </button>
                          </div>
                          <div className="relative mt-1">
                            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                              id="login-password"
                              type={showPassword ? 'text' : 'password'}
                              required
                              autoComplete="current-password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-10 font-mono text-xs text-slate-900 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword((value) => !value)}
                              aria-label={showPassword ? 'Hide password' : 'Show password'}
                              className="absolute inset-y-0 right-0 flex w-9 cursor-pointer items-center justify-center rounded-r-lg text-slate-400 transition hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600"
                            >
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                          <label className="inline-flex cursor-pointer select-none items-center gap-1.5 text-[11px] text-slate-600">
                            <input
                              type="checkbox"
                              checked={rememberMe}
                              onChange={(e) => setRememberMe(e.target.checked)}
                              className="h-3.5 w-3.5 cursor-pointer rounded border-slate-300 accent-emerald-600"
                            />
                            Keep me signed in
                          </label>
                          <span className="text-[10px] text-slate-400">Demo credentials pre-filled</span>
                        </div>

                        <button
                          type="submit"
                          disabled={isLoading}
                          className="group mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#166534] to-[#15803d] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-900/20 transition hover:from-[#14532d] hover:to-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {isLoading ? (
                            <>
                              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                              Authenticating…
                            </>
                          ) : (
                            <>
                              Secure sign-in
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </>
                          )}
                        </button>
                      </form>
                    ) : (
                      /* OTP Reset Flow */
                      <div className="mt-4 space-y-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                            <KeyRound className="h-4 w-4 text-amber-600" />
                            Reset password via OTP
                          </h3>
                          <button
                            type="button"
                            onClick={() => setShowForgotPassword(false)}
                            className="cursor-pointer rounded text-[10.5px] font-semibold text-slate-500 transition hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                          >
                            Back to sign-in
                          </button>
                        </div>

                        {!otpStep ? (
                          <div>
                            <p className="mb-3 text-[11px] leading-relaxed text-slate-600">
                              We will transmit a 6-digit verification code to the registered mobile linked with{' '}
                              <span className="font-semibold text-slate-800">{email}</span>.
                            </p>
                            <button
                              type="button"
                              onClick={handleSendOtp}
                              disabled={isLoading}
                              className="cursor-pointer rounded-lg bg-amber-600 px-4 py-2 text-[11px] font-bold text-white shadow-sm transition hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {isLoading ? 'Sending…' : 'Send demonstration OTP'}
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-[11px] font-medium text-emerald-800">
                              {otpMessage}
                            </div>
                            <div>
                              <label htmlFor="login-otp" className="block text-[11px] font-semibold text-slate-700">
                                Enter 6-digit OTP
                              </label>
                              <input
                                id="login-otp"
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                pattern="[0-9]*"
                                maxLength={6}
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                                placeholder="••••••"
                                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-center font-mono text-lg font-bold tracking-[0.4em] text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={handleVerifyOtpAndLogin}
                              disabled={isLoading}
                              className="w-full cursor-pointer rounded-lg bg-[#166534] py-2 text-[11px] font-bold text-white transition hover:bg-[#14532d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {isLoading ? 'Verifying…' : 'Verify & access dashboard'}
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[10px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Lock className="h-3 w-3 text-emerald-600" />
                        256-bit TLS encrypted
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BadgeCheck className="h-3 w-3 text-emerald-600" />
                        NIC / NICNET compatible
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ShieldCheck className="h-3 w-3 text-emerald-600" />
                        Audited access
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-center text-[10px] leading-relaxed text-slate-500">
                  New user? Portal access is provisioned by your district administrator.
                </p>
              </div>
            </section>
          </div>

          {/* Trust strip */}
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-5 sm:flex-row lg:mt-14">
            <p className="text-center text-[11px] text-slate-500 sm:text-left">
              An initiative under the Digital India Land Records Modernisation Programme (DILRMP 2.0)
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              <span>NIC</span>
              <span>DigiLocker</span>
              <span>MeitY</span>
              <span>SIH 2026</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1.5 px-4 py-4 text-center text-[11px] text-slate-500 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© 2026 Government of India · Ministry of Rural Development</p>
          <p>National Portal of India — Land Record Digitization Framework under DILRMP 2.0</p>
        </div>
      </footer>

      <LanguageSelectorModal isOpen={isLangModalOpen} onClose={() => setIsLangModalOpen(false)} />
    </div>
  );
};
