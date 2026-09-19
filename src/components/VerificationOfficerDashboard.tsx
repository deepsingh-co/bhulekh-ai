import React, { useState } from 'react';
import { LandRecord, User } from '../types';
import {
  FileSignature,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Filter,
  Search,
  ArrowUpDown,
  ExternalLink,
  ShieldCheck,
  RotateCcw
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

export const VerificationOfficerDashboard: React.FC<VerificationOfficerDashboardProps> = ({
  user,
  records,
  onOpenVerificationModal,
  onStartVerification,
  onOpenRecordDetail,
  onSelectRecord,
  onNavigateTab,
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

  return (
    <div className="space-y-6">
      {/* Officer Header */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Gazetted Verification Officer Console
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
            {officerName} • {officerDesignation}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            District: <span className="font-semibold text-slate-700">{districtName}</span> • Authority: Digital Signature Endorsement & Cadastral Validation
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-amber-50 border border-amber-200 text-amber-900 px-3 py-2 rounded-lg w-full sm:w-auto">
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Human-in-the-Loop Active:</strong> Records with &lt;95% confidence mandate officer endorsement.
          </span>
        </div>
      </div>

      {/* 5 Required Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pending Reviews</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <FileSignature className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-amber-700">{pendingReviews}</div>
          <div className="mt-1 text-[11px] text-slate-500">Requires verification</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">High Risk Records</span>
            <div className="w-8 h-8 rounded-lg bg-red-50 text-red-700 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-red-700">{highRiskRecords}</div>
          <div className="mt-1 text-[11px] text-red-600 font-medium">Disputes / Low Conf</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Average Confidence</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-emerald-700">{avgConfidence}%</div>
          <div className="mt-1 text-[11px] text-slate-500">AI OCR accuracy score</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Approved Today</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-blue-700">{approvedToday}</div>
          <div className="mt-1 text-[11px] text-slate-500">Published to citizen portal</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Rejected Today</span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
              <XCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{rejectedToday}</div>
          <div className="mt-1 text-[11px] text-slate-500">Discrepancy returned</div>
        </div>
      </div>

      {/* Verification Queue Section with Filters & Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/50">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                Verification Queue
                <span className="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded-full font-bold">
                  {filteredRecords.length} Records
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Examine original archival deeds, inspect raw Sarvam OCR output, and review editable extracted fields.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search survey, owner, ID..."
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#166534] bg-white text-slate-900"
              />
            </div>
          </div>

          {/* Filters Bar: District, Village, Confidence, Pending, Approved, Rejected */}
          <div className="mt-3 pt-3 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full py-1 px-2 border border-slate-300 rounded text-xs text-slate-800 bg-white"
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
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">District</label>
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="w-full py-1 px-2 border border-slate-300 rounded text-xs text-slate-800 bg-white"
              >
                <option value="All">All Districts</option>
                <option value="Nashik">Nashik</option>
                <option value="Pune">Pune</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">Village</label>
              <select
                value={villageFilter}
                onChange={(e) => setVillageFilter(e.target.value)}
                className="w-full py-1 px-2 border border-slate-300 rounded text-xs text-slate-800 bg-white"
              >
                <option value="All">All Villages</option>
                <option value="Trimbak">Trimbak</option>
                <option value="Deolali">Deolali</option>
                <option value="Igatpuri">Igatpuri</option>
                <option value="Baramati">Baramati</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">Confidence Score</label>
              <select
                value={confidenceFilter}
                onChange={(e) => setConfidenceFilter(e.target.value)}
                className="w-full py-1 px-2 border border-slate-300 rounded text-xs text-slate-800 bg-white"
              >
                <option value="All">All Confidence</option>
                <option value="High (>95%)">High (&gt;95% Verified)</option>
                <option value="Medium (70-95%)">Medium (70-95% Review)</option>
                <option value="Low (<70%)">Low (&lt;70% Red Flag)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Verification Cards (< md screens) */}
        <div className="md:hidden divide-y divide-slate-100">
          {filteredRecords.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              No records match active filters in verification queue.
            </div>
          ) : (
            filteredRecords.map((record) => {
              const isPending = record.status === 'Pending Verification';
              return (
                <div key={record.id} className="p-4 space-y-3 bg-white hover:bg-amber-50/20 transition">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-slate-900 text-sm">
                        Survey No. {record.surveyNumber}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {record.id}
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                        record.status === 'Published'
                          ? 'bg-emerald-100 text-emerald-800'
                          : record.status === 'Verified'
                          ? 'bg-blue-100 text-blue-800'
                          : record.status === 'Pending Verification'
                          ? 'bg-amber-100 text-amber-800'
                          : record.status === 'Rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {record.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200/70">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Owner:</span>
                      <span className="font-semibold text-slate-900 truncate block">{record.ownerName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Location:</span>
                      <span className="font-medium text-slate-800 truncate block">
                        {record.village}, {record.district}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">AI Confidence:</span>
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
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Uploaded:</span>
                      <span className="text-slate-600 font-mono text-[11px]">{record.uploadDate}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    {isPending ? (
                      <button
                        onClick={() => handleVerify(record)}
                        className="w-full py-2 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded-md transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <FileSignature className="w-4 h-4" />
                        Review & Verify Record
                      </button>
                    ) : (
                      <button
                        onClick={() => handleDetail(record)}
                        className="w-full py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded transition cursor-pointer text-center"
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

        {/* Required Table Columns (>= md screens): Survey Number, Village, Confidence, Status, Assigned Officer, Upload Date */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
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
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-slate-400">
                    No records match the active filters in verification queue.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => {
                  const isPending = record.status === 'Pending Verification';
                  return (
                    <tr key={record.id} className="hover:bg-amber-50/30 transition">
                      <td className="px-4 py-3 font-mono font-bold text-slate-900">
                        {record.surveyNumber}
                        <div className="text-[10px] text-slate-400 font-normal font-sans">
                          {record.id}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-800">{record.village}</div>
                        <div className="text-[11px] text-slate-500">{record.taluka}, {record.district}</div>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {record.ownerName}
                      </td>
                      <td className="px-4 py-3">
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
                            className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${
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
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${
                            record.status === 'Published'
                              ? 'bg-emerald-100 text-emerald-800'
                              : record.status === 'Verified'
                              ? 'bg-blue-100 text-blue-800'
                              : record.status === 'Pending Verification'
                              ? 'bg-amber-100 text-amber-800 font-bold'
                              : record.status === 'Rejected'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {record.assignedOfficerName || 'Senior Tehsildar'}
                      </td>
                      <td className="px-4 py-3 text-slate-500 font-mono text-[11px]">
                        {record.uploadDate}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {isPending ? (
                            <button
                              onClick={() => handleVerify(record)}
                              className="px-3 py-1.5 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded-md transition shadow-xs flex items-center gap-1"
                            >
                              <FileSignature className="w-3.5 h-3.5" />
                              Review & Verify
                            </button>
                          ) : (
                            <button
                              onClick={() => handleDetail(record)}
                              className="px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded transition"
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
      </div>
    </div>
  );
};
