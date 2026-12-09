import React from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Database,
  FileCheck2,
  FileText,
  Fingerprint,
  Globe2,
  Landmark,
  Languages,
  Lock,
  MapPin,
  QrCode,
  ScanLine,
  Search,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  UserPlus,
  UserRound,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PublicLayout, PublicView } from './public/PublicLayout';

interface LandingPageProps {
  onNavigate: (view: PublicView) => void;
}

const FEATURES = [
  {
    icon: ScanLine,
    title: 'AI-assisted OCR',
    description: 'Multimodal extraction of owner, survey, khata, area and boundary fields with per-field confidence scores.',
  },
  {
    icon: FileCheck2,
    title: 'Maker-checker verification',
    description: 'Low-confidence fields are reviewed, corrected and digitally signed by authorised revenue officers.',
  },
  {
    icon: QrCode,
    title: 'Tamper-proof QR seals',
    description: 'Every certified extract carries a SHA-256 digital seal that citizens and departments can verify instantly.',
  },
  {
    icon: MapPin,
    title: 'Cadastral GIS',
    description: 'Leaflet maps with parcel boundaries, GPS points and pan-India state, district and village geography.',
  },
  {
    icon: Search,
    title: 'Semantic search',
    description: 'Ask in natural language across 11 Indian languages and get structured search filters in return.',
  },
  {
    icon: ShieldCheck,
    title: 'Audit & governance',
    description: 'Immutable audit trails, dispute scoring, tamper reports and district-level performance dashboards.',
  },
];

const STEPS = [
  {
    icon: UploadCloud,
    title: 'Upload the deed',
    description: 'A scanned 7/12, Khatauni or RoR is uploaded as PDF, JPG or PNG.',
  },
  {
    icon: ScanLine,
    title: 'AI extracts fields',
    description: 'Gemini parses the document and scores confidence for every extracted field.',
  },
  {
    icon: FileCheck2,
    title: 'Officer verifies',
    description: 'A revenue officer reviews exceptions, corrects values and signs the record.',
  },
  {
    icon: BadgeCheck,
    title: 'Citizen accesses',
    description: 'The record is published with a QR seal for search, verification and download.',
  },
];

const ROLES = [
  {
    icon: Building2,
    title: 'Government Officer',
    description: 'Upload, OCR and process land records for your district.',
  },
  {
    icon: FileCheck2,
    title: 'Verification Officer',
    description: 'Review AI extraction and apply the final digital endorsement.',
  },
  {
    icon: Landmark,
    title: 'District Administrator',
    description: 'Monitor district KPIs, disputes, tamper reports and staff access.',
  },
  {
    icon: UserRound,
    title: 'Citizen',
    description: 'Search published records, verify QR seals and download certified extracts.',
    selfSignup: true,
  },
];

const STATS = [
  { value: '140+', label: 'Records in demo' },
  { value: '28 + 8', label: 'States & UTs' },
  { value: '11', label: 'Indian languages' },
  { value: '99.2%', label: 'AI OCR accuracy' },
];

