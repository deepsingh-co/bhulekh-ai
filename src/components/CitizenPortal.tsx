import React, { useState, useMemo, useEffect } from 'react';
import { User, LandRecord } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { RegionalLanguageBar } from './RegionalLanguageBar';
import { LanguageSelectorModal } from './LanguageSelectorModal';
import {
  getAllIndianStates,
  getDistrictsForState,
  getVillagesForDistrict,
  INDIA_STATES_DATA
} from '../data/indiaGeography';
import {
  Search,
  Download,
  QrCode,
  MapPin,
  CheckCircle2,
  Bookmark,
  Bell,
  ShieldCheck,
  Volume2,
  VolumeX,
  Sparkles,
  Building2,
  Languages,
  X,
  Globe2,
  Filter,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ListOrdered,
  LayoutList,
  Map as MapIcon,
  Maximize2
} from 'lucide-react';
import { CadastralParcelMapModal } from './CadastralParcelMapModal';
import { CitizenCadastralMapView } from './CitizenCadastralMapView';

interface CitizenPortalProps {
  user?: User;
  records: LandRecord[];
  initialSearchQuery?: string;
  onOpenRecordDetail?: (record: LandRecord) => void;
  onSelectRecord?: (record: LandRecord) => void;
  onOpenQrModal: (record: LandRecord) => void;
  onDownloadPdf: (record: LandRecord) => void;
  onNavigateTab?: (tab: any, focusRecord?: LandRecord) => void;
  onViewOnGisMap?: (record: LandRecord) => void;
}

