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
  Maximize2,
  Eye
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
      <div className="hero-mesh relative overflow-hidden rounded-2xl border border-emerald-950/25 p-5 text-white shadow-[0_24px_60px_-42px_rgba(9,39,25,0.9)] sm:p-7">
        <div aria-hidden="true" className="fine-grid pointer-events-none absolute inset-0 opacity-50" />
        {/* Subtle regional script decorative elements */}
        <div className="pointer-events-none absolute right-4 top-1 select-none font-serif text-5xl opacity-[0.07] sm:text-7xl">
          {languageOption.nativeName}
        </div>

        <div className="relative z-10 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-200">
              <Globe2 className="h-3.5 w-3.5 text-amber-300" />
              Pan-India Digital Cadastre · 28 States & 8 UTs
            </div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-[1.75rem]">
              {t('citizen_hero_title')}
            </h2>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-emerald-100/65">
              Search authentic digital land records, certified 7/12 & RoR extracts, cadastral boundaries, and court non-encumbrance status for any State, District, and Village in India.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:flex-nowrap lg:w-auto">
            <button
              onClick={() => setIsLangModalOpen(true)}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur transition hover:bg-white/15 sm:flex-initial"
            >
              <Languages className="h-4 w-4 text-amber-300" />
              <span>{languageOption.nativeName} ({languageOption.name})</span>
            </button>

            <button
              onClick={() => {
                setPortalViewMode(portalViewMode === 'cadastral_map' ? 'board' : 'cadastral_map');
              }}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#f6f3ea] px-3.5 py-2 text-xs font-bold text-forest shadow-sm transition hover:bg-white sm:flex-initial"
              title="Toggle between Board View and Interactive GIS Cadastral Map"
            >
              <MapPin className="h-4 w-4 text-emerald-700" />
              <span>{portalViewMode === 'cadastral_map' ? 'Switch to Board View' : `${t('view_map')} (GIS)`}</span>
            </button>
          </div>
        </div>

        {/* Pan-India Multi-Tier Search Bar */}
        <div className="relative z-10 mt-6 flex flex-col gap-2 rounded-2xl border border-white/50 bg-paper p-3 shadow-xl">
          {/* Main search text input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Landowner Name, Survey / Khasra No, Khata No, Village, or Deed ID..."
              className="w-full rounded-xl border border-line bg-canvas/60 py-2.5 pl-10 pr-9 text-[13px] font-medium text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Geographical Hierarchy Selectors: State -> District -> Village */}
          <div className="grid grid-cols-1 gap-2 border-t border-line pt-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {/* 1. State Selector */}
            <div>
              <label className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">
                <Globe2 className="h-3 w-3 text-emerald-600" />
                State / राज्य
              </label>
              <select
                value={stateFilter}
                onChange={(e) => {
                  setStateFilter(e.target.value);
                  setDistrictFilter('All');
                  setVillageFilter('All');
                }}
                className="w-full rounded-lg border border-line bg-canvas/70 px-2.5 py-2 text-xs font-medium text-slate-800 transition hover:bg-paper focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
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
              <label className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">
                <Building2 className="h-3 w-3 text-emerald-600" />
                District / ज़िला
              </label>
              <select
                value={districtFilter}
                onChange={(e) => {
                  setDistrictFilter(e.target.value);
                  setVillageFilter('All');
                }}
                className="w-full rounded-lg border border-line bg-canvas/70 px-2.5 py-2 text-xs font-medium text-slate-800 transition hover:bg-paper focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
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
              <label className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">
                <MapPin className="h-3 w-3 text-emerald-600" />
                Village / गाँव
              </label>
              <select
                value={villageFilter}
                onChange={(e) => setVillageFilter(e.target.value)}
                className="w-full rounded-lg border border-line bg-canvas/70 px-2.5 py-2 text-xs font-medium text-slate-800 transition hover:bg-paper focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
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
                  className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-line bg-canvas px-2 py-2 text-xs font-semibold text-slate-600 transition hover:bg-paper"
                  title="Reset all filters"
                >
                  <X className="h-3.5 w-3.5" />
                  Reset
                </button>
              )}
              <button
                onClick={() => {
                  if (onNavigateTab) onNavigateTab('gis_map');
                  else setPortalViewMode('cadastral_map');
                }}
                className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg bg-forest px-2 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#0d3323]"
                title="View active filtered results on the GIS Cadastral Map"
              >
                <MapPin className="h-3.5 w-3.5 text-amber-300" />
                View Map ({filtered.length})
              </button>
            </div>
          </div>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="relative z-10 mt-3.5 flex flex-wrap items-center gap-1.5 text-xs text-emerald-100/80">
          <span className="mr-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-amber-300/80">Quick searches:</span>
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
              className="flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-1 text-[10.5px] font-medium text-emerald-50/90 transition hover:border-amber-300/30 hover:bg-white/15 hover:text-white"
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3 Citizen Widgets */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {/* Widget 1: Recently Verified */}
        <div className="paper-card rounded-2xl p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-display text-xs font-bold text-slate-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              {t('status_verified')} Records
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
              {filtered.length} in scope
            </span>
          </div>
          <div className="space-y-2">
            {filtered.slice(0, 3).map((r) => (
              <div
                key={r.id}
                onClick={() => handleDetail(r)}
                className="cursor-pointer rounded-xl border border-line/80 bg-canvas/60 p-2.5 text-xs transition hover:border-emerald-200 hover:bg-emerald-50/40"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 truncate font-bold text-slate-900">{r.ownerName}</div>
                  <span className="shrink-0 rounded bg-emerald-100/80 px-1.5 py-0.5 text-[9.5px] font-semibold text-emerald-800">
                    {r.state || 'India'}
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-slate-500">
                  {t('survey_no')}: {r.surveyNumber} · {r.village}, {r.district}
                </div>
                <div className="mt-1 flex justify-between font-mono text-[10px] text-emerald-700">
                  <span>Certified: {r.verifiedDate || '2026-09-18'}</span>
                  <span className="font-semibold text-emerald-800">View dossier →</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Widget 2: Saved Searches */}
        <div className="paper-card rounded-2xl p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-display text-xs font-bold text-slate-900">
              <Bookmark className="h-4 w-4 text-amber-600" />
              Saved Nationwide Inquiries
            </span>
            <span className="font-mono text-[10px] text-slate-400">4 saved</span>
          </div>
          <div className="space-y-1.5">
            {savedSearches.map((s, i) => (
              <button
                key={i}
                onClick={() => {
                  setSearchQuery(s.query);
                  setStateFilter(s.state);
                  setDistrictFilter(s.district);
                  setVillageFilter('All');
                }}
                className="w-full cursor-pointer rounded-xl border border-line/80 bg-canvas/60 p-2.5 text-left text-xs transition hover:border-emerald-200 hover:bg-emerald-50/40"
              >
                <div className="font-semibold text-slate-800">{s.title}</div>
                <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{s.district}, {s.state}</span>
                  <span className="font-bold text-emerald-800">Apply →</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Widget 3: Public Legal Notices */}
        <div className="paper-card rounded-2xl p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-display text-xs font-bold text-slate-900">
              <Bell className="h-4 w-4 text-amber-600" />
              National Cadastral Gazette
            </span>
            <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-wide text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>
          <div className="space-y-2 text-xs text-slate-700">
            <div className="rounded-xl border border-amber-200/70 bg-[#fbf3df] p-3">
              <div className="font-bold text-amber-900">Pan-India Cadastre Live</div>
              <p className="mt-1 text-[11px] leading-relaxed text-amber-800/80">
                Revenue records for Maharashtra, UP, Karnataka, Gujarat, Punjab, and other States are digitally signed with cryptographic SHA-256 seals.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-canvas/60 p-3">
              <div className="font-bold text-slate-900">GIS Satellite Alignment Open</div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                Citizens can view georeferenced polygon boundaries directly over high-resolution satellite imagery on the Map tab.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Records Results Table / Main Board (Showing 10 Records Per Page) */}
      <div className="paper-card overflow-hidden rounded-2xl">
        <div className="flex flex-col justify-between gap-3 border-b border-line px-5 py-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-slate-950 sm:text-base">
                <span>{t('citizen_hero_title')}</span>
                <span className="font-mono text-xs font-semibold text-slate-500">({filtered.length} found)</span>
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
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Certified revenue survey parcels verified by Tehsildar & Sub-Divisional Magistrates with biometric signatures. Displaying 10 entries per board page.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
            {/* View Mode Switcher: Board (10/page) vs Interactive Cadastral Map */}
            <div className="flex items-center rounded-xl border border-line bg-canvas p-0.5">
              <button
                onClick={() => setPortalViewMode('board')}
                className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  portalViewMode === 'board'
                    ? 'border border-line bg-paper text-slate-950 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Show 10 records per page on main board table"
              >
                <LayoutList className="h-3.5 w-3.5 text-emerald-700" />
                <span>Table Board (10/page)</span>
              </button>
              <button
                onClick={() => setPortalViewMode('cadastral_map')}
                className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  portalViewMode === 'cadastral_map'
                    ? 'bg-forest text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="View all filtered parcels plotted on interactive Cadastral GIS map"
              >
                <MapIcon className="h-3.5 w-3.5" />
                <span>Interactive GIS Map</span>
              </button>
            </div>

            <button
              onClick={() => handleOpenFullGis()}
              className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900"
              title="Open full Pan-India Multi-Layer GIS Console"
            >
              <Maximize2 className="h-3.5 w-3.5 text-emerald-700" />
              <span className="hidden sm:inline">Pan-India GIS</span>
            </button>
          </div>
        </div>

        {portalViewMode === 'cadastral_map' ? (
          <div className="bg-[#f1eee3] p-4 sm:p-5">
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
        <div className="divide-y divide-line/70 md:hidden">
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
              <div key={record.id} className="space-y-3 bg-paper p-4 transition hover:bg-emerald-50/20">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-line bg-canvas px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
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

                <div className="grid grid-cols-2 gap-2 rounded-xl border border-line/80 bg-canvas/60 p-2.5 text-xs">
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
                    className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                    title="Inspect parcel boundary on Cadastral GIS Map"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>GIS Map</span>
                  </button>
                  <button
                    onClick={() => onOpenQrModal(record)}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-line bg-canvas px-2 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-paper"
                    title={t('verify_qr')}
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>QR</span>
                  </button>
                  <button
                    onClick={() => onDownloadPdf(record)}
                    className="flex flex-[2] cursor-pointer items-center justify-center gap-1 rounded-lg bg-forest px-2 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0d3323]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{languageOption.sampleRecordTerm.split('(')[0] || t('extract_712_btn')}</span>
                  </button>
                  <button
                    onClick={() => handleDetail(record)}
                    className="cursor-pointer rounded-lg border border-line bg-paper px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-canvas"
                  >
                    {t('view_details')}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table View (>= md screens) */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="border-b border-line bg-[#f4f1e7] text-[11px] font-semibold text-slate-600">
              <tr>
                <th className="w-12 whitespace-nowrap px-3 py-3 text-center">#</th>
                <th className="whitespace-nowrap px-3 py-3">{t('survey_no')} / {t('khata_no')}</th>
                <th className="whitespace-nowrap px-3 py-3">Landowner</th>
                <th className="whitespace-nowrap px-3 py-3">Location</th>
                <th className="hidden whitespace-nowrap px-3 py-3 xl:table-cell">{t('area_hectares')} & {t('land_type')}</th>
                <th className="whitespace-nowrap px-3 py-3">{t('status')}</th>
                <th className="whitespace-nowrap px-3 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/70">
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
                  <tr key={record.id} className="transition hover:bg-emerald-50/25">
                    <td className="px-3 py-3.5 text-center">
                      <span className="rounded-md border border-line bg-canvas px-1.5 py-0.5 font-mono text-[10.5px] font-bold text-slate-600">
                        #{startIndex + index + 1}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <div className="font-mono font-bold text-slate-900">
                        {record.surveyNumber}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {t('khata_no')}: {record.khataNumber} • {record.id}
                      </div>
                    </td>
                    <td className="px-3 py-3">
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
                    <td className="px-3 py-3">
                      <div className="font-semibold text-slate-800">{record.village}</div>
                      <div className="text-[11px] text-slate-500">
                        {record.taluka ? `${record.taluka}, ` : ''}{record.district}
                        <span className="ml-1.5 inline-block text-[10px] font-bold text-emerald-800 bg-emerald-50 px-1 rounded border border-emerald-200">
                          {record.state || 'India'}
                        </span>
                      </div>
                    </td>
                    <td className="hidden px-3 py-3 xl:table-cell">
                      <div className="font-medium text-slate-800">{record.area}</div>
                      <div className="text-[11px] text-slate-500">{record.landType}</div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{t('status_verified')}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono truncate max-w-[120px]">
                        {record.digitalSignatureHash}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right">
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
                          className="flex cursor-pointer items-center gap-1 rounded-lg bg-forest px-2.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0d3323]"
                          title={languageOption.sampleRecordTerm}
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span className="hidden xl:inline">{languageOption.sampleRecordTerm.split('(')[0] || t('extract_712_btn')}</span>
                        </button>
                        <button
                          onClick={() => handleDetail(record)}
                          className="flex cursor-pointer items-center gap-1 rounded-lg border border-line bg-paper px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-canvas"
                          title={t('view_details')}
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span className="hidden xl:inline">{t('view_details')}</span>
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
          <div className="flex flex-col items-center justify-between gap-3 border-t border-line bg-[#f4f1e7]/70 px-4 py-3 text-xs sm:flex-row sm:px-6">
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
                className="cursor-pointer rounded-lg border border-line bg-paper p-1.5 text-slate-700 transition hover:bg-canvas disabled:pointer-events-none disabled:opacity-40"
                title="First Page"
              >
                <ChevronsLeft className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="flex cursor-pointer items-center gap-1 rounded-lg border border-line bg-paper px-2.5 py-1.5 font-medium text-slate-700 transition hover:bg-canvas disabled:pointer-events-none disabled:opacity-40"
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
                          className={`h-7 min-w-7 cursor-pointer rounded-lg px-2 text-xs font-bold transition ${
                            currentPage === page
                              ? 'bg-forest text-white shadow-sm'
                              : 'border border-line bg-paper text-slate-700 hover:bg-canvas'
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
                className="flex cursor-pointer items-center gap-1 rounded-lg border border-line bg-paper px-2.5 py-1.5 font-medium text-slate-700 transition hover:bg-canvas disabled:pointer-events-none disabled:opacity-40"
              >
                <span className="hidden xs:inline">Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className="cursor-pointer rounded-lg border border-line bg-paper p-1.5 text-slate-700 transition hover:bg-canvas disabled:pointer-events-none disabled:opacity-40"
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