const RECORD_ROWS = [
  { label: 'Khatedar', value: 'Anurudh Singh' },
  { label: 'Survey No.', value: '142/3B' },
  { label: 'Village', value: 'Trimbak, Nashik' },
  { label: 'Area', value: '2.40 hectares' },
];

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { t, supportedLanguages } = useLanguage();

  return (
    <PublicLayout currentView="landing" onNavigate={onNavigate} onSection={(id) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }}>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="cadastral-grid absolute inset-0" />
          <div className="absolute -left-32 -top-40 h-[36rem] w-[36rem] rounded-full bg-emerald-200/35 blur-3xl" />
          <div className="absolute right-[-10rem] top-16 h-[30rem] w-[30rem] rounded-full bg-amber-200/40 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20 min-[1000px]:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-landing-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-800 shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              Digital India · DILRMP 2.0
            </span>

            <h1 className="mt-6 max-w-xl font-display text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-slate-950 sm:text-[3.4rem] lg:text-[3.9rem]">
              Land records,
              <span className="mt-1 block bg-gradient-to-r from-[#14532d] via-emerald-700 to-teal-600 bg-clip-text text-transparent">
                without the runaround.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {t('citizen_hero_sub')}
            </p>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onNavigate('signup')}
                className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-950/25 transition hover:bg-[#0d3323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <UserPlus className="h-4 w-4 text-amber-300" />
                Create citizen account
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-line bg-paper/85 px-5 py-3 text-xs font-bold text-slate-800 shadow-sm backdrop-blur transition hover:border-emerald-300 hover:bg-white hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                Sign in to portal
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-[11px] text-slate-500">
              Government officers use their department-issued credentials. Citizen accounts are self-service.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                SHA-256 sealed
              </span>
              <span className="inline-flex items-center gap-1">
                <Globe2 className="h-3.5 w-3.5 text-emerald-600" />
                Pan-India coverage
              </span>
              <span className="inline-flex items-center gap-1">
                <Lock className="h-3.5 w-3.5 text-emerald-600" />
                Role-based access
              </span>
            </div>
          </div>

          {/* Record preview */}
          <div className="relative mx-auto w-full max-w-md animate-landing-up-delayed">
            <div aria-hidden="true" className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-emerald-300/40 via-amber-200/30 to-teal-200/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-paper shadow-[0_30px_90px_-32px_rgba(9,39,25,0.55)] ring-1 ring-slate-900/5">
              <div className="h-1.5 bg-gradient-to-r from-[#FF9933] via-amber-300 to-[#138808]" />
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">Record of Rights</p>
                    <h2 className="mt-0.5 text-base font-black text-slate-950">7/12 Extract</h2>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/80">
                  {RECORD_ROWS.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-3 px-3 py-2">
                      <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{row.label}</dt>
                      <dd className="truncate text-[11px] font-bold text-slate-900">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 p-2.5">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-emerald-200 bg-emerald-50">
                    <QrCode className="h-7 w-7 text-emerald-700" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-slate-800">Digitally sealed extract</p>
                    <p className="truncate font-mono text-[9px] text-slate-500">SHA-256 · 8f3a...c91d</p>
                  </div>
                  <BadgeCheck className="ml-auto h-5 w-5 shrink-0 text-emerald-600" />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 text-[9px] text-slate-500">
                  <span>Government of Maharashtra</span>
                  <span>Published · 12 Jan 2026</span>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 left-8 hidden animate-landing-float items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-2 text-[10px] font-bold text-emerald-800 shadow-lg sm:flex">
              <ScanLine className="h-3.5 w-3.5" />
              AI OCR 99.2%
            </div>
            <div className="absolute -right-5 bottom-16 hidden animate-landing-float items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-2 text-[10px] font-bold text-emerald-800 shadow-lg sm:flex [animation-delay:-3s]">
              <QrCode className="h-3.5 w-3.5" />
              QR verified
            </div>
            <div className="absolute -bottom-4 left-8 hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-700 shadow-lg sm:flex">
              <MapPin className="h-3.5 w-3.5 text-emerald-600" />
              Parcel mapped in GIS
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="relative -mt-8 mb-6 grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_18px_45px_-32px_rgba(9,39,25,0.45)] sm:grid-cols-4 sm:divide-y-0">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-5 py-5 text-center">
                <dd className="font-display text-2xl font-extrabold tracking-tight text-forest sm:text-[1.75rem]">{stat.value}</dd>
                <dt className="mt-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:text-[10px]">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Language strip */}
      <section className="border-b border-line bg-[#f1eee3]">
        <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-x-auto px-4 py-3.5 sm:px-6 lg:px-8">
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-600">
            <Languages className="h-3.5 w-3.5 text-emerald-700" />
            Available in
          </span>
          {supportedLanguages.map((language) => (
            <span key={language.code} className="shrink-0 rounded-full border border-line bg-paper px-2.5 py-1 text-[10.5px] font-semibold text-slate-600">
              {language.nativeName}
            </span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-24 border-b border-line bg-paper/60 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">Platform</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[2rem]">
              Everything between a scanned deed and a trusted record.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              A single workflow for ingestion, AI extraction, human verification, publication and citizen access.
            </p>
          </div>

          <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="group rounded-2xl border border-line bg-paper p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_18px_40px_-26px_rgba(9,39,25,0.45)]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 transition group-hover:bg-forest group-hover:text-amber-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-slate-900">{feature.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="relative scroll-mt-24 overflow-hidden bg-forest py-14 text-white sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="fine-grid absolute inset-0 opacity-60" />
          <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300">How it works</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-[2rem]">
              Four controlled steps from paper to published record.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/70">
              Automation accelerates the work; authorised officers remain accountable for the final record.
            </p>
          </div>

          <ol className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="relative rounded-2xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.08]">
                  <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-amber-300">STEP 0{index + 1}</span>
                  <span className="mt-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-amber-200 ring-1 ring-white/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 text-sm font-bold">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/65">{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="scroll-mt-24 border-b border-line bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">Role-based access</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[2rem]">
                One platform. Four focused workspaces.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Every role sees only the tools and records it needs. Officer accounts are provisioned by the district administrator.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-bold text-emerald-800 transition hover:text-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              Go to secure sign-in <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map((role) => {
              const Icon = role.icon;
              return (
                <div key={role.title} className="flex flex-col rounded-2xl border border-line bg-paper p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-slate-900">{role.title}</h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-500">{role.description}</p>
                  {role.selfSignup ? (
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('signup')}
                        className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold text-emerald-700 transition hover:text-emerald-900"
                      >
                        Create account <ArrowRight className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('login')}
                        className="cursor-pointer text-[10px] font-semibold text-slate-500 transition hover:text-slate-800"
                      >
                        Sign in
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate('login')}
                      className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 py-1.5 text-[11px] font-bold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
                    >
                      Sign in <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="scroll-mt-24 border-b border-line bg-paper/60 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">Security & governance</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[2rem]">
              Built for public trust, not just a demo.
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600">
              Land records are sensitive. The platform combines cryptographic seals, strict role boundaries and a permanent audit trail so every change can be traced.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Lock, title: 'JWT sessions', text: 'Short-lived access tokens with refresh rotation.' },
                { icon: Fingerprint, title: 'bcrypt hashing', text: 'Salted password hashes, never plaintext credentials.' },
                { icon: FileCheck2, title: 'Audit ledger', text: 'Logins, edits, approvals and publishes are recorded.' },
                { icon: Languages, title: 'Inclusive access', text: 'Citizen services available in 11 Indian languages.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="rounded-xl border border-line bg-paper p-3.5">
                    <span className="flex items-center gap-2 text-[11px] font-bold text-slate-900">
                      <Icon className="h-4 w-4 text-emerald-600" />
                      {item.title}
                    </span>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-slate-500">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-paper p-5 shadow-[0_22px_60px_-40px_rgba(9,39,25,0.5)]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">Security posture</p>
                  <p className="text-[10px] text-slate-500">Platform controls at a glance</p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                Active
              </span>
            </div>

            <dl className="mt-4 space-y-2.5">
              {[
                ['Session security', 'JWT + refresh tokens'],
                ['Password storage', 'bcrypt salted hashes'],
                ['Document integrity', 'SHA-256 QR seals'],
                ['Role enforcement', 'Server-side RBAC'],
                ['Record changes', 'Audit ledger'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2">
                  <dt className="text-[10.5px] font-medium text-slate-600">{label}</dt>
                  <dd className="inline-flex items-center gap-1 text-[10.5px] font-bold text-slate-900">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 text-center text-[9.5px] leading-relaxed text-slate-500">
              Demo deployment. Change default credentials and secrets before any real-world use.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-canvas px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="hero-mesh relative mx-auto max-w-7xl overflow-hidden rounded-3xl px-6 py-12 text-center text-white shadow-2xl shadow-emerald-950/25 sm:px-10 sm:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="fine-grid absolute inset-0 opacity-50" />
          </div>
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-100">
              <Database className="h-3.5 w-3.5 text-amber-300" />
              Start with a verified record
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-[2rem]">
              Your land records should be easier to reach.
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-emerald-100/85">
              Create a citizen account to search published records, verify QR seals and download certified extracts — or sign in to an officer workspace.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate('signup')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#14532d] shadow-lg transition hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-900"
              >
                <UserPlus className="h-4 w-4" />
                Create citizen account
              </button>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-5 py-2.5 text-xs font-bold text-white backdrop-blur transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-900"
              >
                Officer sign-in
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-[10px] text-emerald-200/70">No Aadhaar or DigiLocker is required for this demonstration.</p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