export const CitizenPortal: React.FC<CitizenPortalProps> = ({
  user,
  records,
  initialSearchQuery = '',
  onOpenRecordDetail,
  onSelectRecord,
  onOpenQrModal,
  onDownloadPdf,
  onNavigateTab,
  onViewOnGisMap,
}) => {
  const { currentLanguage, languageOption, t, isSpeechActive, speakText, stopSpeech } = useLanguage();
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [activeSpeechRecordId, setActiveSpeechRecordId] = useState<string | null>(null);
  const [selectedParcelForModal, setSelectedParcelForModal] = useState<LandRecord | null>(null);
  const [portalViewMode, setPortalViewMode] = useState<'board' | 'cadastral_map'>('board');

  const handleDetail = (r: LandRecord) => {
    if (onSelectRecord) onSelectRecord(r);
    else if (onOpenRecordDetail) onOpenRecordDetail(r);
  };

  const handleOpenParcelGis = (record: LandRecord) => {
    setSelectedParcelForModal(record);
  };

  const handleOpenFullGis = (record?: LandRecord) => {
    if (onViewOnGisMap && record) {
      onViewOnGisMap(record);
    } else if (onNavigateTab) {
      onNavigateTab('gis_map', record);
    } else {
      setPortalViewMode('cadastral_map');
    }
  };

  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [stateFilter, setStateFilter] = useState('All');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [villageFilter, setVillageFilter] = useState('All');

  // If initialSearchQuery changes from parent, sync state
  useEffect(() => {
    if (initialSearchQuery) {
      setSearchQuery(initialSearchQuery);
      setStateFilter('All');
      setDistrictFilter('All');
      setVillageFilter('All');
    }
  }, [initialSearchQuery]);

  // Available Indian States from Pan-India Geography Database
  const availableStates = useMemo(() => getAllIndianStates(), []);

  // Districts dependent on selected state
  const availableDistricts = useMemo(() => {
    if (stateFilter !== 'All') {
      return getDistrictsForState(stateFilter).map(d => d.name);
    }
    // Collect all districts represented in the records and geography
    const fromGeo: string[] = [];
    INDIA_STATES_DATA.forEach(s => s.districts.forEach(d => fromGeo.push(d.name)));
    return Array.from(new Set(fromGeo)).sort();
  }, [stateFilter]);

  // Villages dependent on selected district or state
  const availableVillages = useMemo(() => {
    if (districtFilter !== 'All') {
      const geoVillages = getVillagesForDistrict(districtFilter, stateFilter);
      if (geoVillages.length > 0) return geoVillages;
      return Array.from(new Set(records.filter(r => r.district.toLowerCase() === districtFilter.toLowerCase()).map(r => r.village)));
    }
    if (stateFilter !== 'All') {
      const stateObj = INDIA_STATES_DATA.find(s => s.name.toLowerCase() === stateFilter.toLowerCase());
      if (stateObj) {
        const vList: string[] = [];
        stateObj.districts.forEach(d => d.talukas.forEach(t => vList.push(...t.villages)));
        return Array.from(new Set(vList)).sort();
      }
    }
    return Array.from(new Set(records.map(r => r.village).filter(Boolean))).sort();
  }, [districtFilter, stateFilter, records]);

  // Citizens ONLY see verified / published records as required
  const verifiedRecords = records.filter(r => r.status === 'Verified' || r.status === 'Published');

  const filtered = verifiedRecords.filter(r => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = (
        r.ownerName.toLowerCase().includes(q) ||
        (r.ownerNameMr && r.ownerNameMr.toLowerCase().includes(q)) ||
        r.surveyNumber.toLowerCase().includes(q) ||
        r.village.toLowerCase().includes(q) ||
        r.taluka.toLowerCase().includes(q) ||
        r.district.toLowerCase().includes(q) ||
        (r.state && r.state.toLowerCase().includes(q)) ||
        r.khataNumber.toLowerCase().includes(q) ||
        (r.mutationNumber && r.mutationNumber.toLowerCase().includes(q)) ||
        r.id.toLowerCase().includes(q)
      );

      // If user typed a specific search query (like survey number or owner name), prioritizing search matching
      if (matchesSearch) {
        if (stateFilter !== 'All' && r.state && r.state.toLowerCase() !== stateFilter.toLowerCase()) return true;
        if (districtFilter !== 'All' && r.district.toLowerCase() !== districtFilter.toLowerCase()) return true;
        if (villageFilter !== 'All' && r.village.toLowerCase() !== villageFilter.toLowerCase()) return true;
        return true;
      }
      return false;
    }

    if (stateFilter !== 'All' && r.state && r.state.toLowerCase() !== stateFilter.toLowerCase()) return false;
    if (districtFilter !== 'All' && r.district.toLowerCase() !== districtFilter.toLowerCase()) return false;
    if (villageFilter !== 'All' && r.village.toLowerCase() !== villageFilter.toLowerCase()) return false;
    return true;
  });

  const clearAllFilters = () => {
    setSearchQuery('');
    setStateFilter('All');
    setDistrictFilter('All');
    setVillageFilter('All');
  };

  const hasActiveFilters = searchQuery !== '' || stateFilter !== 'All' || districtFilter !== 'All' || villageFilter !== 'All';

  // Pagination for the Main Board: List of exactly 10 records per page
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  // Reset to page 1 whenever filters or search query change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, stateFilter, districtFilter, villageFilter]);

  const totalRecords = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / recordsPerPage));
  const startIndex = (currentPage - 1) * recordsPerPage;
  const currentRecords = useMemo(() => {
    return filtered.slice(startIndex, startIndex + recordsPerPage);
  }, [filtered, startIndex, recordsPerPage]);

  const savedSearches = [
    { title: 'Ayodhya Heritage Cadastre (UP)', query: 'Ayodhya', state: 'Uttar Pradesh', district: 'Ayodhya' },
    { title: 'Trimbak Pilgrimage Zone (MH)', query: 'Trimbak', state: 'Maharashtra', district: 'Nashik' },
    { title: 'Anekal IT Corridor (KA)', query: 'Anekal', state: 'Karnataka', district: 'Bengaluru Urban' },
    { title: 'Baramati Agricultural Khata (MH)', query: 'Baramati', state: 'Maharashtra', district: 'Pune' },
  ];

  const handleSpeakRecord = (r: LandRecord) => {
    if (isSpeechActive && activeSpeechRecordId === r.id) {
      stopSpeech();
      setActiveSpeechRecordId(null);
    } else {
      setActiveSpeechRecordId(r.id);
      const textToSpeak = `${t('owner_name')}: ${r.ownerName}. ${t('survey_no')}: ${r.surveyNumber}. ${t('village')}: ${r.village}, ${r.taluka}, ${r.district}, ${r.state || 'Maharashtra'}. ${t('area_hectares')}: ${r.area}. ${t('status')}: ${t('status_verified')}.`;
      speakText(textToSpeak);
    }
  };

  return (
    <div className="space-y-4">
      {/* Pan-India Regional Language Bar */}
      <RegionalLanguageBar onOpenLanguageModal={() => setIsLangModalOpen(true)} variant="card" />

      {/* Citizen Portal Banner */}
      <div className="bg-gradient-to-r from-[#166534] via-[#15803d] to-[#14532d] text-white p-4 sm:p-6 rounded-xl shadow-xs relative overflow-hidden">
        {/* Subtle regional script decorative elements */}
        <div className="absolute right-4 top-2 opacity-10 text-5xl sm:text-6xl font-serif pointer-events-none select-none">
          {languageOption.nativeName}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-emerald-700/60 border border-emerald-500/40 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-emerald-200 mb-2">
              <Globe2 className="w-3.5 h-3.5 text-emerald-300" />
              Pan-India Digital Cadastre • 28 States & 8 UTs
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              {t('citizen_hero_title')}
            </h2>
            <p className="text-xs text-emerald-100 max-w-xl mt-1">
              Search authentic digital land records, certified 7/12 & RoR extracts, cadastral boundaries, and court non-encumbrance status for any State, District, and Village in India.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setIsLangModalOpen(true)}
              className="flex-1 sm:flex-initial px-3 py-2 text-xs font-bold bg-emerald-800/80 hover:bg-emerald-700 text-white rounded-md border border-emerald-600 transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Languages className="w-4 h-4 text-amber-300" />
              <span>{languageOption.nativeName} ({languageOption.name})</span>
            </button>

            <button
              onClick={() => {
                setPortalViewMode(portalViewMode === 'cadastral_map' ? 'board' : 'cadastral_map');
              }}
              className="flex-1 sm:flex-initial px-3.5 py-2 text-xs font-bold bg-white text-[#166534] hover:bg-emerald-50 rounded-md transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              title="Toggle between Board View and Interactive GIS Cadastral Map"
            >
              <MapPin className="w-4 h-4 text-emerald-700" />
              <span>{portalViewMode === 'cadastral_map' ? 'Switch to Board View' : `${t('view_map')} (GIS)`}</span>
            </button>
          </div>
        </div>

        {/* Pan-India Multi-Tier Search Bar */}
        <div className="mt-6 bg-white p-3 rounded-lg shadow-md flex flex-col gap-2 relative z-10">
          {/* Main search text input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Landowner Name, Survey / Khasra No, Khata No, Village, or Deed ID..."
              className="w-full pl-9 pr-8 py-2 text-xs text-slate-900 focus:outline-hidden placeholder:text-slate-400 font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Geographical Hierarchy Selectors: State -> District -> Village */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-2 pt-2 border-t border-slate-100">
            {/* 1. State Selector */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 mb-0.5 uppercase tracking-wider flex items-center gap-1">
                <Globe2 className="w-3 h-3 text-emerald-600" />
                State / राज्य
              </label>
              <select
                value={stateFilter}
                onChange={(e) => {
                  setStateFilter(e.target.value);
                  setDistrictFilter('All');
                  setVillageFilter('All');
                }}
                className="w-full px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-md text-slate-800 bg-slate-50 hover:bg-white focus:outline-hidden focus:ring-1 focus:ring-emerald-600"
              >
                <option value="All">All India (अखिल भारतीय)</option>
                {availableStates.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. District Selector */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 mb-0.5 uppercase tracking-wider flex items-center gap-1">
                <Building2 className="w-3 h-3 text-emerald-600" />
                District / ज़िला
              </label>
              <select
                value={districtFilter}
                onChange={(e) => {
                  setDistrictFilter(e.target.value);
                  setVillageFilter('All');
                }}
                className="w-full px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-md text-slate-800 bg-slate-50 hover:bg-white focus:outline-hidden focus:ring-1 focus:ring-emerald-600"
              >
                <option value="All">
                  {stateFilter === 'All' ? 'All Districts' : `All in ${stateFilter}`}
                </option>
                {availableDistricts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Village Selector */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 mb-0.5 uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-600" />
                Village / गाँव
              </label>
              <select
                value={villageFilter}
                onChange={(e) => setVillageFilter(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-md text-slate-800 bg-slate-50 hover:bg-white focus:outline-hidden focus:ring-1 focus:ring-emerald-600"
              >
                <option value="All">
                  {districtFilter === 'All' ? 'All Villages' : `All in ${districtFilter}`}
                </option>
                {availableVillages.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            {/* Actions: Clear & Map Navigate */}
            <div className="flex items-end gap-1.5 sm:col-span-3 lg:col-span-1">
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="flex-1 py-1.5 px-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-md transition flex items-center justify-center gap-1"
                  title="Reset all filters"
                >
                  <X className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
              <button
                onClick={() => {
                  if (onNavigateTab) onNavigateTab('gis_map');
                  else setPortalViewMode('cadastral_map');
                }}
                className="flex-1 py-1.5 px-2 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded-md transition flex items-center justify-center gap-1 shadow-2xs"
                title="View active filtered results on the GIS Cadastral Map"
              >
                <MapPin className="w-3.5 h-3.5" />
                View Map ({filtered.length})
              </button>
            </div>
          </div>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-emerald-100 relative z-10">
          <span className="text-[11px] font-semibold text-emerald-300">Quick Nationwide Searches:</span>
          {[
            { label: 'Ayodhya (UP)', q: 'Ayodhya', state: 'Uttar Pradesh' },
            { label: 'Trimbak (MH)', q: 'Trimbak', state: 'Maharashtra' },
            { label: 'Baramati (MH)', q: 'Baramati', state: 'Maharashtra' },
            { label: 'Anekal (KA)', q: 'Anekal', state: 'Karnataka' },
            { label: 'Sanand (GJ)', q: 'Sanand', state: 'Gujarat' },
            { label: 'Mehrauli (DL)', q: 'Mehrauli', state: 'Delhi (NCT)' },
            { label: 'Ludhiana (PB)', q: 'Ludhiana', state: 'Punjab' }
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setSearchQuery(item.q);
                setStateFilter(item.state);
                setDistrictFilter('All');
                setVillageFilter('All');
              }}
              className="text-[11px] bg-emerald-800/80 hover:bg-emerald-700 border border-emerald-600/60 px-2 py-0.5 rounded text-white transition flex items-center gap-1"
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3 Citizen Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Widget 1: Recently Verified */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {t('status_verified')} Records
            </span>
            <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {filtered.length} In Current Scope
            </span>
          </div>
          <div className="space-y-2.5">
            {filtered.slice(0, 3).map((r) => (
              <div
                key={r.id}
                onClick={() => handleDetail(r)}
                className="p-2 bg-slate-50 hover:bg-emerald-50/50 rounded-lg border border-slate-200/80 cursor-pointer transition text-xs"
              >
                <div className="flex justify-between items-start">
                  <div className="font-bold text-slate-900">{r.ownerName}</div>
                  <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100/70 px-1.5 py-0.2 rounded">
                    {r.state || 'India'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {t('survey_no')}: {r.surveyNumber} • {r.village}, {r.district}
                </div>
                <div className="text-[10px] text-emerald-700 font-mono mt-0.5 flex justify-between">
                  <span>Certified: {r.verifiedDate || '2026-09-18'}</span>
                  <span className="text-blue-700 font-semibold">View Dossier &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Widget 2: Saved Searches */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Bookmark className="w-4 h-4 text-blue-600" />
              Saved Nationwide Inquiries
            </span>
            <span className="text-[10px] text-slate-400 font-mono">4 Bookmarks</span>
          </div>
          <div className="space-y-2">
            {savedSearches.map((s, i) => (
              <button
                key={i}
                onClick={() => {
                  setSearchQuery(s.query);
                  setStateFilter(s.state);
                  setDistrictFilter(s.district);
                  setVillageFilter('All');
                }}
                className="w-full text-left p-2.5 bg-slate-50 hover:bg-blue-50/60 rounded-lg border border-slate-200/80 transition text-xs"
              >
                <div className="font-semibold text-slate-800">{s.title}</div>
                <div className="text-[11px] text-slate-500 flex items-center justify-between mt-1">
                  <span>{s.district}, {s.state}</span>
                  <span className="text-blue-700 font-bold">Apply Filter &rarr;</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Widget 3: Public Legal Notices */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-amber-600" />
              National Cadastral Gazette
            </span>
            <span className="text-[10px] text-slate-400">Live Service</span>
          </div>
          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="p-2.5 bg-amber-50/70 border border-amber-200/70 rounded-lg">
              <div className="font-bold text-amber-900">Pan-India Cadastre Live</div>
              <p className="text-[11px] text-amber-800 mt-0.5">
                Revenue records for Maharashtra, UP, Karnataka, Gujarat, Punjab, and other States are digitally signed with cryptographic SHA-256 seals.
              </p>
            </div>
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="font-bold text-slate-900">GIS Satellite Alignment Open</div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Citizens can view georeferenced polygon boundaries directly over high-resolution satellite imagery on the Map tab.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Records Results Table / Main Board (Showing 10 Records Per Page) */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <span>{t('citizen_hero_title')}</span>
                <span className="text-xs font-semibold text-slate-500 font-mono">({filtered.length} Records Found)</span>
              </h3>
              <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100/90 border border-emerald-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                <ListOrdered className="w-3.5 h-3.5 text-emerald-700" />
                <span>Showing 10 Records on Board (Page {currentPage} of {totalPages})</span>
              </span>
              {stateFilter !== 'All' && (
                <span className="text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                  State: {stateFilter}
                </span>
              )}
              {districtFilter !== 'All' && (
                <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">
                  District: {districtFilter}
                </span>
              )}
              {villageFilter !== 'All' && (
                <span className="text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded">
                  Village: {villageFilter}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Certified revenue survey parcels verified by Tehsildar & Sub-Divisional Magistrates with biometric signatures. Displaying 10 entries per board page.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* View Mode Switcher: Board (10/page) vs Interactive Cadastral Map */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-300">
              <button
                onClick={() => setPortalViewMode('board')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  portalViewMode === 'board'
                    ? 'bg-white text-slate-900 shadow-2xs border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Show 10 records per page on main board table"
              >
                <LayoutList className="w-3.5 h-3.5 text-emerald-700" />
                <span>Table Board (10/page)</span>
              </button>
              <button
                onClick={() => setPortalViewMode('cadastral_map')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  portalViewMode === 'cadastral_map'
                    ? 'bg-[#166534] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="View all filtered parcels plotted on interactive Cadastral GIS map"
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>Interactive GIS Map</span>
              </button>
            </div>

            <button
              onClick={() => handleOpenFullGis()}
              className="px-3 py-1.5 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-md transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
              title="Open full Pan-India Multi-Layer GIS Console"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Pan-India GIS</span>
            </button>
          </div>
        </div>

        {portalViewMode === 'cadastral_map' ? (
          <div className="p-4 sm:p-5 bg-slate-50">
            <CitizenCadastralMapView
              records={filtered}
              onSelectRecord={handleDetail}
              onOpenRecordDetail={handleDetail}
              onOpenQrModal={onOpenQrModal}
              onDownloadPdf={onDownloadPdf}
              onOpenFullGisConsole={handleOpenFullGis}
              onOpenParcelModal={handleOpenParcelGis}
            />
          </div>
        ) : (
          <>
            {/* Mobile Cards View (< md screens) */}
        <div className="md:hidden divide-y divide-slate-100">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-slate-500 space-y-2">
              <Search className="w-8 h-8 text-slate-300 mx-auto" />
              <div className="font-bold text-slate-700 text-sm">No Records Match Filter</div>
              <p className="text-xs text-slate-500">
                Try resetting your State, District, or Village filters.
              </p>
              <button
                onClick={clearAllFilters}
                className="mt-2 px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded transition cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            currentRecords.map((record, index) => (
              <div key={record.id} className="p-4 space-y-3 bg-white hover:bg-slate-50/70 transition">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-300 px-1.5 py-0.5 rounded">
                        #{startIndex + index + 1}
                      </span>
                      <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                        <span>{record.ownerName}</span>
                        <button
                          onClick={() => handleSpeakRecord(record)}
                          className={`p-1 rounded transition cursor-pointer ${
                            isSpeechActive && activeSpeechRecordId === record.id
                              ? 'text-amber-600 bg-amber-100'
                              : 'text-slate-400 hover:text-emerald-700'
                          }`}
                          title="Listen details in selected language"
                        >
                          {isSpeechActive && activeSpeechRecordId === record.id ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {t('father_name')}: {record.fatherName}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {t('status_verified')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200/70">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Survey / Khasra:</span>
                    <span className="font-bold text-slate-900 font-mono">{record.surveyNumber}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Khata No:</span>
                    <span className="font-bold text-slate-800">{record.khataNumber}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Location:</span>
                    <span className="font-medium text-slate-800 truncate block">
                      {record.village}, {record.district}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Area / Type:</span>
                    <span className="font-medium text-slate-800 block truncate">
                      {record.area} • {record.landType}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <button
                    onClick={() => handleOpenParcelGis(record)}
                    className="flex-1 py-1.5 px-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded transition flex items-center justify-center gap-1 cursor-pointer"
                    title="Inspect parcel boundary on Cadastral GIS Map"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>GIS Map</span>
                  </button>
                  <button
                    onClick={() => onOpenQrModal(record)}
                    className="flex-1 py-1.5 px-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded transition flex items-center justify-center gap-1 cursor-pointer"
                    title={t('verify_qr')}
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>QR</span>
                  </button>
                  <button
                    onClick={() => onDownloadPdf(record)}
                    className="flex-2 py-1.5 px-2 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded transition flex items-center justify-center gap-1 shadow-2xs cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{languageOption.sampleRecordTerm.split('(')[0] || t('extract_712_btn')}</span>
                  </button>
                  <button
                    onClick={() => handleDetail(record)}
                    className="py-1.5 px-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded transition cursor-pointer"
                  >
                    {t('view_details')}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table View (>= md screens) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-3 py-3 w-12 text-center"># S.No</th>
                <th className="px-4 py-3">{t('survey_no')} & {t('khata_no')}</th>
                <th className="px-4 py-3">{t('owner_name')}</th>
                <th className="px-4 py-3">State, {t('district')} & {t('village')}</th>
                <th className="px-4 py-3">{t('area_hectares')} & {t('land_type')}</th>
                <th className="px-4 py-3">{t('status')}</th>
                <th className="px-4 py-3 text-right">Citizen Services</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-slate-500">
                    <div className="max-w-md mx-auto space-y-2">
                      <Search className="w-8 h-8 text-slate-300 mx-auto" />
                      <div className="font-bold text-slate-700 text-sm">No Land Records Match Selected Criteria</div>
                      <p className="text-xs text-slate-500">
                        Try resetting your State, District, or Village filters to view all available records across India.
                      </p>
                      <button
                        onClick={clearAllFilters}
                        className="px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded transition cursor-pointer"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                currentRecords.map((record, index) => (
                  <tr key={record.id} className="hover:bg-slate-50 transition">
                    <td className="px-3 py-3 text-center">
                      <span className="font-mono font-bold text-slate-600 bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5 text-[11px]">
                        #{startIndex + index + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-mono font-bold text-slate-900">
                        {record.surveyNumber}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {t('khata_no')}: {record.khataNumber} • {record.id}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{record.ownerName}</span>
                        <button
                          onClick={() => handleSpeakRecord(record)}
                          className={`p-1 rounded transition cursor-pointer ${
                            isSpeechActive && activeSpeechRecordId === record.id
                              ? 'text-amber-600 bg-amber-100'
                              : 'text-slate-400 hover:text-emerald-700'
                          }`}
                          title="Listen details in selected language"
                        >
                          {isSpeechActive && activeSpeechRecordId === record.id ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                      <div className="text-[11px] text-slate-500">{t('father_name')}: {record.fatherName}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{record.village}</div>
                      <div className="text-[11px] text-slate-500">
                        {record.taluka ? `${record.taluka}, ` : ''}{record.district}
                        <span className="ml-1.5 inline-block text-[10px] font-bold text-emerald-800 bg-emerald-50 px-1 rounded border border-emerald-200">
                          {record.state || 'India'}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-800">{record.area}</div>
                      <div className="text-[11px] text-slate-500">{record.landType}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{t('status_verified')}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono truncate max-w-[120px]">
                        {record.digitalSignatureHash}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenParcelGis(record)}
                          className="p-1.5 text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded transition cursor-pointer"
                          title="Inspect parcel boundary on Cadastral GIS Map"
                        >
                          <MapPin className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onOpenQrModal(record)}
                          className="p-1.5 text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded transition cursor-pointer"
                          title={t('verify_qr')}
                        >
                          <QrCode className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDownloadPdf(record)}
                          className="px-2.5 py-1.5 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded transition flex items-center gap-1 shadow-2xs cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          {languageOption.sampleRecordTerm.split('(')[0] || t('extract_712_btn')}
                        </button>
                        <button
                          onClick={() => handleDetail(record)}
                          className="px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded transition cursor-pointer"
                        >
                          {t('view_details')}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Board Pagination Bar (Fixed 10 Items Per Board Page) */}
        {totalRecords > 0 && (
          <div className="px-4 sm:px-6 py-3 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="text-slate-600 font-medium">
              Showing <span className="font-bold text-slate-900">{startIndex + 1}</span> to{' '}
              <span className="font-bold text-slate-900">{Math.min(startIndex + recordsPerPage, totalRecords)}</span> of{' '}
              <span className="font-bold text-emerald-800">{totalRecords}</span> Certified Records{' '}
              <span className="text-slate-400">({recordsPerPage} records on main board)</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                title="First Page"
              >
                <ChevronsLeft className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-2.5 py-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition flex items-center gap-1 cursor-pointer font-medium"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden xs:inline">Prev</span>
              </button>

              {/* Numbered Page Buttons */}
              <div className="flex items-center gap-1 px-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(page => {
                    if (totalPages <= 5) return true;
                    if (page === 1 || page === totalPages) return true;
                    return Math.abs(page - currentPage) <= 1;
                  })
                  .map((page, idx, arr) => {
                    const prev = arr[idx - 1];
                    const hasGap = prev && page - prev > 1;
                    return (
                      <React.Fragment key={page}>
                        {hasGap && <span className="px-1 text-slate-400 font-mono">…</span>}
                        <button
                          onClick={() => setCurrentPage(page)}
                          className={`min-w-7 h-7 px-2 text-xs font-bold rounded transition cursor-pointer ${
                            currentPage === page
                              ? 'bg-[#166534] text-white shadow-2xs'
                              : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {page}
                        </button>
                      </React.Fragment>
                    );
                  })}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-2.5 py-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition flex items-center gap-1 cursor-pointer font-medium"
              >
                <span className="hidden xs:inline">Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                title="Last Page"
              >
                <ChevronsRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
          </>
        )}
      </div>

      {/* Dedicated Cadastral Parcel GIS Inspector Modal */}
      {selectedParcelForModal && (
        <CadastralParcelMapModal
          record={selectedParcelForModal}
          onClose={() => setSelectedParcelForModal(null)}
          onOpenFullGis={handleOpenFullGis}
          onOpenDossier={handleDetail}
        />
      )}

      <LanguageSelectorModal
        isOpen={isLangModalOpen}
        onClose={() => setIsLangModalOpen(false)}
      />
    </div>
  );
};
