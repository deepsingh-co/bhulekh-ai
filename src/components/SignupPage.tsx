import React, { useMemo, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { PublicLayout, PublicView } from './public/PublicLayout';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Globe2,
  Languages,
  Lock,
  Mail,
  MapPin,
  Phone,
  QrCode,
  Search,
  ShieldCheck,
  User,
  UserPlus,
  UserRound,
} from 'lucide-react';
import { registerCitizen } from '../services/api';
import type { User as UserAccount } from '../types';
import { getAllIndianStates, getDistrictsForState } from '../data/indiaGeography';

interface SignupPageProps {
  onSignupSuccess: (user: UserAccount) => void;
  onNavigate: (view: PublicView) => void;
}

const STATES = getAllIndianStates();

const BENEFITS = [
  {
    icon: Search,
    title: 'Search published records',
    description: 'Find records by owner, survey number, khata, village or district.',
  },
  {
    icon: FileText,
    title: 'Download certified extracts',
    description: 'Access a printable 7/12 extract with the official record layout.',
  },
  {
    icon: QrCode,
    title: 'Verify QR seals',
    description: 'Check that a certified extract has not been altered or tampered with.',
  },
  {
    icon: Languages,
    title: 'Use your language',
    description: 'The portal is available in 11 Indian languages.',
  },
];

