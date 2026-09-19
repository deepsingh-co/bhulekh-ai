import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelectorModal } from './LanguageSelectorModal';
import { Building2, Shield, Lock, Mail, KeyRound, ArrowRight, CheckCircle2, Globe2, Languages, AlertCircle } from 'lucide-react';
import { loginUser } from '../services/api';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
}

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

  const rolePresets: { role: UserRole; name: string; email: string; labelKey: string; badgeColor: string }[] = [
    {
      role: 'GOVERNMENT_OFFICER',
      name: 'Rajesh Sharma',
      email: 'rajesh.sharma@bhulekh.gov.in',
      labelKey: 'role_gov_officer',
      badgeColor: 'border-blue-300 text-blue-700 bg-blue-50'
    },
    {
      role: 'VERIFICATION_OFFICER',
      name: 'Dr. Sunita Kulkarni',
      email: 'sunita.kulkarni@bhulekh.gov.in',
      labelKey: 'role_ver_officer',
      badgeColor: 'border-amber-300 text-amber-700 bg-amber-50'
    },
    {
      role: 'DISTRICT_ADMIN',
      name: 'Vikramaditya Patil, IAS',
      email: 'dm.nashik@maharashtra.gov.in',
      labelKey: 'role_dist_admin',
      badgeColor: 'border-emerald-300 text-emerald-700 bg-emerald-50'
    },
    {
      role: 'CITIZEN',
      name: 'Anurudh Singh',
      email: 'anurudh.singh@gmail.com',
      labelKey: 'role_citizen',
      badgeColor: 'border-purple-300 text-purple-700 bg-purple-50'
    }
  ];

  const handleRoleSelect = (preset: typeof rolePresets[0]) => {
    setSelectedRole(preset.role);
    setEmail(preset.email);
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
        body: JSON.stringify({ email })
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
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between">
      {/* Government Tricolor Top Ribbon */}
      <div className="h-1.5 w-full flex">
        <div className="h-full w-1/3 bg-[#FF9933]"></div>
        <div className="h-full w-1/3 bg-white"></div>
        <div className="h-full w-1/3 bg-[#138808]"></div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#166534] text-white flex items-center justify-center font-bold">
            <Building2 className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <div className="text-base font-bold text-slate-900 leading-tight">
              {t('gov_india')}
            </div>
            <div className="text-xs text-slate-500">
              {t('department')}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-600">
          {/* Language trigger button */}
          <button
            onClick={() => setIsLangModalOpen(true)}
            className="flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 px-3 py-1.5 rounded-md font-semibold transition"
          >
            <Languages className="w-4 h-4 text-emerald-700" />
            <span>{languageOption.flag}</span>
            <span>{languageOption.nativeName}</span>
          </button>

          <span className="hidden sm:flex items-center gap-1">
            <Shield className="w-4 h-4 text-emerald-600" />
            256-Bit SSL Encrypted
          </span>
          <span className="hidden sm:inline text-slate-300">|</span>
          <span className="hidden sm:inline font-mono text-slate-700 font-medium">SIH 2026</span>
        </div>
      </header>

      {/* Main Login Card Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-6">
        <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-md overflow-hidden">
          {/* Card Top Title Banner */}
          <div className="bg-slate-900 text-white p-5 text-center">
            <div className="inline-flex items-center gap-2 bg-slate-800/90 border border-slate-700 px-3 py-1 rounded-full text-xs text-amber-300 mb-2 font-mono">
              <span>National Single Sign-On (NSSO) Portal</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight">
              {t('platform_name')} — Single Sign-On Gateway
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-lg mx-auto">
              Select your assigned administrative or public role to access your dedicated dashboard.
            </p>
          </div>

          <div className="p-6">
            {/* Multilingual Selection Bar for pan-India accessibility */}
            <div className="mb-5 p-3 bg-emerald-50/60 rounded-lg border border-emerald-200/80">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-emerald-700" />
                  {t('select_language')} / भाषा निवडा
                </span>
                <button
                  onClick={() => setIsLangModalOpen(true)}
                  className="text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 underline"
                >
                  All 11 Languages &rarr;
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {supportedLanguages.slice(0, 7).map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                      currentLanguage === lang.code
                        ? 'bg-[#166534] text-white font-bold shadow-2xs'
                        : 'bg-white text-slate-700 hover:bg-emerald-100/60 border border-slate-200'
                    }`}
                  >
                    {lang.nativeName}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Demo Role Selection Buttons */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                1. Select User Role (4 Independent Dashboards)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {rolePresets.map((preset) => {
                  const isSelected = selectedRole === preset.role;
                  return (
                    <button
                      key={preset.role}
                      type="button"
                      onClick={() => handleRoleSelect(preset)}
                      className={`text-left p-3 rounded-lg border text-xs transition relative ${
                        isSelected
                          ? 'border-[#166534] bg-emerald-50/50 shadow-2xs'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{preset.name}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-[#166534]" />}
                      </div>
                      <div className="text-[11px] text-slate-600 mt-0.5">{t(preset.labelKey)}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-1">{preset.email}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Login Form */}
            {!showForgotPassword ? (
              <form onSubmit={handleStandardLogin} className="space-y-4">
                {loginError && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Authentication Failed</p>
                      <p className="text-[11px] text-red-700 mt-0.5">{loginError}</p>
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Registered Email / Employee ID
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-md focus:outline-hidden focus:ring-2 focus:ring-[#166534] focus:border-transparent font-medium text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-slate-700">Password</label>
                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(true)}
                      className="text-xs text-[#2563EB] hover:underline font-medium"
                    >
                      Forgot password / OTP reset?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-md focus:outline-hidden focus:ring-2 focus:ring-[#166534] focus:border-transparent font-mono text-slate-900"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#166534] hover:bg-[#14532d] text-white py-2.5 px-4 rounded-md text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition"
                  >
                    {isLoading ? 'Authenticating...' : `Enter ${selectedRole.replace('_', ' ')} Dashboard`}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              /* OTP Reset Flow */
              <div className="space-y-4 border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <KeyRound className="w-4 h-4 text-amber-600" />
                    Reset Password via Aadhaar / Mobile OTP
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(false)}
                    className="text-xs text-slate-500 hover:text-slate-800"
                  >
                    Back to password login
                  </button>
                </div>

                {!otpStep ? (
                  <div>
                    <p className="text-xs text-slate-600 mb-3">
                      We will transmit a 6-digit verification code to the registered mobile linked with {email}.
                    </p>
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={isLoading}
                      className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold py-2 px-4 rounded-md transition"
                    >
                      {isLoading ? 'Sending...' : 'Send Demonstration OTP (123456)'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-800 font-medium">
                      {otpMessage}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Enter 6-Digit OTP
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="123456"
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md font-mono text-center tracking-widest text-lg font-bold"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleVerifyOtpAndLogin}
                      className="w-full bg-[#166534] hover:bg-[#14532d] text-white py-2 text-xs font-bold rounded-md transition"
                    >
                      Verify & Access Dashboard
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-4 px-6 text-center border-t border-slate-800">
        <p>National Portal of India — Land Record Digitization Framework under DILRMP 2.0</p>
        <p className="text-[11px] text-slate-500 mt-0.5">
          Government of India • Ministry of Rural Development • Powered by Bhulekh AI
        </p>
      </footer>

      <LanguageSelectorModal
        isOpen={isLangModalOpen}
        onClose={() => setIsLangModalOpen(false)}
      />
    </div>
  );
};
