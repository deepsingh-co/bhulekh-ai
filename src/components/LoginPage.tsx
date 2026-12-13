import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { PublicLayout, PublicView } from './public/PublicLayout';
import {
  AlertCircle,
  ArrowLeft,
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
  Lock,
  Mail,
  ShieldCheck,
  UserPlus,
  UserRound,
} from 'lucide-react';
import { loginUser } from '../services/api';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
  onNavigate: (view: PublicView) => void;
  initialRole?: UserRole;
}

interface RolePreset {
  role: UserRole;
  name: string;
  email: string;
  labelKey: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ROLE_PRESETS: RolePreset[] = [
  {
    role: 'GOVERNMENT_OFFICER',
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@bhulekh.gov.in',
    labelKey: 'role_gov_officer',
    description: 'Upload, OCR and process district records',
    icon: Building2,
  },
  {
    role: 'VERIFICATION_OFFICER',
    name: 'Dr. Sunita Kulkarni',
    email: 'sunita.kulkarni@bhulekh.gov.in',
    labelKey: 'role_ver_officer',
    description: 'Review AI extraction and digitally sign',
    icon: FileCheck2,
  },
  {
    role: 'DISTRICT_ADMIN',
    name: 'Vikramaditya Patil, IAS',
    email: 'dm.nashik@maharashtra.gov.in',
    labelKey: 'role_dist_admin',
    description: 'District KPIs, disputes and staff access',
    icon: Landmark,
  },
  {
    role: 'CITIZEN',
    name: 'Anurudh Singh',
    email: 'anurudh.singh@gmail.com',
    labelKey: 'role_citizen',
    description: 'Search, verify and download extracts',
    icon: UserRound,
  },
];

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigate, initialRole = 'GOVERNMENT_OFFICER' }) => {
  const { currentLanguage, languageOption, setLanguage, supportedLanguages, t } = useLanguage();
  const initialPreset = ROLE_PRESETS.find((preset) => preset.role === initialRole) ?? ROLE_PRESETS[0];
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialPreset.role);
  const [email, setEmail] = useState(initialPreset.email);
  const [password, setPassword] = useState('GovPortal@2026');
  const [rememberMe, setRememberMe] = useState(true);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpMessage, setOtpMessage] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleRoleSelect = (preset: RolePreset) => {
    setSelectedRole(preset.role);
    setEmail(preset.email);
    setPassword('GovPortal@2026');
    setLoginError('');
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
        setLoginError(res.message || 'Authentication failed. Please verify your credentials.');
      }
    } catch {
      setIsLoading(false);
      setLoginError('Unable to connect to the government authentication gateway. Please try again.');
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
    if (otp.length !== 6) {
      setOtpMessage('Invalid OTP. Please enter the 6-digit demonstration code 123456.');
      return;
    }

    setIsLoading(true);
    const res = await loginUser(email, undefined, selectedRole, rememberMe);
    setIsLoading(false);
    if (res.success && res.data) {
      onLoginSuccess(res.data.user);
    } else {
      setOtpMessage('Login with OTP failed. Please try password sign-in instead.');
    }
  };

  return (
    <PublicLayout currentView="login" onNavigate={onNavigate}>
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="cadastral-grid absolute inset-0" />
          <div className="absolute -left-40 -top-32 h-[30rem] w-[30rem] rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute right-[-8rem] top-24 h-[24rem] w-[24rem] rounded-full bg-amber-100/60 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg text-[11px] font-bold text-slate-600 transition hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </button>

          <div className="mt-5 grid items-start gap-8 min-[900px]:grid-cols-[0.92fr_1.08fr] min-[900px]:gap-10 lg:gap-14">
            {/* Context panel */}
            <div className="animate-landing-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-800 shadow-sm backdrop-blur">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Secure single sign-on
              </span>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-slate-950 sm:text-[2.6rem]">
                One account.
                <span className="mt-1 block bg-gradient-to-r from-[#14532d] via-emerald-700 to-teal-600 bg-clip-text text-transparent">
                  Every land record service.
                </span>
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600">
                Sign in with your department-issued officer credentials or your citizen account to reach your role-based workspace.
              </p>

              <div className="mt-6 space-y-2">
                {ROLE_PRESETS.map((preset, index) => {
                  const Icon = preset.icon;
                  return (
                    <button
                      key={preset.role}
                      type="button"
                      onClick={() => handleRoleSelect(preset)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                        selectedRole === preset.role
                          ? 'border-emerald-300 bg-paper ring-1 ring-emerald-600/15'
                          : 'border-line bg-paper/60 hover:border-emerald-200 hover:bg-paper'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          selectedRole === preset.role
                            ? 'bg-[#166534] text-white'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="truncate text-xs font-bold text-slate-900">{t(preset.labelKey)}</span>
                          <span className="shrink-0 rounded-full bg-slate-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-slate-500">
                            0{index + 1}
                          </span>
                        </span>
                        <span className="mt-0.5 block truncate text-[10.5px] text-slate-500">{preset.description}</span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-300" />
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-emerald-600" />
                  JWT session
                </span>
                <span className="inline-flex items-center gap-1">
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Audited access
                </span>
                <span className="inline-flex items-center gap-1">
                  <Globe2 className="h-3.5 w-3.5 text-emerald-600" />
                  {supportedLanguages.length} languages
                </span>
              </div>

              <div className="mt-6 rounded-2xl border border-line bg-paper/80 p-4 shadow-sm backdrop-blur">
                <div className="flex items-start gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600 ring-1 ring-amber-100">
                    <UserPlus className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-xs font-bold text-slate-900">New to the portal?</h2>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                      Citizens can create an account in a few steps. Officer accounts are provisioned by the district administrator.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('signup')}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold text-emerald-700 transition hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                    >
                      Create a citizen account
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Sign-in card */}
            <div className="animate-landing-up-delayed">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-b from-emerald-900/10 via-emerald-600/5 to-amber-500/10 blur-2xl"
                />
                <div className="relative overflow-hidden rounded-3xl border border-line bg-paper shadow-[0_24px_80px_-28px_rgba(9,39,25,0.5)] ring-1 ring-slate-900/5">
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#FF9933] via-amber-300 to-[#138808]" />

                  <div className="p-5 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">
                          <Lock className="h-4 w-4" />
                          Authorised access
                        </div>
                        <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950">Sign in</h2>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          Use your registered email address and password.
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

                    {/* Role selection */}
                    <div className="mt-5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Sign in as
                      </span>
                      <div role="group" aria-label="Select user role" className="mt-2 grid grid-cols-2 gap-1.5">
                        {ROLE_PRESETS.map((preset) => {
                          const Icon = preset.icon;
                          const isSelected = selectedRole === preset.role;
                          return (
                            <button
                              key={preset.role}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => handleRoleSelect(preset)}
                              className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 ${
                                isSelected
                                  ? 'border-emerald-600 bg-emerald-50/70 shadow-sm ring-1 ring-emerald-600/20'
                                  : 'border-slate-200 bg-white hover:border-emerald-200 hover:bg-slate-50'
                              }`}
                            >
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition ${
                                  isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
                                }`}
                              >
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[11px] font-bold leading-tight text-slate-900">
                                  {t(preset.labelKey)}
                                </span>
                                <span className="mt-0.5 block truncate text-[9.5px] font-medium leading-tight text-slate-500">
                                  {preset.name}
                                </span>
                              </span>
                              {isSelected && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Language quick-switch */}
                    <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          <Globe2 className="h-3.5 w-3.5 text-emerald-600" />
                          {t('select_language')}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500">{languageOption.nativeName}</span>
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

                    {!showForgotPassword ? (
                      <form onSubmit={handleStandardLogin} className="mt-4 space-y-3">
                        {loginError && (
                          <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-800">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                            <div>
                              <p className="font-semibold">Authentication failed</p>
                              <p className="mt-0.5 text-[11px] text-red-700">{loginError}</p>
                            </div>
                          </div>
                        )}

                        <div>
                          <label htmlFor="login-email" className="block text-[11px] font-semibold text-slate-700">
                            Registered email address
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
                              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-xs font-medium text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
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
                              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-10 font-mono text-xs text-slate-900 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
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
                          <span className="text-[10px] text-slate-500">Demo password pre-filled</span>
                        </div>

                        <button
                          type="submit"
                          disabled={isLoading}
                          className="group mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-950/25 transition hover:bg-[#0d3323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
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

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-center text-[11px] text-slate-500">
                        New citizen?{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('signup')}
                          className="cursor-pointer font-bold text-emerald-700 transition hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                        >
                          Create an account
                        </button>
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500">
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
                  Demonstration environment · Use only synthetic records
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
