import React, { useState } from 'react';
import { LandRecord, User } from '../types';
import {
  FileSignature,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Search,
  ShieldCheck,
} from 'lucide-react';

interface VerificationOfficerDashboardProps {
  user?: User;
  records: LandRecord[];
  onOpenVerificationModal?: (record: LandRecord) => void;
  onStartVerification?: (record: LandRecord) => void;
  onOpenRecordDetail?: (record: LandRecord) => void;
  onSelectRecord?: (record: LandRecord) => void;
  onNavigateTab?: (tab: any) => void;
}

const statusChip = (status: string) => {
  if (status === 'Published') return 'border-emerald-200 bg-emerald-50 text-emerald-800';
  if (status === 'Verified') return 'border-blue-200 bg-blue-50 text-blue-800';
  if (status === 'Pending Verification') return 'border-amber-200 bg-amber-50 text-amber-800';
  if (status === 'Rejected') return 'border-red-200 bg-red-50 text-red-700';
  return 'border-line bg-canvas text-slate-600';
};

export const VerificationOfficerDashboard: React.FC<VerificationOfficerDashboardProps> = ({
  user,
  records,
  onOpenVerificationModal,
  onStartVerification,
  onOpenRecordDetail,
  onSelectRecord,
}) => {
  const handleVerify = onStartVerification || onOpenVerificationModal || (() => {});
  const handleDetail = onSelectRecord || onOpenRecordDetail || (() => {});
  const officerName = user?.name || 'Dr. Sunita Kulkarni';
  const officerDesignation = user?.designation || 'Verification Officer (Gazetted)';
  const districtName = user?.district || 'Nashik';
  const [districtFilter, setDistrictFilter] = useState('All');
  const [villageFilter, setVillageFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('Pending Verification');
  const [confidenceFilter, setConfidenceFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // 5 Required Dashboard Widgets:
  // - Pending Reviews
  // - High Risk Records
  // - Average Confidence
  // - Approved Today
  // - Rejected Today
  const pendingReviews = records.filter(r => r.status === 'Pending Verification').length;
  const highRiskRecords = records.filter(r => r.disputeRiskLevel === 'High').length;
  const validRecords = records.filter(r => r.overallConfidence > 0);
  const avgConfidence = validRecords.length
    ? Math.round((validRecords.reduce((sum, r) => sum + r.overallConfidence, 0) / validRecords.length) * 10) / 10
    : 92.4;
  const approvedToday = records.filter(r => r.status === 'Published' || r.status === 'Verified').length;
  const rejectedToday = records.filter(r => r.status === 'Rejected').length;

  // Filter verification table
  const filteredRecords = records.filter(r => {
    if (districtFilter !== 'All' && r.district.toLowerCase() !== districtFilter.toLowerCase()) return false;
    if (villageFilter !== 'All' && r.village.toLowerCase() !== villageFilter.toLowerCase()) return false;
    if (statusFilter !== 'All' && r.status !== statusFilter) return false;
    if (confidenceFilter === 'High (>95%)' && r.overallConfidence < 95) return false;
    if (confidenceFilter === 'Medium (70-95%)' && (r.overallConfidence < 70 || r.overallConfidence >= 95)) return false;
    if (confidenceFilter === 'Low (<70%)' && r.overallConfidence >= 70) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match =
        r.surveyNumber.toLowerCase().includes(q) ||
        r.ownerName.toLowerCase().includes(q) ||
        r.village.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const widgets = [
    {
      label: 'Pending Reviews',
      value: pendingReviews,
      note: 'Requires verification',
      icon: FileSignature,
      valueClass: 'text-amber-700',
      iconClass: 'bg-amber-50 text-amber-700 ring-amber-100',
    },
    {
      label: 'High Risk Records',
      value: highRiskRecords,
      note: 'Disputes / low confidence',
      icon: AlertTriangle,
      valueClass: 'text-red-700',
      iconClass: 'bg-red-50 text-red-700 ring-red-100',
    },
    {
      label: 'Average Confidence',
      value: `${avgConfidence}%`,
      note: 'AI OCR accuracy score',
      icon: TrendingUp,
      valueClass: 'text-emerald-700',
      iconClass: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    },
    {
      label: 'Approved Today',
      value: approvedToday,
      note: 'Published to citizen portal',
      icon: CheckCircle2,
      valueClass: 'text-blue-700',
      iconClass: 'bg-blue-50 text-blue-700 ring-blue-100',
    },
    {
      label: 'Rejected Today',
      value: rejectedToday,
      note: 'Discrepancy returned',
      icon: XCircle,
      valueClass: 'text-slate-900',
      iconClass: 'bg-canvas text-slate-700 ring-line',
    },
  ];

  const selectClass =
    'w-full rounded-lg border border-line bg-canvas/70 px-2 py-1.5 text-xs text-slate-800 transition hover:bg-paper focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15';

  return (
    <div className="space-y-6">
      {/* Officer Header */}
      <section className="paper-card flex flex-col justify-between gap-4 rounded-2xl p-5 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-700">
              Gazetted Verification Officer Console
            </span>
          </div>
          <h2 className="mt-1.5 font-display text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">
            {officerName} <span className="text-slate-400">·</span> {officerDesignation}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            District: <span className="font-semibold text-slate-700">{districtName}</span> · Authority: Digital Signature Endorsement & Cadastral Validation
          </p>
        </div>

        <div className="flex w-full items-start gap-2 rounded-xl border border-amber-200 bg-[#fbf3df] px-3 py-2.5 text-xs text-amber-900 sm:w-auto">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <strong>Human-in-the-Loop Active:</strong> Records with &lt;95% confidence mandate officer endorsement.
          </span>
        </div>
      </section>

      {/* 5 Required Widgets */}
      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
        {widgets.map((widget) => {
          const Icon = widget.icon;
          return (
            <article key={widget.label} className="paper-card rounded-2xl p-4">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                  {widget.label}
                </span>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ring-1 ${widget.iconClass}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className={`mt-2 font-display text-[1.7rem] font-extrabold leading-none ${widget.valueClass}`}>
                {widget.value}
              </div>
              <div className="mt-2 text-[11px] text-slate-500">{widget.note}</div>
            </article>
          );
        })}
      </section>

      {/* Verification Queue Section with Filters & Table */}
      <section className="paper-card overflow-hidden rounded-2xl">
        <div className="border-b border-line bg-[#f4f1e7]/60 p-4">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div>
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-slate-950">
                Verification Queue
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                  {filteredRecords.length} records
                </span>
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Examine original archival deeds, inspect raw Sarvam OCR output, and review editable extracted fields.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search survey, owner, ID..."
                className="w-full rounded-lg border border-line bg-paper py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>
          </div>

          {/* Filters Bar */}
          <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-line pt-3 text-xs sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={selectClass}
              >
                <option value="All">All Statuses</option>
                <option value="Pending Verification">Pending Verification</option>
                <option value="Verified">Verified</option>
                <option value="Published">Published</option>
                <option value="Rejected">Rejected</option>
                <option value="Correction Required">Correction Required</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">District</label>
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className={selectClass}
              >
                <option value="All">All Districts</option>
                <option value="Nashik">Nashik</option>
                <option value="Pune">Pune</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">Village</label>
              <select
                value={villageFilter}
                onChange={(e) => setVillageFilter(e.target.value)}
                className={selectClass}
              >
                <option value="All">All Villages</option>
                <option value="Trimbak">Trimbak</option>
                <option value="Deolali">Deolali</option>
                <option value="Igatpuri">Igatpuri</option>
                <option value="Baramati">Baramati</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">Confidence Score</label>
              <select
                value={confidenceFilter}
                onChange={(e) => setConfidenceFilter(e.target.value)}
                className={selectClass}
              >
                <option value="All">All Confidence</option>
                <option value="High (>95%)">High (&gt;95% Verified)</option>
                <option value="Medium (70-95%)">Medium (70-95% Review)</option>
                <option value="Low (<70%)">Low (&lt;70% Red Flag)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Verification Cards */}
        <div className="divide-y divide-line/70 md:hidden">
          {filteredRecords.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              No records match active filters in verification queue.
            </div>
          ) : (
            filteredRecords.map((record) => {
              const isPending = record.status === 'Pending Verification';
              return (
                <div key={record.id} className="space-y-3 bg-paper p-4 transition hover:bg-emerald-50/20">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        Survey No. {record.surveyNumber}
                      </div>
                      <div className="font-mono text-[11px] text-slate-500">
                        {record.id}
                      </div>
                    </div>
                    <span className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusChip(record.status)}`}>
                      {record.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-line/80 bg-canvas/60 p-2.5 text-xs">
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
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">AI Confidence</span>
                      <span
                        className={`mt-0.5 block font-bold ${
                          record.overallConfidence >= 95
                            ? 'text-emerald-700'
                            : record.overallConfidence >= 70
                            ? 'text-amber-700'
                            : 'text-red-700'
                        }`}
                      >
                        {record.overallConfidence}%
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">Uploaded</span>
                      <span className="mt-0.5 block font-mono text-[11px] text-slate-600">{record.uploadDate}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-0.5">
                    {isPending ? (
                      <button
                        onClick={() => handleVerify(record)}
                        className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-forest py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#0d3323]"
                      >
                        <FileSignature className="h-4 w-4 text-amber-300" />
                        Review & Verify Record
                      </button>
                    ) : (
                      <button
                        onClick={() => handleDetail(record)}
                        className="w-full cursor-pointer rounded-lg border border-line bg-paper py-2 text-center text-xs font-semibold text-slate-700 transition hover:bg-canvas"
                      >
                        View Record Dossier
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Required Table Columns (>= md screens) */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-line bg-[#f4f1e7] text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Survey Number</th>
                <th className="px-4 py-3">Village & Taluka</th>
                <th className="px-4 py-3">Owner Name</th>
                <th className="px-4 py-3">Confidence</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Assigned Officer</th>
                <th className="px-4 py-3">Upload Date</th>
                <th className="px-4 py-3 text-right">Verification Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/70">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No records match the active filters in verification queue.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => {
                  const isPending = record.status === 'Pending Verification';
                  return (
                    <tr key={record.id} className="transition hover:bg-emerald-50/25">
                      <td className="px-4 py-3.5 font-mono font-bold text-slate-900">
                        {record.surveyNumber}
                        <div className="font-sans text-[10px] font-normal text-slate-400">
                          {record.id}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-semibold text-slate-800">{record.village}</div>
                        <div className="text-[11px] text-slate-500">{record.taluka}, {record.district}</div>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-slate-900">
                        {record.ownerName}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`font-bold ${
                              record.overallConfidence >= 95
                                ? 'text-emerald-700'
                                : record.overallConfidence >= 70
                                ? 'text-amber-700'
                                : 'text-red-700'
                            }`}
                          >
                            {record.overallConfidence}%
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.2 text-[9px] font-semibold ${
                              record.overallConfidence >= 95
                                ? 'bg-emerald-100 text-emerald-800'
                                : record.overallConfidence >= 70
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {record.overallConfidence >= 95
                              ? 'Green'
                              : record.overallConfidence >= 70
                              ? 'Yellow'
                              : 'Red Flag'}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${statusChip(record.status)}`}>
                          {record.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {record.assignedOfficerName || 'Senior Tehsildar'}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[11px] text-slate-500">
                        {record.uploadDate}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {isPending ? (
                            <button
                              onClick={() => handleVerify(record)}
                              className="flex cursor-pointer items-center gap-1 rounded-lg bg-forest px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0d3323]"
                            >
                              <FileSignature className="h-3.5 w-3.5 text-amber-300" />
                              Review & Verify
                            </button>
                          ) : (
                            <button
                              onClick={() => handleDetail(record)}
                              className="cursor-pointer rounded-lg border border-line bg-paper px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-canvas"
                            >
                              View Record
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
