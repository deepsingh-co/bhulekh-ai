import React, { useState } from 'react';
import { LandRecord } from '../types';
import {
  Search,
  Sparkles,
  Filter,
  ArrowRight,
  FileText,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  SlidersHorizontal
} from 'lucide-react';

interface SemanticSearchViewProps {
  records: LandRecord[];
  onSelectRecord: (record: LandRecord) => void;
  onOpenQrModal: (record: LandRecord) => void;
}

export const SemanticSearchView: React.FC<SemanticSearchViewProps> = ({
  records,
  onSelectRecord,
  onOpenQrModal,
}) => {
  const [query, setQuery] = useState('Show land owned by Anurudh Singh in Nashik');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [villageFilter, setVillageFilter] = useState('All');
  const [landTypeFilter, setLandTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<LandRecord[]>(records);
  const [parsedIntent, setParsedIntent] = useState<any>({
    ownerName: 'Anurudh Singh',
    district: 'Nashik'
  });

  const exampleQueries = [
    'Show land owned by Anurudh Singh in Nashik',
    'Survey 142 in Trimbak',
    'High dispute risk agricultural land',
    'Commercial NA land with verified status',
    'Baramati parcels owned by Jagtap'
  ];

  const handleExecuteSearch = async (customQuery?: string) => {
    const activeQ = customQuery || query;
    if (!activeQ.trim()) return;

    setIsSearching(true);
    try {
      const res = await fetch('/api/v1/search/semantic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: activeQ,
          districtFilter: districtFilter !== 'All' ? districtFilter : undefined,
          villageFilter: villageFilter !== 'All' ? villageFilter : undefined,
          landTypeFilter: landTypeFilter !== 'All' ? landTypeFilter : undefined,
          statusFilter: statusFilter !== 'All' ? statusFilter : undefined
        })
      });
      const data = await res.json();
      setIsSearching(false);
      if (data.success && data.data) {
        setSearchResults(data.data.records || []);
        setParsedIntent(data.data.parsedIntent || null);
      }
    } catch (err) {
      setIsSearching(false);
      // Fallback local search
      const q = activeQ.toLowerCase();
      const filtered = records.filter(r =>
        r.ownerName.toLowerCase().includes(q) ||
        r.surveyNumber.toLowerCase().includes(q) ||
        r.village.toLowerCase().includes(q) ||
        r.district.toLowerCase().includes(q)
      );
      setSearchResults(filtered);
    }
  };

  const handleResetFilters = () => {
    setDistrictFilter('All');
    setVillageFilter('All');
    setLandTypeFilter('All');
    setStatusFilter('All');
    setSearchResults(records);
    setParsedIntent(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-800">
            Intelligent Cadastral Search
          </span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
          Semantic Natural Language Query Engine
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Ask questions in plain English or Hinglish. Powered by server-side Gemini NLP to extract owner names, survey numbers, villages, and risk filters.
        </p>
      </div>

      {/* Main Search Input Box */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleExecuteSearch();
          }}
          className="flex flex-col sm:flex-row gap-2"
        >
          <div className="flex-1 relative">
            <Sparkles className="w-4 h-4 text-amber-500 absolute left-3 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Find agricultural land in Trimbak with survey number 142..."
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#166534] font-medium text-slate-900"
            />
          </div>

          <button
            type="submit"
            disabled={isSearching}
            className="px-6 py-2 bg-[#166534] hover:bg-[#14532d] text-white text-xs font-bold rounded-md transition flex items-center justify-center gap-1.5 shadow-xs shrink-0"
          >
            <Search className="w-4 h-4" />
            {isSearching ? 'Parsing Intent...' : 'Semantic Search'}
          </button>
        </form>

        {/* Example Prompt Chips */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
            Example Prompts:
          </span>
          {exampleQueries.map((ex, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setQuery(ex);
                handleExecuteSearch(ex);
              }}
              className="text-[11px] px-2.5 py-1 bg-slate-100 hover:bg-emerald-50 hover:text-[#166534] hover:border-emerald-300 border border-slate-200 rounded-full text-slate-700 transition"
            >
              {ex}
            </button>
          ))}
        </div>

        {/* Advanced Filters Bar */}
        <div className="pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">District</label>
            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="w-full py-1.5 px-2 border border-slate-300 rounded text-xs bg-white text-slate-800"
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
              className="w-full py-1.5 px-2 border border-slate-300 rounded text-xs bg-white text-slate-800"
            >
              <option value="All">All Villages</option>
              <option value="Trimbak">Trimbak</option>
              <option value="Deolali">Deolali</option>
              <option value="Baramati">Baramati</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Land Classification</label>
            <select
              value={landTypeFilter}
              onChange={(e) => setLandTypeFilter(e.target.value)}
              className="w-full py-1.5 px-2 border border-slate-300 rounded text-xs bg-white text-slate-800"
            >
              <option value="All">All Land Types</option>
              <option value="Agricultural">Agricultural (Jirayat/Bagayat)</option>
              <option value="Commercial">Commercial Non-Agri (NA)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Record Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full py-1.5 px-2 border border-slate-300 rounded text-xs bg-white text-slate-800"
            >
              <option value="All">All Statuses</option>
              <option value="Published">Published (Public)</option>
              <option value="Verified">Verified</option>
              <option value="Pending Verification">Pending Verification</option>
            </select>
          </div>
        </div>
      </div>

      {/* Parsed NLP Intent Diagnostic Card */}
      {parsedIntent && (
        <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-lg text-xs text-blue-900 flex flex-wrap items-center gap-3">
          <span className="font-bold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            AI Extracted Search Intent:
          </span>
          {parsedIntent.ownerName && (
            <span className="bg-white px-2 py-0.5 rounded border border-blue-200 font-medium">
              Owner: <strong>{parsedIntent.ownerName}</strong>
            </span>
          )}
          {parsedIntent.surveyNumber && (
            <span className="bg-white px-2 py-0.5 rounded border border-blue-200 font-medium">
              Survey: <strong>{parsedIntent.surveyNumber}</strong>
            </span>
          )}
          {parsedIntent.district && (
            <span className="bg-white px-2 py-0.5 rounded border border-blue-200 font-medium">
              District: <strong>{parsedIntent.district}</strong>
            </span>
          )}
          {parsedIntent.village && (
            <span className="bg-white px-2 py-0.5 rounded border border-blue-200 font-medium">
              Village: <strong>{parsedIntent.village}</strong>
            </span>
          )}
          {parsedIntent.riskFilter && (
            <span className="bg-red-50 text-red-700 px-2 py-0.5 rounded border border-red-200 font-medium">
              Risk: <strong>{parsedIntent.riskFilter}</strong>
            </span>
          )}
        </div>
      )}

      {/* Results Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Matching Land Parcels ({searchResults.length})
            </h3>
            <p className="text-xs text-slate-500">
              Found verified and pending revenue records satisfying semantic parameters.
            </p>
          </div>

          <button
            onClick={handleResetFilters}
            className="text-xs text-slate-600 hover:text-slate-900 flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            Reset Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Survey & ID</th>
                <th className="px-4 py-3">Registered Owner</th>
                <th className="px-4 py-3">Village & District</th>
                <th className="px-4 py-3">Area</th>
                <th className="px-4 py-3">Land Type</th>
                <th className="px-4 py-3">Confidence</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {searchResults.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-slate-400 text-xs">
                    No land records match this query. Try a different survey number or owner name.
                  </td>
                </tr>
              ) : (
                searchResults.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 transition">
                    <td className="px-4 py-3 font-mono font-bold text-slate-900">
                      Survey {r.surveyNumber}
                      <div className="text-[10px] text-slate-400 font-normal">{r.id}</div>
                    </td>
                    <td className="px-4 py-3 font-bold text-slate-900">{r.ownerName}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{r.village}</div>
                      <div className="text-[11px] text-slate-500">{r.taluka}, {r.district}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{r.area}</td>
                    <td className="px-4 py-3 text-slate-600">{r.landType}</td>
                    <td className="px-4 py-3">
                      <span className={`font-bold ${
                        r.overallConfidence >= 95 ? 'text-emerald-700' : r.overallConfidence >= 70 ? 'text-amber-700' : 'text-red-700'
                      }`}>
                        {r.overallConfidence}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-[11px] font-semibold ${
                        r.status === 'Published' || r.status === 'Verified'
                          ? 'bg-emerald-100 text-emerald-800'
                          : r.status === 'Pending Verification'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => onSelectRecord(r)}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded transition"
                      >
                        Inspect Record &rarr;
                      </button>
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
