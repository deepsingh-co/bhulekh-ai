import React from 'react';
import { User, LandRecord } from '../types';
import {
  BarChart3,
  Users,
  MapPin,
  FileCheck2,
  AlertTriangle,
  Clock,
  ArrowRight,
  TrendingUp,
  Download,
  Shield,
  Building2,
  FileSpreadsheet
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
  onSelectRecord,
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

  return (
    <div className="space-y-6">
      {/* Admin Welcome Banner */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              District Collector & Magistrate Console
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
            {adminName} • {adminDesignation}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            District Administration Headquarters • {districtName} Division • Integrated Land Governance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => onNavigateTab('gis_map')}
            className="flex-1 sm:flex-initial px-3 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
            Cadastral GIS
          </button>
          <button
            onClick={() => onNavigateTab('user_management')}
            className="flex-1 sm:flex-initial px-3 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Users className="w-3.5 h-3.5 text-emerald-700" />
            Manage Staff
          </button>
          <button
            onClick={handleExportSummaryCsv}
            className="w-full sm:w-auto px-3.5 py-2 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded-md transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export Report
          </button>
        </div>
      </div>

      {/* 6 Required Admin Widgets:
          - Total Records
          - Active Officers
          - OCR Accuracy
          - Verification Accuracy
          - High Risk Disputes
          - District Processing Time */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500">Total Records</span>
          <div className="mt-1 text-2xl font-bold text-slate-900">{total}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">District registry</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500">Active Officers</span>
          <div className="mt-1 text-2xl font-bold text-blue-700">{activeOfficers}</div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">100% online</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500">OCR Accuracy</span>
          <div className="mt-1 text-2xl font-bold text-emerald-700">{ocrAccuracy}%</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Sarvam Engine</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500">Verification Acc.</span>
          <div className="mt-1 text-2xl font-bold text-emerald-700">{verificationAccuracy}%</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Human validation</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500">High Risk Disputes</span>
          <div className="mt-1 text-2xl font-bold text-red-700">{highRiskDisputes}</div>
          <div className="text-[10px] text-red-600 font-semibold mt-0.5">Encroachments</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500">Avg Processing Time</span>
          <div className="mt-1 text-2xl font-bold text-slate-900">{avgProcessingTime}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Upload to Publish</div>
        </div>
      </div>

      {/* 4 Required Charts:
          1. Monthly Digitization
          2. Officer Productivity
          3. District-wise Verification
          4. Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 1. Monthly Digitization Bar Chart */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                1. Monthly Digitization Velocity
              </h3>
              <p className="text-[11px] text-slate-500">Scanned deeds ingested vs legally certified</p>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-[#2563EB] rounded-xs"></span>
                Uploaded
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-[#166534] rounded-xs"></span>
                Verified
              </span>
            </div>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 pt-4 px-2 border-b border-slate-200">
            {monthlyDigitization.map((item: any, i: number) => {
              const max = 1600;
              const uploadHeight = Math.round((item.uploads / max) * 100);
              const verifiedHeight = Math.round((item.verified / max) * 100);
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="text-[9px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition">
                    {item.verified}
                  </div>
                  <div className="w-full flex items-end justify-center gap-1 h-36">
                    <div
                      style={{ height: `${uploadHeight}%` }}
                      className="w-1/2 bg-[#2563EB]/80 hover:bg-[#2563EB] rounded-t transition"
                      title={`Uploaded: ${item.uploads}`}
                    ></div>
                    <div
                      style={{ height: `${verifiedHeight}%` }}
                      className="w-1/2 bg-[#166534] hover:bg-[#14532d] rounded-t transition"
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
          <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-mono">
            <span>DILRMP Target: 2,000 / mo</span>
            <span>Current Achievement: 95.7%</span>
          </div>
        </div>

        {/* 2. Officer Productivity */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                2. Officer Productivity & Accuracy
              </h3>
              <p className="text-[11px] text-slate-500">Individual throughput of Sub-Division revenue staff</p>
            </div>
            <button
              onClick={() => onNavigateTab('user_management')}
              className="text-xs text-[#2563EB] hover:underline font-semibold"
            >
              Manage Staff &rarr;
            </button>
          </div>

          <div className="space-y-3">
            {[
              { name: 'Dr. Sunita Kulkarni', role: 'Verification Officer', processed: 142, accuracy: 99.1, status: 'Active' },
              { name: 'Pooja Deshmukh', role: 'Verification Officer', processed: 118, accuracy: 98.5, status: 'Active' },
              { name: 'Rajesh Sharma', role: 'Government Officer', processed: 84, accuracy: 96.2, status: 'Active' },
              { name: 'Amitabh Verma', role: 'Government Officer', processed: 65, accuracy: 94.8, status: 'Active' },
            ].map((off, idx) => (
              <div key={idx} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/70 text-xs flex flex-col xs:flex-row xs:items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-slate-900">{off.name}</div>
                  <div className="text-[11px] text-slate-500">{off.role}</div>
                </div>
                <div className="flex items-center justify-between xs:justify-end gap-3 text-right">
                  <div>
                    <div className="font-bold text-slate-800">{off.processed} Records</div>
                    <div className="text-[10px] text-slate-400">Processed this week</div>
                  </div>
                  <div className="w-16">
                    <span className="text-xs font-bold text-emerald-700">{off.accuracy}%</span>
                    <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden mt-0.5">
                      <div className="bg-emerald-600 h-full" style={{ width: `${off.accuracy}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. District-wise Verification Table */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                3. District-wise Verification Benchmark
              </h3>
              <p className="text-[11px] text-slate-500">Division-level performance comparison</p>
            </div>
            <button
              onClick={() => onNavigateTab('analytics')}
              className="text-xs text-[#2563EB] hover:underline font-semibold"
            >
              Full Analytics &rarr;
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2 px-3">District</th>
                  <th className="py-2 px-3">Total</th>
                  <th className="py-2 px-3">Verified</th>
                  <th className="py-2 px-3">Pending</th>
                  <th className="py-2 px-3">Dispute Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {districtStats.map((ds: any, i: number) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-semibold text-slate-900">{ds.district}</td>
                    <td className="py-2 px-3">{ds.total}</td>
                    <td className="py-2 px-3 text-emerald-700 font-bold">{ds.verified}</td>
                    <td className="py-2 px-3 text-amber-700">{ds.pending}</td>
                    <td className="py-2 px-3">
                      <span className="font-mono text-slate-600">{ds.riskRate}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. Risk Distribution */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                4. Cadastral Risk Distribution
              </h3>
              <p className="text-[11px] text-slate-500">Dispute likelihood assessed by AI geometry & records</p>
            </div>
            <span className="text-xs text-slate-400 font-mono">63 Samples</span>
          </div>

          <div className="space-y-3.5 pt-1">
            {riskDistribution.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs font-medium text-slate-800 mb-1">
                  <span>{item.level}</span>
                  <span className="font-bold">{item.count} Records ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color}`} style={{ width: `${item.percentage}%` }}></div>
                </div>
              </div>
            ))}

            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">4 High-Risk Flags Active:</span>
                <p className="text-[11px] text-red-800 mt-0.5">
                  Overlapping polygon borders flagged on Survey 142/2A (Trimbak) and non-agricultural conversion litigation. Immediate Tehsildar survey recommended.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