export const SignupPage: React.FC<SignupPageProps> = ({ onSignupSuccess, onNavigate }) => {
  const { t } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [stateName, setStateName] = useState('Maharashtra');
  const [district, setDistrict] = useState('Nashik');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const districts = useMemo(() => getDistrictsForState(stateName), [stateName]);

  const passwordChecks = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'One uppercase letter', met: /[A-Z]/.test(password) },
    { label: 'One number or symbol', met: /[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password) },
  ];

  const handleStateChange = (value: string) => {
    setStateName(value);
    const nextDistricts = getDistrictsForState(value);
    setDistrict(nextDistricts[0]?.name || '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!acceptedTerms) {
      setError('Please accept the terms of use and data-handling notice to continue.');
      return;
    }

    if (password.length < 8) {
      setError('Choose a password with at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('The password confirmation does not match. Please re-enter it.');
      return;
    }

    if (phone && phone.replace(/\D/g, '').length < 10) {
      setError('Enter a valid 10-digit mobile number, or leave the field blank.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await registerCitizen({
        name: fullName.trim(),
        email: email.trim(),
        password,
        phone: phone.trim() || undefined,
        state: stateName,
        district,
        taluka: district,
      });

      setIsLoading(false);
      if (res.success && res.data) {
        onSignupSuccess(res.data.user);
      } else {
        setError(res.message || 'Registration could not be completed. Please try again.');
      }
    } catch {
      setIsLoading(false);
      setError('Unable to reach the registration service. Please try again in a moment.');
    }
  };

  return (
    <PublicLayout currentView="signup" onNavigate={onNavigate}>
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

          <div className="mt-5 grid items-start gap-8 min-[900px]:grid-cols-[0.95fr_1.05fr] min-[900px]:gap-10 lg:gap-14">
            {/* Context panel */}
            <div className="animate-landing-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-800 shadow-sm backdrop-blur">
                <UserPlus className="h-3.5 w-3.5 text-emerald-600" />
                Citizen registration
              </span>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-slate-950 sm:text-[2.6rem]">
                Create your
                <span className="mt-1 block bg-gradient-to-r from-[#14532d] via-emerald-700 to-teal-600 bg-clip-text text-transparent">
                  land records account.
                </span>
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600">
                Register once to search published records, verify QR-sealed extracts and keep your land documents within reach.
              </p>

              <ul className="mt-6 space-y-2">
                {BENEFITS.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <li
                      key={benefit.title}
                      className="flex items-start gap-3 rounded-xl border border-line bg-paper/70 p-3 shadow-sm backdrop-blur"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-xs font-bold text-slate-900">{benefit.title}</span>
                        <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-500">{benefit.description}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-[11px] leading-relaxed text-amber-900">
                <span className="font-bold">Officers cannot self-register.</span> Government and verification officers receive
                accounts from their district administrator.
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-emerald-600" />
                  bcrypt hashed
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Role-based access
                </span>
                <span className="inline-flex items-center gap-1">
                  <Globe2 className="h-3.5 w-3.5 text-emerald-600" />
                  Pan-India service
                </span>
              </div>
            </div>

            {/* Registration card */}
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
                          <UserRound className="h-4 w-4" />
                          Citizen account
                        </div>
                        <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950">Create account</h2>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          It takes less than a minute. No Aadhaar required for this demo.
                        </p>
                      </div>
                      <span className="hidden shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700 sm:inline-flex">
                        <CheckCircle2 className="h-3 w-3" />
                        Free
                      </span>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                      {error && (
                        <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-800">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                          <div>
                            <p className="font-semibold">Could not create account</p>
                            <p className="mt-0.5 text-[11px] text-red-700">{error}</p>
                          </div>
                        </div>
                      )}

                      <div>
                        <label htmlFor="signup-name" className="block text-[11px] font-semibold text-slate-700">
                          Full name
                        </label>
                        <div className="relative mt-1">
                          <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <input
                            id="signup-name"
                            type="text"
                            required
                            autoComplete="name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="As printed on your land record"
                            className="w-full rounded-lg border border-line bg-canvas/60 py-2.5 pl-9 pr-3 text-xs font-medium text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="signup-email" className="block text-[11px] font-semibold text-slate-700">
                            Email address
                          </label>
                          <div className="relative mt-1">
                            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                              id="signup-email"
                              type="email"
                              required
                              autoComplete="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="you@example.com"
                              className="w-full rounded-lg border border-line bg-canvas/60 py-2.5 pl-9 pr-3 text-xs font-medium text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="signup-phone" className="block text-[11px] font-semibold text-slate-700">
                            Mobile number <span className="font-normal text-slate-600">(optional)</span>
                          </label>
                          <div className="relative mt-1">
                            <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                              id="signup-phone"
                              type="tel"
                              inputMode="tel"
                              autoComplete="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+91 98765 43210"
                              className="w-full rounded-lg border border-line bg-canvas/60 py-2.5 pl-9 pr-3 text-xs font-medium text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="signup-state" className="block text-[11px] font-semibold text-slate-700">
                            State / UT
                          </label>
                          <div className="relative mt-1">
                            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <select
                              id="signup-state"
                              required
                              value={stateName}
                              onChange={(e) => handleStateChange(e.target.value)}
                              className="w-full cursor-pointer appearance-none rounded-lg border border-line bg-canvas/60 py-2.5 pl-9 pr-8 text-xs font-medium text-slate-900 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                            >
                              {STATES.map((state) => (
                                <option key={state} value={state}>
                                  {state}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="signup-district" className="block text-[11px] font-semibold text-slate-700">
                            District
                          </label>
                          <div className="relative mt-1">
                            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <select
                              id="signup-district"
                              required
                              value={district}
                              onChange={(e) => setDistrict(e.target.value)}
                              className="w-full cursor-pointer appearance-none rounded-lg border border-line bg-canvas/60 py-2.5 pl-9 pr-8 text-xs font-medium text-slate-900 transition focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                            >
                              {districts.length === 0 && <option value="">Select a district</option>}
                              {districts.map((item) => (
                                <option key={item.code} value={item.name}>
                                  {item.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="signup-password" className="block text-[11px] font-semibold text-slate-700">
                          Password
                        </label>
                        <div className="relative mt-1">
                          <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <input
                            id="signup-password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Create a strong password"
                            className="w-full rounded-lg border border-line bg-canvas/60 py-2.5 pl-9 pr-10 font-mono text-xs text-slate-900 transition placeholder:font-sans focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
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

                        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                          {passwordChecks.map((check) => (
                            <li
                              key={check.label}
                              className={`inline-flex items-center gap-1 text-[10px] font-medium ${
                                check.met ? 'text-emerald-700' : 'text-slate-600'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  check.met ? 'bg-emerald-500' : 'bg-slate-300'
                                }`}
                              />
                              {check.label}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <label htmlFor="signup-confirm-password" className="block text-[11px] font-semibold text-slate-700">
                          Confirm password
                        </label>
                        <div className="relative mt-1">
                          <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                          <input
                            id="signup-confirm-password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter your password"
                            className="w-full rounded-lg border border-line bg-canvas/60 py-2.5 pl-9 pr-3 font-mono text-xs text-slate-900 transition placeholder:font-sans focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                          />
                        </div>
                        {confirmPassword && password !== confirmPassword && (
                          <p className="mt-1 text-[10px] font-medium text-red-600">Passwords do not match yet.</p>
                        )}
                      </div>

                      <label className="flex cursor-pointer select-none items-start gap-2 rounded-lg border border-line bg-canvas/70 p-2.5 text-[10.5px] leading-relaxed text-slate-600">
                        <input
                          type="checkbox"
                          checked={acceptedTerms}
                          onChange={(e) => setAcceptedTerms(e.target.checked)}
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 cursor-pointer rounded border-slate-300 accent-emerald-600"
                        />
                        <span>
                          I accept the terms of use and understand that this is a demonstration platform using synthetic
                          records. I will not upload real personal or land documents.
                        </span>
                      </label>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#166534] to-[#15803d] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-900/20 transition hover:from-[#14532d] hover:to-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isLoading ? (
                          <>
                            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                            Creating your account…
                          </>
                        ) : (
                          <>
                            <UserPlus className="h-4 w-4" />
                            Create citizen account
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                          </>
                        )}
                      </button>
                    </form>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-center text-[11px] text-slate-500">
                        Already have an account?{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('login')}
                          className="cursor-pointer font-bold text-emerald-700 transition hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                        >
                          Sign in
                        </button>
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Lock className="h-3 w-3 text-emerald-600" />
                        bcrypt password hashing
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ShieldCheck className="h-3 w-3 text-emerald-600" />
                        Role-based access
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Globe2 className="h-3 w-3 text-emerald-600" />
                        Pan-India service
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-center text-[10px] leading-relaxed text-slate-500">
                  Already registered? {t('platform_name')} accounts work across every role-based workspace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
