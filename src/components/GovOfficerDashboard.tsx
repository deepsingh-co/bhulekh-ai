import React from 'react';
import { LandRecord, User } from '../types';
import {
  UploadCloud,
  Cpu,
  CheckCircle2,
  Clock,
  FileText,
  TrendingUp,
  FileCheck2,
  ArrowRight,
  MapPin,
  Building2,
  ShieldCheck,
} from 'lucide-react';

interface GovOfficerDashboardProps {
  user?: User;
  records: LandRecord[];
  onNavigateTab: (tab: any) => void;
  onSelectRecord: (record: LandRecord) => void;
  onStartUpload?: () => void;
  onProcessRecord: (id: string) => void;
}

const statusStyles: Record<string, string> = {
  Published: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  Verified: 'border-blue-200 bg-blue-50 text-blue-800',
  'Pending Verification': 'border-amber-200 bg-amber-50 text-amber-800',
  Processing: 'border-violet-200 bg-violet-50 text-violet-800',
  Uploaded: 'border-line bg-canvas text-slate-600',
  Rejected: 'border-red-200 bg-red-50 text-red-700',
};

const statusClass = (status: string) =>
  statusStyles[status] || 'border-line bg-canvas text-slate-600';

export const GovOfficerDashboard: React.FC<GovOfficerDashboardProps> = ({
  user,
  records,
  onNavigateTab,
  onSelectRecord,
  onStartUpload,
  onProcessRecord,
}) => {
  const handleUploadClick = onStartUpload || (() => onNavigateTab('upload_record'));
  const officerName = user?.name || 'Rajesh Sharma';
  const officerDesignation = user?.designation || 'Sub-Divisional Revenue Officer';
  const districtName = user?.district || 'Nashik';
  const uploadedToday = records.filter(r => r.uploadDate === '2026-09-18' || r.uploadDate?.includes('2026')).length;
  const processingQueue = records.filter(r => r.status === 'Uploaded' || r.status === 'Processing').length;
  const pendingVerification = records.filter(r => r.status === 'Pending Verification').length;
  const aiSuccessRate = 96.4;

  const metrics = [
    {
      label: 'Records Uploaded Today',
      value: uploadedToday,
      note: '+18% vs weekly average',
      noteClass: 'text-emerald-700 font-semibold',
      icon: UploadCloud,
      iconClass: 'bg-blue-50 text-blue-700 ring-blue-100',
      barClass: 'bg-blue-500',
      barWidth: '68%',
    },
    {
      label: 'Processing Queue (OCR)',
      value: processingQueue,
      note: 'Sarvam Vision OCR + Groq pipeline',
      noteClass: 'text-slate-500',
      icon: Cpu,
      iconClass: 'bg-amber-50 text-amber-700 ring-amber-100',
      barClass: 'bg-amber-500',
      barWidth: `${Math.min(100, processingQueue * 10)}%`,
    },
    {
      label: 'AI Success Rate',
      value: `${aiSuccessRate}%`,
      note: 'Above 95% confidence threshold',
      noteClass: 'text-slate-500',
      icon: CheckCircle2,
      iconClass: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
      barClass: 'bg-emerald-500',
      barWidth: `${aiSuccessRate}%`,
    },
    {
      label: 'Pending Verification',
      value: pendingVerification,
      note: 'Awaiting officer endorsement',
      noteClass: 'text-slate-500',
      icon: Clock,
      iconClass: 'bg-violet-50 text-violet-700 ring-violet-100',
      barClass: 'bg-violet-500',
      barWidth: `${Math.min(100, pendingVerification * 4)}%`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Workstation Hero */}
      <section className="hero-mesh relative overflow-hidden rounded-2xl border border-emerald-950/30 px-5 py-5 text-white shadow-[0_24px_60px_-40px_rgba(9,39,25,0.8)] sm:px-6 sm:py-6">
        <div aria-hidden="true" className="fine-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Government Officer Workstation
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-[1.85rem]">
              Welcome, {officerName}
            </h2>
            <p className="mt-1 text-xs text-emerald-100/65">{officerDesignation}</p>
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold text-emerald-50/80">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.07] px-2.5 py-1">
                <MapPin className="h-3 w-3 text-amber-300" />
                {districtName} District
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.07] px-2.5 py-1">
                <Building2 className="h-3 w-3 text-amber-300" />
                Revenue Department
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-emerald-200">
                <ShieldCheck className="h-3 w-3" />
                Secure session
              </span>
            </div>
          </div>

          <div className="grid w-full shrink-0 grid-cols-1 gap-2 min-[480px]:grid-cols-2 lg:flex lg:w-auto lg:items-center">
            <button
              type="button"
              onClick={() => onNavigateTab('processing_status')}
              className="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-900"
            >
              <Cpu className="h-4 w-4 shrink-0 text-amber-300" />
              Track AI Processing ({processingQueue})
            </button>
            <button
              type="button"
              onClick={handleUploadClick}
              className="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#f6f3ea] px-4 text-xs font-bold text-forest shadow-lg shadow-emerald-950/30 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-900"
            >
              <UploadCloud className="h-4 w-4 shrink-0" />
              Upload New Land Record
            </button>
          </div>
        </div>
      </section>

      {/* KPI Widgets */}
      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <article key={metric.label} className="paper-card rounded-2xl p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                    {metric.label}
                  </p>
                  <p className="mt-2 font-display text-[1.7rem] font-extrabold leading-none text-slate-950">
                    {metric.value}
                  </p>
                </div>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${metric.iconClass}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className={`mt-3 text-[11px] ${metric.noteClass}`}>{metric.note}</p>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full ${metric.barClass}`} style={{ width: metric.barWidth }} />
              </div>
            </article>
          );
        })}
      </section>

      {/* SOP Notice */}
      <section className="flex flex-col gap-3 rounded-2xl border border-line bg-[#f1eee3] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest text-amber-300 shadow-sm">
            <FileCheck2 className="h-5 w-5" />
          </span>
          <div>
            <h4 className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-forest">
              Standard Operating Procedure (SOP)
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Government Officers are authorised to upload scanned deeds (PDF/PNG/JPG), review OCR status, and submit for verification. Legal endorsement is granted by a gazetted Verification Officer.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigateTab('upload_record')}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-lg px-1 py-1 text-[11px] font-bold text-emerald-800 transition hover:text-emerald-950 sm:self-auto"
        >
          View upload guidelines
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </section>

      {/* Recent Uploads */}
      <section className="paper-card overflow-hidden rounded-2xl">
        <div className="flex flex-col justify-between gap-2 border-b border-line px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-base font-extrabold text-slate-950">Recent Land Record Uploads</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Track the ingestion lifecycle from scanned document to structured extraction.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('submitted_records')}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-emerald-800 transition hover:text-emerald-950"
          >
            View all uploaded records ({records.length})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile Recent Uploads Cards */}
        <div className="divide-y divide-line/80 md:hidden">
          {records.slice(0, 5).map((record) => {
            const isNeedsProcessing = record.status === 'Uploaded';
            return (
              <div key={record.id} className="space-y-3 bg-paper p-4 transition hover:bg-emerald-50/20">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono text-sm font-bold text-slate-900">{record.id}</div>
                    <div className="text-[11px] text-slate-500">
                      Survey: {record.surveyNumber} · Khata: {record.khataNumber}
                    </div>
                  </div>
                  <span className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusClass(record.status)}`}>
                    {record.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 rounded-xl border border-line/80 bg-canvas/70 p-2.5 text-xs">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Owner</span>
                    <span className="mt-0.5 block truncate font-semibold text-slate-900">{record.ownerName}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Location</span>
                    <span className="mt-0.5 block truncate font-medium text-slate-800">
                      {record.village}, {record.district}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">File</span>
                    <span className="mt-0.5 block truncate text-[11px] font-medium text-slate-800">{record.documentName}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Confidence</span>
                    <span
                      className={`mt-0.5 block font-bold ${
                        record.overallConfidence >= 95
                          ? 'text-emerald-700'
                          : record.overallConfidence >= 70
                          ? 'text-amber-700'
                          : record.overallConfidence > 0
                          ? 'text-red-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {record.overallConfidence > 0 ? `${record.overallConfidence}%` : 'Pending OCR'}
                    </span>
                  </div>
                </div>

                <div className="pt-0.5">
                  {isNeedsProcessing ? (
                    <button
                      onClick={() => onProcessRecord(record.id)}
                      className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-forest py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#0d3323]"
                    >
                      <Cpu className="h-4 w-4 text-amber-300" />
                      Run AI OCR Extraction
                    </button>
                  ) : (
                    <button
                      onClick={() => onSelectRecord(record)}
                      className="w-full cursor-pointer rounded-lg border border-line bg-paper py-2 text-xs font-semibold text-slate-700 transition hover:bg-canvas"
                    >
                      View Record Details
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-line bg-[#f4f1e7] text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Record ID & Survey</th>
                <th className="px-4 py-3">Owner & Location</th>
                <th className="px-4 py-3">Document File</th>
                <th className="px-4 py-3">AI Confidence</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/80">
              {records.slice(0, 5).map((record) => {
                const isNeedsProcessing = record.status === 'Uploaded';
                return (
                  <tr key={record.id} className="transition hover:bg-emerald-50/25">
                    <td className="px-4 py-3.5">
                      <div className="font-mono font-bold text-slate-900">{record.id}</div>
                      <div className="mt-0.5 text-[11px] text-slate-500">Survey: {record.surveyNumber} · Khata: {record.khataNumber}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-slate-900">{record.ownerName}</div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{record.village}, {record.taluka}, {record.district}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <FileText className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span className="max-w-[150px] truncate">{record.documentName}</span>
                      </div>
                      <div className="mt-0.5 text-[10px] text-slate-400">{record.fileSize} · {record.documentType}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      {record.overallConfidence > 0 ? (
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className={`font-bold ${
                              record.overallConfidence >= 95
                                ? 'text-emerald-700'
                                : record.overallConfidence >= 70
                                ? 'text-amber-700'
                                : 'text-red-700'
                            }`}>
                              {record.overallConfidence}%
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {record.overallConfidence >= 95 ? 'Verified' : record.overallConfidence >= 70 ? 'Review' : 'Manual'}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${
                                record.overallConfidence >= 95 ? 'bg-emerald-500' : record.overallConfidence >= 70 ? 'bg-amber-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${record.overallConfidence}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <span className="font-mono text-[11px] text-slate-400">Pending OCR</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${statusClass(record.status)}`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {isNeedsProcessing ? (
                          <button
                            onClick={() => onProcessRecord(record.id)}
                            className="flex items-center gap-1 rounded-lg bg-forest px-2.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0d3323]"
                          >
                            <Cpu className="h-3.5 w-3.5 text-amber-300" />
                            Run AI OCR
                          </button>
                        ) : (
                          <button
                            onClick={() => onSelectRecord(record)}
                            className="rounded-lg border border-line bg-paper px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-canvas"
                          >
                            View Details
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
