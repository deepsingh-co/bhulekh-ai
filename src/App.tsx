import React, { useState, useEffect, useMemo } from 'react';
import { User, UserRole, LandRecord, AuditLogEntry, NavigationTab } from './types';
import { GovernmentHeader } from './components/GovernmentHeader';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import type { PublicView } from './components/public/PublicLayout';
import { GovOfficerDashboard } from './components/GovOfficerDashboard';
import { VerificationOfficerDashboard } from './components/VerificationOfficerDashboard';
import { DistrictAdminDashboard } from './components/DistrictAdminDashboard';
import { CitizenPortal } from './components/CitizenPortal';
import { UploadView } from './components/UploadView';
import { ProcessingStatusView } from './components/ProcessingStatusView';
import { VerificationReviewModal } from './components/VerificationReviewModal';
import { RecordDetailModal } from './components/RecordDetailModal';
import { SemanticSearchView } from './components/SemanticSearchView';
import { GisMapView } from './components/GisMapView';
import { AnalyticsView } from './components/AnalyticsView';
import { AuditLogsView } from './components/AuditLogsView';
import { UserManagementView } from './components/UserManagementView';
import { IntegrationsView } from './components/IntegrationsView';
import { QrVerificationModal } from './components/QrVerificationModal';
import { LandRecordExtractModal } from './components/LandRecordExtractModal';
import { GovernmentFooter } from './components/GovernmentFooter';
import { LanguageProvider } from './i18n/LanguageContext';
import {
  Search,
  Filter,
  ExternalLink,
  Check,
  FileSearch,
  CheckCircle2,
  Database,
  Building2,
  HelpCircle,
  Phone,
  BookOpen,
  QrCode,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import {
  getStoredUser,
  getStoredToken,
  loginUser,
  logoutUser,
  getLandRecords,
  getAnalytics,
  getAuditLogs,
  triggerAiProcessing,
  publishLandRecord
} from './services/api';

function BhulekhApp() {
  // Authentication State
  const [currentUser, setCurrentUser] = useState<User | null>(() => getStoredUser());
  const [publicView, setPublicView] = useState<PublicView>('landing');

  // Navigation & Mobile Drawer State
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'EN' | 'HI' | 'MR'>('EN');

  // Application Data States
  const [records, setRecords] = useState<LandRecord[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Modal Dialog States
  const [selectedRecordForDetail, setSelectedRecordForDetail] = useState<LandRecord | null>(null);
  const [selectedRecordForVerification, setSelectedRecordForVerification] = useState<LandRecord | null>(null);
  const [selectedRecordForQr, setSelectedRecordForQr] = useState<LandRecord | null>(null);
  const [selectedRecordForExtract, setSelectedRecordForExtract] = useState<LandRecord | null>(null);
  const [selectedRecordForGis, setSelectedRecordForGis] = useState<LandRecord | null>(null);

  // Cross-view Search & Repository Filter States
  const [citizenSearchQuery, setCitizenSearchQuery] = useState<string>('');
  const [recordListSearch, setRecordListSearch] = useState<string>('');
  const [recordListStatusFilter, setRecordListStatusFilter] = useState<string>('All');
  const [recordListDistrictFilter, setRecordListDistrictFilter] = useState<string>('All');
  const [isPublishingDirect, setIsPublishingDirect] = useState<string | null>(null);

  // Switch to Citizen Role with active query pre-filled
  const handleSwitchToCitizenSearch = async (surveyNumber: string) => {
    setCitizenSearchQuery(surveyNumber);
    await handleRoleChange('CITIZEN');
  };

  // Direct Publish Action
  const handleDirectPublish = async (recordId: string) => {
    setIsPublishingDirect(recordId);
    try {
      const res = await publishLandRecord(recordId);
      if (res.success) {
        await fetchAllData();
      }
    } catch (e) {
      console.error('Failed to publish record:', e);
    } finally {
      setIsPublishingDirect(null);
    }
  };

  // Filtered Master Records for the District Master Repository View
  const filteredMasterRecords = useMemo(() => {
    return records.filter(r => {
      if (recordListStatusFilter !== 'All' && r.status !== recordListStatusFilter) return false;
      if (recordListDistrictFilter !== 'All' && r.district.toLowerCase() !== recordListDistrictFilter.toLowerCase()) return false;
      if (recordListSearch) {
        const q = recordListSearch.toLowerCase().trim();
        return (
          r.ownerName.toLowerCase().includes(q) ||
          (r.ownerNameMr && r.ownerNameMr.toLowerCase().includes(q)) ||
          r.surveyNumber.toLowerCase().includes(q) ||
          r.village.toLowerCase().includes(q) ||
          r.district.toLowerCase().includes(q) ||
          r.khataNumber.toLowerCase().includes(q) ||
          (r.mutationNumber && r.mutationNumber.toLowerCase().includes(q)) ||
          r.id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [records, recordListSearch, recordListStatusFilter, recordListDistrictFilter]);

  // Load dataset from authenticated backend API
  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      const [recRes, anaRes, logRes] = await Promise.all([
        getLandRecords({ limit: 250 }),
        getAnalytics(),
        getAuditLogs({ limit: 50 })
      ]);

      if (recRes.success && recRes.data) setRecords(recRes.data);
      if (anaRes.success && anaRes.data) setAnalytics(anaRes.data);
      if (logRes.success && logRes.data) setAuditLogs(logRes.data);
    } catch (err) {
      console.error('Failed to load initial data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // The public landing page is the entry point for new visitors.
    // Only restore the workspace when a valid session is already stored.
    if (currentUser && getStoredToken()) {
      fetchAllData();
    } else {
      setIsLoading(false);
    }
  }, []);

  // Authenticated Role switching
  const handleRoleChange = async (newRole: UserRole) => {
    const roleCredentials: Record<UserRole, { email: string }> = {
      GOVERNMENT_OFFICER: { email: 'rajesh.sharma@bhulekh.gov.in' },
      VERIFICATION_OFFICER: { email: 'sunita.kulkarni@bhulekh.gov.in' },
      DISTRICT_ADMIN: { email: 'dm.nashik@maharashtra.gov.in' },
      CITIZEN: { email: 'anurudh.singh@gmail.com' }
    };

    try {
      const res = await loginUser(roleCredentials[newRole].email, undefined, newRole);
      if (res.success && res.data) {
        setCurrentUser(res.data.user);
        setActiveTab(newRole === 'CITIZEN' ? 'citizen_portal' : 'dashboard');
        setIsMobileMenuOpen(false);
        fetchAllData();
      }
    } catch (err) {
      console.error('Failed to change role session:', err);
    }
  };

  // Trigger OCR & AI Pipeline via backend service
  const handleProcessRecord = async (recordId: string) => {
    try {
      const res = await triggerAiProcessing(recordId);
      if (res.success && res.data) {
        setRecords(prev => prev.map(r => r.id === recordId ? res.data! : r));
        fetchAllData();
      }
    } catch (err) {
      console.error('Failed to trigger OCR processing:', err);
    }
  };

  // Upload Complete Callback
  const handleUploadSuccess = (newRecord: LandRecord) => {
    setRecords(prev => [newRecord, ...prev]);
    setActiveTab('processing_status');
    fetchAllData();
  };

  // Verification Updates
  const handleRecordMutationSuccess = (updatedRecord: LandRecord) => {
    setRecords(prev => prev.map(r => r.id === updatedRecord.id ? updatedRecord : r));
    setSelectedRecordForVerification(null);
    fetchAllData();
  };

  // Logout Handler
  const handleLogout = async () => {
    await logoutUser();
    setCurrentUser(null);
    setPublicView('landing');
    window.scrollTo(0, 0);
  };

  const handlePublicNavigate = (view: PublicView) => {
    setPublicView(view);
    window.scrollTo(0, 0);
  };

  const handleAuthenticated = (user: User) => {
    setCurrentUser(user);
    setActiveTab(user.role === 'CITIZEN' ? 'citizen_portal' : 'dashboard');
    setPublicView('landing');
    fetchAllData();
  };

  // Public entry: marketing landing page, dedicated sign-in and citizen registration.
  if (!currentUser) {
    if (publicView === 'login') {
      return <LoginPage onLoginSuccess={handleAuthenticated} onNavigate={handlePublicNavigate} />;
    }

    if (publicView === 'signup') {
      return <SignupPage onSignupSuccess={handleAuthenticated} onNavigate={handlePublicNavigate} />;
    }

    return <LandingPage onNavigate={handlePublicNavigate} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col text-slate-900 font-sans">
      {/* 1. Official Government Header Bar */}
      <GovernmentHeader
        currentUser={currentUser}
        onRoleChange={handleRoleChange}
        onLogout={handleLogout}
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
        onToggleMobileMenu={() => setIsMobileMenuOpen(prev => !prev)}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      {/* 2. Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Three-Tree Sidebar Navigation */}
        <Sidebar
          currentUser={currentUser}
          activeTab={activeTab}
          onTabSelect={(tab) => {
            setActiveTab(tab);
            setIsMobileMenuOpen(false);
          }}
          unreadVerificationsCount={
            records.filter(r => r.status === 'Pending Verification').length
          }
          isOpenOnMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Dashboard Workspace */}
        <main className="flex-1 overflow-y-auto flex flex-col justify-between">
          <div className="p-3 sm:p-6 lg:p-8 space-y-6 flex-1">
            {/* Citizen Search Portal View */}
            {(activeTab === 'citizen_portal' || (currentUser.role === 'CITIZEN' && activeTab === 'dashboard')) && (
              <CitizenPortal
                records={records}
                initialSearchQuery={citizenSearchQuery}
                onSelectRecord={(r) => setSelectedRecordForDetail(r)}
                onOpenQrModal={(r) => setSelectedRecordForQr(r)}
                onDownloadPdf={(r) => setSelectedRecordForExtract(r)}
                onNavigateTab={(tab, focusRecord) => {
                  if (focusRecord) setSelectedRecordForGis(focusRecord);
                  setActiveTab(tab);
                  setIsMobileMenuOpen(false);
                }}
                onViewOnGisMap={(record) => {
                  setSelectedRecordForGis(record);
                  setActiveTab('gis_map');
                  setIsMobileMenuOpen(false);
                }}
              />
            )}
            {/* View Switching based on activeTab */}
            {activeTab === 'dashboard' && currentUser.role === 'GOVERNMENT_OFFICER' && (
              <GovOfficerDashboard
                records={records}
                onNavigateTab={setActiveTab}
                onProcessRecord={handleProcessRecord}
                onSelectRecord={(r) => setSelectedRecordForDetail(r)}
              />
            )}

            {activeTab === 'dashboard' && currentUser.role === 'VERIFICATION_OFFICER' && (
              <VerificationOfficerDashboard
                records={records}
                onNavigateTab={setActiveTab}
                onStartVerification={(r) => setSelectedRecordForVerification(r)}
                onSelectRecord={(r) => setSelectedRecordForDetail(r)}
              />
            )}

            {activeTab === 'dashboard' && currentUser.role === 'DISTRICT_ADMIN' && (
              <DistrictAdminDashboard
                analytics={analytics}
                records={records}
                onNavigateTab={setActiveTab}
                onSelectRecord={(r) => setSelectedRecordForDetail(r)}
              />
            )}

            {activeTab === 'upload_record' && (
              <UploadView
                currentUser={currentUser}
                onUploadSuccess={handleUploadSuccess}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === 'processing_status' && (
              <ProcessingStatusView
                records={records}
                onProcessRecord={handleProcessRecord}
                onSelectRecord={(r) => setSelectedRecordForDetail(r)}
                onNavigateTab={setActiveTab}
                onSwitchToCitizenSearch={handleSwitchToCitizenSearch}
              />
            )}

            {activeTab === 'verification_queue' && (
              <VerificationOfficerDashboard
                records={records}
                onNavigateTab={setActiveTab}
                onStartVerification={(r) => setSelectedRecordForVerification(r)}
                onSelectRecord={(r) => setSelectedRecordForDetail(r)}
              />
            )}

            {activeTab === 'records_list' && (
              <div className="space-y-4">
                {/* Repository Header & Summary Counters */}
                <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                        District Land Records Master Repository
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        {records.length} Total Records
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {records.filter(r => r.status === 'Published' || r.status === 'Verified').length} Searchable by Citizens
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 max-w-2xl">
                      Certified cadastral repository with live database persistence, OCR extraction indices, and public citizen search indexing.
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full md:w-auto">
                    <button
                      onClick={() => handleSwitchToCitizenSearch('')}
                      className="flex-1 sm:flex-initial px-3.5 py-2 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-md transition shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open Citizen Search View
                    </button>
                    {currentUser.role === 'GOVERNMENT_OFFICER' && (
                      <button
                        onClick={() => setActiveTab('upload_record')}
                        className="flex-1 sm:flex-initial px-4 py-2 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded-md transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        + Ingest New Record
                      </button>
                    )}
                  </div>
                </div>

                {/* Search & Filter Toolbar */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={recordListSearch}
                      onChange={(e) => setRecordListSearch(e.target.value)}
                      placeholder="Search by Survey No, Owner Name, Village, Khata No, or Record ID..."
                      className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={recordListStatusFilter}
                      onChange={(e) => setRecordListStatusFilter(e.target.value)}
                      className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Published">Published (Live to Citizens)</option>
                      <option value="Verified">Verified</option>
                      <option value="Pending Verification">Pending Verification</option>
                    </select>

                    <select
                      value={recordListDistrictFilter}
                      onChange={(e) => setRecordListDistrictFilter(e.target.value)}
                      className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                    >
                      <option value="All">All Districts</option>
                      {Array.from(new Set(records.map(r => r.district).filter(Boolean))).sort().map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>

                    {(recordListSearch || recordListStatusFilter !== 'All' || recordListDistrictFilter !== 'All') && (
                      <button
                        onClick={() => {
                          setRecordListSearch('');
                          setRecordListStatusFilter('All');
                          setRecordListDistrictFilter('All');
                        }}
                        className="px-3 py-2 text-xs text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                {/* Master Records Table */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                        <tr>
                          <th className="px-4 py-3">Survey & ID</th>
                          <th className="px-4 py-3">Owner / Khatedar</th>
                          <th className="px-4 py-3">Location</th>
                          <th className="px-4 py-3">Area & Type</th>
                          <th className="px-4 py-3">Confidence</th>
                          <th className="px-4 py-3">Status & Visibility</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredMasterRecords.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="px-4 py-12 text-center text-slate-500">
                              <Database className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                              <p className="font-semibold text-sm text-slate-700">No records found matching criteria</p>
                              <p className="text-xs text-slate-400 mt-1">Try clearing filters or search by a different survey number</p>
                            </td>
                          </tr>
                        ) : (
                          filteredMasterRecords.map((r) => (
                            <tr key={r.id} className="hover:bg-slate-50/80 transition">
                              <td className="px-4 py-3 font-mono font-bold text-slate-900">
                                <div className="text-sm text-emerald-900 font-bold">Survey {r.surveyNumber}</div>
                                <div className="text-[10px] text-slate-400 font-normal">ID: {r.id}</div>
                                {r.khataNumber && (
                                  <div className="text-[10px] text-slate-500">Khata: {r.khataNumber}</div>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <div className="font-bold text-slate-900">{r.ownerName}</div>
                                {r.ownerNameMr && (
                                  <div className="text-[11px] text-slate-500">{r.ownerNameMr}</div>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <div className="font-medium text-slate-800">{r.village}</div>
                                <div className="text-[10px] text-slate-500">{r.taluka}, {r.district}</div>
                              </td>
                              <td className="px-4 py-3">
                                <div className="font-semibold text-slate-800">{r.area}</div>
                                <div className="text-[10px] text-slate-500">{r.landType || 'Agricultural'}</div>
                              </td>
                              <td className="px-4 py-3">
                                <span className={`inline-flex items-center gap-1 font-bold ${
                                  r.overallConfidence >= 95 ? 'text-emerald-700' : r.overallConfidence >= 70 ? 'text-amber-700' : 'text-red-700'
                                }`}>
                                  {r.overallConfidence}%
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div>
                                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold ${
                                    r.status === 'Published'
                                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                                      : r.status === 'Verified'
                                      ? 'bg-blue-100 text-blue-900 border border-blue-200'
                                      : 'bg-amber-100 text-amber-800 border border-amber-200'
                                  }`}>
                                    {r.status === 'Published' && <CheckCircle2 className="w-3 h-3 text-emerald-700" />}
                                    {r.status}
                                  </span>
                                  <div className="text-[10px] text-slate-500 mt-0.5">
                                    {r.status === 'Published' || r.status === 'Verified' ? (
                                      <span className="text-emerald-700 font-medium">✓ Live in Citizen Search</span>
                                    ) : (
                                      <span className="text-amber-600">Pending Verification</span>
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-right space-x-1.5 whitespace-nowrap">
                                {r.status !== 'Published' && (
                                  <button
                                    disabled={isPublishingDirect === r.id}
                                    onClick={() => handleDirectPublish(r.id)}
                                    className="px-2.5 py-1 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded transition shadow-2xs inline-flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                                  >
                                    <Check className="w-3 h-3" />
                                    Publish
                                  </button>
                                )}

                                {(r.status === 'Published' || r.status === 'Verified') && (
                                  <button
                                    onClick={() => handleSwitchToCitizenSearch(r.surveyNumber)}
                                    className="px-2.5 py-1 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded transition inline-flex items-center gap-1 cursor-pointer"
                                    title="Switch to Citizen Portal and search this record"
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                    Citizen Search
                                  </button>
                                )}

                                {currentUser.role === 'VERIFICATION_OFFICER' && r.status === 'Pending Verification' && (
                                  <button
                                    onClick={() => setSelectedRecordForVerification(r)}
                                    className="px-2.5 py-1 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded transition cursor-pointer"
                                  >
                                    Verify
                                  </button>
                                )}

                                <button
                                  onClick={() => setSelectedRecordForDetail(r)}
                                  className="px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded transition cursor-pointer"
                                >
                                  View Dossier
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
            )}

            {activeTab === 'semantic_search' && (
              <SemanticSearchView
                records={records}
                onSelectRecord={(r) => setSelectedRecordForDetail(r)}
                onOpenQrModal={(r) => setSelectedRecordForQr(r)}
              />
            )}

            {activeTab === 'gis_map' && (
              <GisMapView
                records={records}
                onSelectRecord={(r) => setSelectedRecordForDetail(r)}
                focusRecord={selectedRecordForGis}
                onClearFocusRecord={() => setSelectedRecordForGis(null)}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsView
                analytics={analytics}
                records={records}
              />
            )}

            {activeTab === 'audit_logs' && (
              <AuditLogsView
                initialLogs={auditLogs}
              />
            )}

            {activeTab === 'user_management' && (
              <UserManagementView
                currentUser={currentUser}
              />
            )}

            {activeTab === 'integrations' && (
              <IntegrationsView />
            )}

            {/* Citizen & Officer Cadastral Helpdesk View */}
            {activeTab === 'help' && (
              <div className="space-y-6 max-w-5xl mx-auto">
                {/* Help Header */}
                <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-emerald-100 text-[#166534] shrink-0">
                      <HelpCircle className="w-6 h-6 text-[#166534]" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                        Citizen & Officer Cadastral Helpdesk
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5 max-w-xl">
                        Comprehensive operational guidance, revenue terminology, and public grievance escalation
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="flex-1 sm:flex-initial px-3.5 py-2 bg-emerald-50 border border-emerald-200 rounded-lg text-xs">
                      <span className="text-[10px] text-slate-500 block">National Toll-Free</span>
                      <span className="font-mono font-bold text-emerald-800">1800-11-2026 (24x7)</span>
                    </div>
                  </div>
                </div>

                {/* Quick Guidance Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-sm">
                      1
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">Searching Land Records</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Search using your Survey Number, GAT number, Khatauni/Khata ID, or Owner Name in English or native Indic scripts.
                    </p>
                    <button
                      onClick={() => setActiveTab('citizen_portal')}
                      className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 mt-2 cursor-pointer"
                    >
                      <span>Go to Citizen Search</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm">
                      2
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">Cryptographic QR Seals</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Every certified 7/12 extract is signed with a SHA-256 tamper-evident digital seal. Scan the QR code to verify validity.
                    </p>
                    <button
                      onClick={() => {
                        if (records.length > 0) setSelectedRecordForQr(records[0]);
                      }}
                      className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 mt-2 cursor-pointer"
                    >
                      <span>Test QR Validator</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-sm">
                      3
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">Cadastral GIS Map</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Inspect parcel boundaries, GPS coordinates, neighboring survey plots, and soil classification overlays using the GIS viewer.
                    </p>
                    <button
                      onClick={() => setActiveTab('gis_map')}
                      className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 mt-2 cursor-pointer"
                    >
                      <span>Open GIS Map</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Revenue Terminology Glossary */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
                  <h3 className="text-sm font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#166534]" />
                    <span>Indian Revenue Terminology Glossary</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                      <div className="font-bold text-slate-900">7/12 Extract (सातबारा उतारा)</div>
                      <p className="text-slate-600 mt-1 leading-relaxed">
                        Official record of land rights, ownership shares, survey bounds, crop details, and encumbrances under Maharashtra Land Revenue Code.
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                      <div className="font-bold text-slate-900">Khatauni / 8-A (खातेवही)</div>
                      <p className="text-slate-600 mt-1 leading-relaxed">
                        Register of land holdings showing total area held by an individual or family khatedar across various survey plots in the village.
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                      <div className="font-bold text-slate-900">Ferfar / Mutation (फेरफार नोंद)</div>
                      <p className="text-slate-600 mt-1 leading-relaxed">
                        The legal process and register documenting transfer of title through sale deed, inheritance (varas), gift deed, or court decree.
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                      <div className="font-bold text-slate-900">Pot-Kharaba (पोट-खराब)</div>
                      <p className="text-slate-600 mt-1 leading-relaxed">
                        Uncultivable portion of land within a survey number (e.g. nala, rocky patch, farm roads) exempt from land revenue assessment.
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                      <div className="font-bold text-slate-900">Bhoomi Encumbrance / Boja (बोजा)</div>
                      <p className="text-slate-600 mt-1 leading-relaxed">
                        Legal claim or lien recorded on land, such as agricultural crop loans from cooperative banks, mortgages, or government recovery dues.
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                      <div className="font-bold text-slate-900">Guntha & Hectare Units</div>
                      <p className="text-slate-600 mt-1 leading-relaxed">
                        1 Hectare = 2.471 Acres = 100 R (Are) = 10,000 sq.meters. 1 Guntha = 1,089 sq.feet (approx 1 R / 100 sq.meters).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Official Government Portal Footer */}
          <GovernmentFooter
            currentUser={currentUser}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              setIsMobileMenuOpen(false);
            }}
            onOpenQrVerify={() => {
              if (records.length > 0) {
                setSelectedRecordForQr(records[0]);
              }
            }}
          />
        </main>
      </div>

      {/* 3. Verification Review Modal (3-Column Interface for Verification Officer) */}
      {selectedRecordForVerification && (
        <VerificationReviewModal
          record={selectedRecordForVerification}
          currentUser={currentUser}
          onClose={() => setSelectedRecordForVerification(null)}
          onApproveSuccess={handleRecordMutationSuccess}
          onRejectSuccess={handleRecordMutationSuccess}
          onReturnSuccess={handleRecordMutationSuccess}
          onFieldUpdateSuccess={(updatedRecord) => {
            setRecords(prev => prev.map(r => r.id === updatedRecord.id ? updatedRecord : r));
            setSelectedRecordForVerification(updatedRecord);
          }}
        />
      )}

      {/* 4. Complete Cadastral Dossier Modal (7 Sections including Cadastral GIS & Satellite) */}
      {selectedRecordForDetail && (
        <RecordDetailModal
          record={selectedRecordForDetail}
          onClose={() => setSelectedRecordForDetail(null)}
          onOpenQrModal={(r) => {
            setSelectedRecordForDetail(null);
            setSelectedRecordForQr(r);
          }}
          onDownloadPdf={(r) => {
            setSelectedRecordForExtract(r);
          }}
          onOpenGisConsole={(r) => {
            setSelectedRecordForDetail(null);
            setSelectedRecordForGis(r);
            setActiveTab('gis_map');
          }}
        />
      )}

      {/* 5. Cryptographic QR Verification Modal */}
      {selectedRecordForQr && (
        <QrVerificationModal
          record={selectedRecordForQr}
          onClose={() => setSelectedRecordForQr(null)}
          onDownloadPdf={(r) => {
            setSelectedRecordForQr(null);
            setSelectedRecordForExtract(r);
          }}
        />
      )}

      {/* 6. Certified 7/12 ROR Extract Print / View Modal */}
      {selectedRecordForExtract && (
        <LandRecordExtractModal
          record={selectedRecordForExtract}
          onClose={() => setSelectedRecordForExtract(null)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BhulekhApp />
    </LanguageProvider>
  );
}
