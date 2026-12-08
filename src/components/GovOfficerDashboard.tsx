import React from 'react';
import { LandRecord, User } from '../types';
import {
  UploadCloud,
  Cpu,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  FileText,
  TrendingUp,
  FileCheck2,
  Search
} from 'lucide-react';

interface GovOfficerDashboardProps {
  user?: User;
  records: LandRecord[];
  onNavigateTab: (tab: any) => void;
  onSelectRecord: (record: LandRecord) => void;
  onStartUpload?: () => void;
  onProcessRecord: (id: string) => void;
}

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
  const verifiedCount = records.filter(r => r.status === 'Verified' || r.status === 'Published').length;
  const aiSuccessRate = 96.4; // percent

  return (
    <div className="space-y-6">
      {/* Top Banner / Officer Welcome */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 md:flex-row md:items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-800 sm:text-xs">
              Government Officer Workstation
            </span>
          </div>
          <h2 className="mt-1.5 text-lg font-bold leading-tight text-slate-900 sm:text-xl">
            Welcome, {officerName} <span className="font-semibold text-slate-600">({officerDesignation})</span>
          </h2>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500 sm:text-xs">
            Jurisdiction: <span className="font-semibold text-slate-700">{districtName} District</span> • Revenue Department, Government of Maharashtra
          </p>
        </div>

        <div className="grid w-full shrink-0 grid-cols-1 gap-2 min-[480px]:grid-cols-2 md:flex md:w-auto md:items-center md:gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateTab('processing_status')}
            className="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <Cpu className="h-4 w-4 shrink-0 text-slate-600" />
            Track AI Processing ({processingQueue})
          </button>
          <button
            type="button"
            onClick={handleUploadClick}
            className="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#166534] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#14532d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <UploadCloud className="h-4 w-4 shrink-0" />
            Upload New Land Record
          </button>
        </div>
      </div>

      {/* 5 Required Dashboard Widgets:
          - Records Uploaded Today
          - Processing Queue
          - AI Success Rate
          - Pending Verification
          - Recent Uploads */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Records Uploaded Today</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
              <UploadCloud className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{uploadedToday}</div>
          <div className="mt-1 text-[11px] text-slate-500 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-emerald-700 font-semibold">+18%</span> vs weekly average
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Processing Queue (OCR)</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{processingQueue}</div>
          <div className="mt-1 text-[11px] text-slate-500">
            Sarvam Vision OCR + Groq Pipeline
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">AI Success Rate</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-emerald-700">{aiSuccessRate}%</div>
          <div className="mt-1 text-[11px] text-slate-500">
            Above 95% Confidence threshold
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pending Verification</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{pendingVerification}</div>
          <div className="mt-1 text-[11px] text-slate-500">
            Awaiting Verification Officer endorsement
          </div>
        </div>
      </div>

      {/* Workflow Guidance Banner */}
      <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#166534] text-white flex items-center justify-center shrink-0">
            <FileCheck2 className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#166534] uppercase tracking-wide">
              Standard Operating Procedure (SOP) Notice
            </h4>
            <p className="text-xs text-slate-700">
              Government Officers are authorized to upload scanned deeds (PDF/PNG/JPG), review Sarvam Vision OCR status, and submit for verification. Official legal endorsement must be granted by a gazetted Verification Officer.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigateTab('upload_record')}
          className="hidden md:inline-flex text-xs font-bold text-[#166534] hover:underline whitespace-nowrap"
        >
          View Upload Guidelines &rarr;
        </button>
      </div>

      {/* Recent Uploads Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Recent Land Record Uploads</h3>
            <p className="text-xs text-slate-500">
              Track the ingestion lifecycle from raw scanned document to AI structured extraction.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('submitted_records')}
            className="text-xs font-semibold text-[#2563EB] hover:underline flex items-center gap-1"
          >
            View all uploaded records ({records.length})
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Recent Uploads Cards (< md screens) */}
        <div className="md:hidden divide-y divide-slate-100">
          {records.slice(0, 5).map((record) => {
            const isNeedsProcessing = record.status === 'Uploaded';
            return (
              <div key={record.id} className="p-4 space-y-3 bg-white hover:bg-slate-50/60 transition">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-slate-900 text-sm font-mono">{record.id}</div>
                    <div className="text-[11px] text-slate-500">
                      Survey: {record.surveyNumber} • Khata: {record.khataNumber}
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold shrink-0 ${
                      record.status === 'Published'
                        ? 'bg-emerald-100 text-emerald-800'
                        : record.status === 'Verified'
                        ? 'bg-blue-100 text-blue-800'
                        : record.status === 'Pending Verification'
                        ? 'bg-amber-100 text-amber-800'
                        : record.status === 'Processing'
                        ? 'bg-purple-100 text-purple-800 animate-pulse'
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
                    <span className="text-[10px] text-slate-400 block">File:</span>
                    <span className="font-medium text-slate-800 truncate block text-[11px]">{record.documentName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Confidence:</span>
                    <span
                      className={`font-bold ${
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

                <div className="pt-1">
                  {isNeedsProcessing ? (
                    <button
                      onClick={() => onProcessRecord(record.id)}
                      className="w-full py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <Cpu className="w-4 h-4" />
                      Run AI OCR Extraction
                    </button>
                  ) : (
                    <button
                      onClick={() => onSelectRecord(record)}
                      className="w-full py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition cursor-pointer text-center"
                    >
                      View Record Details
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Table View (>= md screens) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Record ID & Survey</th>
                <th className="px-4 py-3">Owner & Location</th>
                <th className="px-4 py-3">Document File</th>
                <th className="px-4 py-3">AI Confidence</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.slice(0, 5).map((record) => {
                const isNeedsProcessing = record.status === 'Uploaded';
                return (
                  <tr key={record.id} className="hover:bg-slate-50/80 transition">
                    <td className="px-4 py-3">
                      <div className="font-mono font-bold text-slate-900">{record.id}</div>
                      <div className="text-[11px] text-slate-500">Survey: {record.surveyNumber} • Khata: {record.khataNumber}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{record.ownerName}</div>
                      <div className="text-[11px] text-slate-500">{record.village}, {record.taluka}, {record.district}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate max-w-[140px]">{record.documentName}</span>
                      </div>
                      <div className="text-[10px] text-slate-400">{record.fileSize} • {record.documentType}</div>
                    </td>
                    <td className="px-4 py-3">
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
                              {record.overallConfidence >= 95 ? '(Verified by AI)' : record.overallConfidence >= 70 ? '(Review Queue)' : '(Manual Check)'}
                            </span>
                          </div>
                          <div className="w-24 bg-slate-200 h-1.5 rounded-full overflow-hidden mt-1">
                            <div
                              className={`h-full ${
                                record.overallConfidence >= 95 ? 'bg-emerald-600' : record.overallConfidence >= 70 ? 'bg-amber-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${record.overallConfidence}%` }}
                            ></div>
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 font-mono text-[11px]">Pending AI OCR</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${
                        record.status === 'Published'
                          ? 'bg-emerald-100 text-emerald-800'
                          : record.status === 'Verified'
                          ? 'bg-blue-100 text-blue-800'
                          : record.status === 'Pending Verification'
                          ? 'bg-amber-100 text-amber-800'
                          : record.status === 'Processing'
                          ? 'bg-purple-100 text-purple-800 animate-pulse'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {isNeedsProcessing ? (
                          <button
                            onClick={() => onProcessRecord(record.id)}
                            className="px-2.5 py-1 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded transition flex items-center gap-1 shadow-2xs"
                          >
                            <Cpu className="w-3.5 h-3.5" />
                            Run AI OCR
                          </button>
                        ) : (
                          <button
                            onClick={() => onSelectRecord(record)}
                            className="px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded transition"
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
      </div>
    </div>
  );
};
