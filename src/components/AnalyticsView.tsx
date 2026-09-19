import React from 'react';
import { LandRecord } from '../types';
import {
  BarChart3,
  Download,
  FileSpreadsheet,
  TrendingUp,
  ShieldAlert,
  CheckCircle2,
  Users,
  Printer,
  Calendar
} from 'lucide-react';

interface AnalyticsViewProps {
  analytics: any;
  records: LandRecord[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  analytics,
  records,
}) => {
  const handleExportCsv = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "Record ID,Survey Number,Owner,Village,Taluka,District,Area,Land Type,Confidence,Risk Score,Status,Verified Date\n" +
      records.map(r => `"${r.id}","${r.surveyNumber}","${r.ownerName}","${r.village}","${r.taluka}","${r.district}","${r.area}","${r.landType}","${r.overallConfidence}%","${r.disputeRiskScore}","${r.status}","${r.verifiedDate || ''}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `DILRMP_Analytics_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const monthly = analytics?.monthlyDigitization || [
    { month: 'Oct 2025', uploads: 680, verified: 651 },
    { month: 'Nov 2025', uploads: 810, verified: 785 },
    { month: 'Dec 2025', uploads: 940, verified: 910 },
    { month: 'Jan 2026', uploads: 1120, verified: 1084 },
    { month: 'Feb 2026', uploads: 1340, verified: 1290 },
    { month: 'Mar 2026', uploads: 1580, verified: 1512 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Executive Governance Intelligence
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
            District Land Record Analytics & KPI Dashboard
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 max-w-2xl">
            DILRMP 2.0 Digitization Target Tracking • Real-time AI OCR Accuracy • Cadastral Dispute Monitoring
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full md:w-auto">
          <button
            onClick={handlePrintPdf}
            className="flex-1 sm:flex-initial px-3.5 py-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-md transition shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / PDF
          </button>
          <button
            onClick={handleExportCsv}
            className="flex-1 sm:flex-initial px-4 py-2 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded-md transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* 6 Key Performance Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Total Scanned Ingested</span>
          <div className="text-2xl font-bold text-slate-900 mt-1">{analytics?.totalRecords || records.length}</div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">+24 this week</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Legally Published</span>
          <div className="text-2xl font-bold text-emerald-700 mt-1">{analytics?.approvedCount || 4}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Available on Portal</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Verification Queue</span>
          <div className="text-2xl font-bold text-amber-700 mt-1">{analytics?.pendingCount || 2}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Officer scrutiny</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">OCR Recognition Acc.</span>
          <div className="text-2xl font-bold text-blue-700 mt-1">94.6%</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Sarvam Devanagari</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Avg Overall Conf.</span>
          <div className="text-2xl font-bold text-emerald-700 mt-1">{analytics?.averageConfidence || 92.4}%</div>
          <div className="text-[10px] text-slate-400 mt-0.5">&gt;95% threshold target</div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Dispute Risk Rate</span>
          <div className="text-2xl font-bold text-red-700 mt-1">4.2%</div>
          <div className="text-[10px] text-red-600 font-semibold mt-0.5">Overlapping geometry</div>
        </div>
      </div>

      {/* Main Charts & Benchmarks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Monthly Trend */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Monthly Digitization Pipeline Velocity
              </h3>
              <p className="text-[11px] text-slate-500">Uploaded Physical Deeds vs Certified Output</p>
            </div>
            <div className="flex gap-3 text-xs font-medium">
              <span className="flex items-center gap-1 text-blue-700">
                <span className="w-2.5 h-2.5 bg-blue-600 rounded-xs"></span> Uploaded
              </span>
              <span className="flex items-center gap-1 text-emerald-700">
                <span className="w-2.5 h-2.5 bg-emerald-600 rounded-xs"></span> Verified
              </span>
            </div>
          </div>

          <div className="h-56 flex items-end justify-between gap-3 pt-4 px-2 border-b border-slate-200">
            {monthly.map((item: any, i: number) => {
              const max = 1600;
              const upH = Math.round((item.uploads / max) * 100);
              const verH = Math.round((item.verified / max) * 100);
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="text-[9px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition">
                    {item.verified}
                  </div>
                  <div className="w-full flex items-end justify-center gap-1 h-44">
                    <div
                      style={{ height: `${upH}%` }}
                      className="w-1/2 bg-blue-500 rounded-t hover:bg-blue-600 transition"
                      title={`Uploaded: ${item.uploads}`}
                    ></div>
                    <div
                      style={{ height: `${verH}%` }}
                      className="w-1/2 bg-[#166534] rounded-t hover:bg-[#14532d] transition"
                      title={`Verified: ${item.verified}`}
                    ></div>
                  </div>
                  <span className="text-[10px] text-slate-600 font-medium whitespace-nowrap mt-1">
                    {item.month.split(' ')[0]}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-3 text-xs text-slate-500 flex justify-between">
            <span>DILRMP State Target: 2,000 / month</span>
            <span className="font-bold text-emerald-700">Target Achievement: 95.8%</span>
          </div>
        </div>

        {/* Officer Productivity Table */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex justify-between items-center mb-3">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Revenue Staff Processing & Quality Audit
              </h3>
              <p className="text-[11px] text-slate-500">Tehsildar and verification officer throughput</p>
            </div>
            <span className="text-xs text-slate-400 font-mono">Current Quarter</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Officer & Role</th>
                  <th className="py-2.5 px-3">Uploads</th>
                  <th className="py-2.5 px-3">Verified</th>
                  <th className="py-2.5 px-3">Accuracy</th>
                  <th className="py-2.5 px-3">Queue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: 'Dr. Sunita Kulkarni', role: 'Verification Officer', up: 0, ver: 142, acc: 99.1, pend: 8 },
                  { name: 'Pooja Deshmukh', role: 'Verification Officer', up: 0, ver: 118, acc: 98.5, pend: 5 },
                  { name: 'Rajesh Sharma', role: 'Government Officer', up: 84, ver: 0, acc: 96.2, pend: 12 },
                  { name: 'Amitabh Verma', role: 'Government Officer', up: 65, ver: 0, acc: 94.8, pend: 15 },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-2 px-3">
                      <div className="font-bold text-slate-900">{row.name}</div>
                      <div className="text-[10px] text-slate-500">{row.role}</div>
                    </td>
                    <td className="py-2 px-3 font-mono">{row.up}</td>
                    <td className="py-2 px-3 font-mono font-bold text-emerald-700">{row.ver}</td>
                    <td className="py-2 px-3">
                      <span className="font-bold text-emerald-700">{row.acc}%</span>
                    </td>
                    <td className="py-2 px-3 text-amber-700 font-semibold">{row.pend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
