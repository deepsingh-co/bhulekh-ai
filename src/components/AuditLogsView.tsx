import React, { useState, useEffect } from 'react';
import { AuditLogEntry, UserRole } from '../types';
import {
  History,
  Search,
  Filter,
  Download,
  Shield,
  Clock,
  Terminal,
  RotateCcw
} from 'lucide-react';

interface AuditLogsViewProps {
  initialLogs?: AuditLogEntry[];
}

export const AuditLogsView: React.FC<AuditLogsViewProps> = ({ initialLogs = [] }) => {
  const [logs, setLogs] = useState<AuditLogEntry[]>(initialLogs);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(false);

  const fetchLogs = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (roleFilter !== 'All') params.append('role', roleFilter);
      if (searchQuery) params.append('search', searchQuery);

      const res = await fetch(`/api/v1/audit-logs?${params.toString()}`);
      const data = await res.json();
      if (data.success && data.data) {
        setLogs(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch audit logs', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [roleFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLogs();
  };

  const handleExportAuditCsv = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "Timestamp,Log ID,User,Role,Action,Record / Survey,Old Value,New Value,IP Address,Remarks\n" +
      logs.map(l => `"${l.timestamp}","${l.id}","${l.user}","${l.role}","${l.action}","${l.surveyNumber || l.recordId}","${l.oldValue?.replace(/"/g, '""')}","${l.newValue?.replace(/"/g, '""')}","${l.ipAddress}","${(l.remarks || '').replace(/"/g, '""')}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Bhulekh_Audit_Ledger_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-800">
              Immutable Governance Audit Ledger
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
            System & Officer Audit Trails
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 max-w-2xl">
            Every upload, AI OCR extraction, officer field correction, approval, and rejection is permanently recorded with cryptographic timestamps and IP address binding.
          </p>
        </div>

        <button
          onClick={handleExportAuditCsv}
          className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded-md transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Export Audit Trail (CSV)
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row justify-between items-center gap-3">
        <form onSubmit={handleSearchSubmit} className="flex-1 w-full relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search audit by user, action, survey number, or remarks..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#166534] text-slate-900"
          />
        </form>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="py-1.5 px-3 text-xs border border-slate-300 rounded-md bg-white text-slate-800"
          >
            <option value="All">All Roles</option>
            <option value="GOVERNMENT_OFFICER">Government Officers</option>
            <option value="VERIFICATION_OFFICER">Verification Officers</option>
            <option value="DISTRICT_ADMIN">District Admins</option>
          </select>

          <button
            onClick={fetchLogs}
            className="p-1.5 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition"
            title="Refresh logs"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50/60 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-900">
            Audit Ledger Records ({logs.length})
          </span>
          <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-mono font-semibold">
            Tamper-Resistant SHA-256
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-3.5 py-2.5">Timestamp</th>
                <th className="px-3.5 py-2.5">Officer / Actor</th>
                <th className="px-3.5 py-2.5">Role</th>
                <th className="px-3.5 py-2.5">Action Executed</th>
                <th className="px-3.5 py-2.5">Survey / Record ID</th>
                <th className="px-3.5 py-2.5">Mutation (Old &rarr; New Value)</th>
                <th className="px-3.5 py-2.5">IP Address</th>
                <th className="px-3.5 py-2.5">Officer Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-slate-400 font-sans text-xs">
                    No audit records match the selected criteria.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition">
                    <td className="px-3.5 py-2.5 text-slate-500 whitespace-nowrap">
                      {log.timestamp}
                    </td>
                    <td className="px-3.5 py-2.5 font-sans font-bold text-slate-900">
                      {log.user}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 font-sans font-semibold">
                        {log.role}
                      </span>
                    </td>
                    <td className="px-3.5 py-2.5 font-bold text-blue-700">
                      {log.action}
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-800 font-semibold">
                      {log.surveyNumber ? `Survey ${log.surveyNumber}` : log.recordId}
                    </td>
                    <td className="px-3.5 py-2.5 max-w-xs truncate text-slate-700 font-sans">
                      <span className="text-slate-400 line-through mr-1">{log.oldValue}</span>
                      &rarr; <span className="font-bold text-slate-900">{log.newValue}</span>
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-500">
                      {log.ipAddress}
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-600 font-sans max-w-xs truncate">
                      {log.remarks || '-'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
