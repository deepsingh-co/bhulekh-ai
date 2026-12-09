import React from 'react';
import { User, LandRecord } from '../types';
import {
  Users,
  MapPin,
  AlertTriangle,
  Download,
} from 'lucide-react';

interface DistrictAdminDashboardProps {
  user?: User;
  records: LandRecord[];
  analytics: any;
  onNavigateTab: (tab: any) => void;
  onSelectRecord: (record: LandRecord) => void;
}

export const DistrictAdminDashboard: React.FC<DistrictAdminDashboardProps> = ({
  user,
  records,
  analytics,
  onNavigateTab,
}) => {
  const adminName = user?.name || 'Vikramaditya Roy, IAS';
  const adminDesignation = user?.designation || 'District Collector & Magistrate';
  const districtName = user?.district || 'Nashik';
  // Use analytics from API or calculate
  const total = records.length;
  const activeOfficers = 14;
  const ocrAccuracy = 94.6;
  const verificationAccuracy = 98.2;
  const highRiskDisputes = records.filter(r => r.disputeRiskLevel === 'High').length;
  const avgProcessingTime = '4.8 min';

  const monthlyDigitization = analytics?.monthlyDigitization || [
    { month: 'Oct 2025', uploads: 680, verified: 651 },
    { month: 'Nov 2025', uploads: 810, verified: 785 },
    { month: 'Dec 2025', uploads: 940, verified: 910 },
    { month: 'Jan 2026', uploads: 1120, verified: 1084 },
    { month: 'Feb 2026', uploads: 1340, verified: 1290 },
    { month: 'Mar 2026', uploads: 1580, verified: 1512 },
  ];

  const districtStats = analytics?.districtStats || [
    { district: 'Nashik', total: 642, verified: 598, pending: 44, riskRate: 4.2 },
    { district: 'Pune', total: 810, verified: 772, pending: 38, riskRate: 3.8 },
    { district: 'Nagpur', total: 490, verified: 450, pending: 40, riskRate: 5.1 },
    { district: 'Aurangabad', total: 380, verified: 345, pending: 35, riskRate: 6.0 },
    { district: 'Thane', total: 412, verified: 390, pending: 22, riskRate: 3.2 },
  ];

  const riskDistribution = [
    { level: 'Low Risk (0-35%)', count: 48, percentage: 76, color: 'bg-emerald-500' },
    { level: 'Medium Risk (36-70%)', count: 11, percentage: 17, color: 'bg-amber-500' },
    { level: 'High Risk (71-100%)', count: 4, percentage: 7, color: 'bg-red-500' },
  ];

  const handleExportSummaryCsv = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "Record ID,Survey Number,Owner,Village,District,Status,Confidence,Risk Level\n" +
      records.map(r => `"${r.id}","${r.surveyNumber}","${r.ownerName}","${r.village}","${r.district}","${r.status}","${r.overallConfidence}%","${r.disputeRiskLevel}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Bhulekh_District_Records_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const metrics = [
    { label: 'Total Records', value: total, note: 'District registry', valueClass: 'text-slate-950' },
    { label: 'Active Officers', value: activeOfficers, note: '100% online', valueClass: 'text-blue-700', noteClass: 'text-emerald-700' },
    { label: 'OCR Accuracy', value: `${ocrAccuracy}%`, note: 'Sarvam engine', valueClass: 'text-emerald-700' },
    { label: 'Verification Acc.', value: `${verificationAccuracy}%`, note: 'Human validation', valueClass: 'text-emerald-700' },
    { label: 'High Risk Disputes', value: highRiskDisputes, note: 'Encroachments', valueClass: 'text-red-700', noteClass: 'text-red-600' },
    { label: 'Avg Processing Time', value: avgProcessingTime, note: 'Upload to publish', valueClass: 'text-slate-950' },
  ];

  return (
    <div className="space-y-6">
      {/* Admin Welcome Banner */}
      <section className="paper-card flex flex-col justify-between gap-4 rounded-2xl p-5 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-800">
              District Collector & Magistrate Console
            </span>
          </div>
          <h2 className="mt-1.5 font-display text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">
            {adminName} <span className="text-slate-400">·</span> {adminDesignation}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            District Administration Headquarters · {districtName} Division · Integrated Land Governance
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <button
            onClick={() => onNavigateTab('gis_map')}
            className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-line bg-canvas px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-200 hover:bg-paper sm:flex-initial"
          >
            <MapPin className="h-3.5 w-3.5 text-blue-600" />
            Cadastral GIS
          </button>
          <button
            onClick={() => onNavigateTab('user_management')}
            className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-line bg-canvas px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-200 hover:bg-paper sm:flex-initial"
          >
            <Users className="h-3.5 w-3.5 text-emerald-700" />
            Manage Staff
          </button>
          <button
            onClick={handleExportSummaryCsv}
            className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-forest px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-emerald-950/20 transition hover:bg-[#0d3323] sm:w-auto"
          >
            <Download className="h-3.5 w-3.5 text-amber-300" />
            Export Report
          </button>
        </div>
      </section>

      {/* 6 Required Admin Widgets */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {metrics.map((metric) => (
          <article key={metric.label} className="paper-card rounded-2xl p-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">{metric.label}</span>
            <div className={`mt-2 font-display text-2xl font-extrabold leading-none ${metric.valueClass}`}>{metric.value}</div>
            <div className={`mt-1.5 text-[10px] ${metric.noteClass || 'text-slate-400'}`}>{metric.note}</div>
          </article>
        ))}
      </section>

      {/* 4 Required Charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* 1. Monthly Digitization Bar Chart */}
        <section className="paper-card rounded-2xl p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-slate-800">
                1. Monthly Digitization Velocity
              </h3>
              <p className="mt-1 text-[11px] text-slate-500">Scanned deeds ingested vs legally certified</p>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-sm bg-blue-600" />
                Uploaded
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-sm bg-forest" />
                Verified
              </span>
            </div>
          </div>

          <div className="flex h-48 items-end justify-between gap-3 border-b border-line px-2 pt-4">
            {monthlyDigitization.map((item: any, i: number) => {
              const max = 1600;
              const uploadHeight = Math.round((item.uploads / max) * 100);
              const verifiedHeight = Math.round((item.verified / max) * 100);
              return (
                <div key={i} className="group flex flex-1 flex-col items-center gap-1">
                  <div className="font-mono text-[9px] text-slate-400 opacity-0 transition group-hover:opacity-100">
                    {item.verified}
                  </div>
                  <div className="flex h-36 w-full items-end justify-center gap-1">
                    <div
                      style={{ height: `${uploadHeight}%` }}
                      className="w-1/2 rounded-t bg-blue-600/80 transition hover:bg-blue-600"
                      title={`Uploaded: ${item.uploads}`}
                    />
                    <div
                      style={{ height: `${verifiedHeight}%` }}
                      className="w-1/2 rounded-t bg-forest transition hover:bg-[#0d3323]"
                      title={`Verified: ${item.verified}`}
                    />
                  </div>
                  <span className="mt-1 whitespace-nowrap text-[10px] font-medium text-slate-600">
                    {item.month.split(' ')[0]}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-slate-400">
            <span>DILRMP Target: 2,000 / mo</span>
            <span>Current Achievement: 95.7%</span>
          </div>
        </section>

        {/* 2. Officer Productivity */}
        <section className="paper-card rounded-2xl p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-slate-800">
                2. Officer Productivity & Accuracy
              </h3>
              <p className="mt-1 text-[11px] text-slate-500">Individual throughput of Sub-Division revenue staff</p>
            </div>
            <button
              onClick={() => onNavigateTab('user_management')}
              className="shrink-0 cursor-pointer text-xs font-bold text-emerald-800 transition hover:text-emerald-950"
            >
              Manage Staff →
            </button>
          </div>

          <div className="space-y-2.5">
            {[
              { name: 'Dr. Sunita Kulkarni', role: 'Verification Officer', processed: 142, accuracy: 99.1, status: 'Active' },
              { name: 'Pooja Deshmukh', role: 'Verification Officer', processed: 118, accuracy: 98.5, status: 'Active' },
              { name: 'Rajesh Sharma', role: 'Government Officer', processed: 84, accuracy: 96.2, status: 'Active' },
              { name: 'Amitabh Verma', role: 'Government Officer', processed: 65, accuracy: 94.8, status: 'Active' },
            ].map((off, idx) => (
              <div key={idx} className="flex flex-col justify-between gap-2 rounded-xl border border-line/80 bg-canvas/60 p-2.5 text-xs sm:flex-row sm:items-center">
                <div>
                  <div className="font-bold text-slate-900">{off.name}</div>
                  <div className="text-[11px] text-slate-500">{off.role}</div>
                </div>
                <div className="flex items-center justify-between gap-3 text-right sm:justify-end">
                  <div>
                    <div className="font-bold text-slate-800">{off.processed} Records</div>
                    <div className="text-[10px] text-slate-400">Processed this week</div>
                  </div>
                  <div className="w-16">
                    <span className="text-xs font-bold text-emerald-700">{off.accuracy}%</span>
                    <div className="mt-0.5 h-1 w-full overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full bg-emerald-600" style={{ width: `${off.accuracy}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. District-wise Verification Table */}
        <section className="paper-card rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-slate-800">
                3. District-wise Verification Benchmark
              </h3>
              <p className="mt-1 text-[11px] text-slate-500">Division-level performance comparison</p>
            </div>
            <button
              onClick={() => onNavigateTab('analytics')}
              className="shrink-0 cursor-pointer text-xs font-bold text-emerald-800 transition hover:text-emerald-950"
            >
              Full Analytics →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-line bg-[#f4f1e7] text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">
                <tr>
                  <th className="px-3 py-2.5">District</th>
                  <th className="px-3 py-2.5">Total</th>
                  <th className="px-3 py-2.5">Verified</th>
                  <th className="px-3 py-2.5">Pending</th>
                  <th className="px-3 py-2.5">Dispute Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/70">
                {districtStats.map((ds: any, i: number) => (
                  <tr key={i} className="transition hover:bg-emerald-50/25">
                    <td className="px-3 py-2.5 font-semibold text-slate-900">{ds.district}</td>
                    <td className="px-3 py-2.5">{ds.total}</td>
                    <td className="px-3 py-2.5 font-bold text-emerald-700">{ds.verified}</td>
                    <td className="px-3 py-2.5 text-amber-700">{ds.pending}</td>
                    <td className="px-3 py-2.5">
                      <span className="font-mono text-slate-600">{ds.riskRate}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Risk Distribution */}
        <section className="paper-card rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-slate-800">
                4. Cadastral Risk Distribution
              </h3>
              <p className="mt-1 text-[11px] text-slate-500">Dispute likelihood assessed by AI geometry & records</p>
            </div>
            <span className="shrink-0 font-mono text-xs text-slate-400">63 Samples</span>
          </div>

          <div className="space-y-3.5 pt-1">
            {riskDistribution.map((item, i) => (
              <div key={i}>
                <div className="mb-1 flex justify-between text-xs font-medium text-slate-800">
                  <span>{item.level}</span>
                  <span className="font-bold">{item.count} Records ({item.percentage}%)</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))}

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <div>
                <span className="font-bold">4 High-Risk Flags Active:</span>
                <p className="mt-0.5 text-[11px] text-red-800">
                  Overlapping polygon borders flagged on Survey 142/2A (Trimbak) and non-agricultural conversion litigation. Immediate Tehsildar survey recommended.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
