import React, { useState } from 'react';
import { User, UserRole, NavigationTab } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  LayoutDashboard,
  UploadCloud,
  Cpu,
  MapPin,
  BarChart3,
  Users,
  Search,
  HelpCircle,
  FileSignature,
  Database,
  History,
  FileText,
  Bell,
  Boxes,
  X,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  Building2,
  Phone,
  Sparkles,
  Layers,
} from 'lucide-react';

export type SidebarTab = NavigationTab;

export interface MenuItem {
  id: SidebarTab;
  label: string;
  icon: any;
  count?: number;
  badge?: string;
  highlight?: boolean;
}

export interface SidebarTreeGroup {
  id: string;
  title: string;
  branchNumber: string;
  icon: any;
  items: MenuItem[];
}

export interface SidebarProps {
  role?: UserRole;
  currentUser?: User;
  activeTab: SidebarTab;
  onSelectTab?: (tab: SidebarTab) => void;
  onTabSelect?: (tab: SidebarTab) => void;
  pendingCount?: number;
  processingCount?: number;
  unreadVerificationsCount?: number;
  isOpenOnMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  role: directRole,
  currentUser,
  activeTab,
  onSelectTab,
  onTabSelect,
  pendingCount = 0,
  processingCount = 0,
  unreadVerificationsCount = 0,
  isOpenOnMobile = false,
  onCloseMobile,
}) => {
  const { t } = useLanguage();
  const role: UserRole = currentUser?.role || directRole || 'GOVERNMENT_OFFICER';

  // Collapsible state for the 3 Tree Branches
  const [collapsedBranches, setCollapsedBranches] = useState<Record<string, boolean>>({
    branch_1: false,
    branch_2: false,
    branch_3: false,
  });

  const toggleBranch = (branchId: string) => {
    setCollapsedBranches(prev => ({
      ...prev,
      [branchId]: !prev[branchId],
    }));
  };

  const handleTabChange = (tab: SidebarTab) => {
    if (onTabSelect) onTabSelect(tab);
    else if (onSelectTab) onSelectTab(tab);
    if (onCloseMobile) onCloseMobile();
  };

  const effectivePending = unreadVerificationsCount || pendingCount;

  // Build 3 Clean Tree Branches based on user role
  const getTreeBranches = (): SidebarTreeGroup[] => {
    switch (role) {
      case 'GOVERNMENT_OFFICER':
        return [
          {
            id: 'branch_1',
            branchNumber: '01',
            title: 'Cadastral Records',
            icon: Building2,
            items: [
              { id: 'dashboard', label: t('tab_dashboard'), icon: LayoutDashboard },
              { id: 'records_list', label: t('tab_records_list'), icon: Database },
              { id: 'gis_map', label: t('tab_gis_map'), icon: MapPin },
            ],
          },
          {
            id: 'branch_2',
            branchNumber: '02',
            title: 'AI Ingestion & Scrutiny',
            icon: Cpu,
            items: [
              { id: 'upload_record', label: t('tab_upload_record'), icon: UploadCloud, badge: 'New' },
              { id: 'processing_status', label: t('tab_processing_status'), icon: Cpu, count: processingCount },
              { id: 'verification_queue', label: 'Scrutiny Queue', icon: FileSignature, count: effectivePending },
            ],
          },
          {
            id: 'branch_3',
            branchNumber: '03',
            title: 'Intelligence & APIs',
            icon: Sparkles,
            items: [
              { id: 'semantic_search', label: t('tab_semantic_search'), icon: Search },
              { id: 'integrations', label: 'Pan-India APIs', icon: Boxes, badge: 'Live' },
              { id: 'notifications', label: t('tab_notifications'), icon: Bell, count: 2 },
            ],
          },
        ];

      case 'VERIFICATION_OFFICER':
        return [
          {
            id: 'branch_1',
            branchNumber: '01',
            title: 'Verification Workspace',
            icon: ShieldCheck,
            items: [
              { id: 'dashboard', label: t('tab_dashboard'), icon: LayoutDashboard },
              { id: 'verification_queue', label: t('tab_verification_queue'), icon: FileSignature, count: effectivePending, highlight: true },
              { id: 'records_list', label: t('tab_all_records'), icon: Database },
            ],
          },
          {
            id: 'branch_2',
            branchNumber: '02',
            title: 'GIS & Visual Scrutiny',
            icon: MapPin,
            items: [
              { id: 'gis_map', label: t('tab_gis_map'), icon: MapPin },
              { id: 'processing_status', label: t('tab_processing_status'), icon: Cpu, count: processingCount },
            ],
          },
          {
            id: 'branch_3',
            branchNumber: '03',
            title: 'Audit & Intelligence',
            icon: History,
            items: [
              { id: 'semantic_search', label: t('tab_semantic_search'), icon: Search },
              { id: 'audit_logs', label: t('tab_audit_logs'), icon: History },
              { id: 'notifications', label: t('tab_notifications'), icon: Bell, count: 3 },
            ],
          },
        ];

      case 'DISTRICT_ADMIN':
        return [
          {
            id: 'branch_1',
            branchNumber: '01',
            title: 'District Cadastral Grid',
            icon: Layers,
            items: [
              { id: 'dashboard', label: t('tab_dashboard'), icon: LayoutDashboard },
              { id: 'records_list', label: t('tab_all_records'), icon: FileText },
              { id: 'gis_map', label: t('tab_gis_map'), icon: MapPin },
            ],
          },
          {
            id: 'branch_2',
            branchNumber: '02',
            title: 'Operations & Scrutiny',
            icon: Cpu,
            items: [
              { id: 'verification_queue', label: 'Verification Queue', icon: FileSignature, count: effectivePending },
              { id: 'processing_status', label: 'AI OCR Telemetry', icon: Cpu, count: processingCount },
              { id: 'integrations', label: 'Pan-India Connectors', icon: Boxes, badge: 'Live' },
            ],
          },
          {
            id: 'branch_3',
            branchNumber: '03',
            title: 'Oversight & Administration',
            icon: Users,
            items: [
              { id: 'analytics', label: t('tab_analytics'), icon: BarChart3 },
              { id: 'semantic_search', label: t('tab_semantic_search'), icon: Search },
              { id: 'user_management', label: t('tab_user_management'), icon: Users },
              { id: 'audit_logs', label: t('tab_audit_logs'), icon: History },
            ],
          },
        ];

      case 'CITIZEN':
      default:
        return [
          {
            id: 'branch_1',
            branchNumber: '01',
            title: 'Public Land Services',
            icon: Search,
            items: [
              { id: 'citizen_portal', label: t('tab_citizen_portal'), icon: Search, badge: 'Public' },
              { id: 'gis_map', label: t('tab_gis_map'), icon: MapPin },
              { id: 'records_list', label: 'Certified Registry', icon: Database },
            ],
          },
          {
            id: 'branch_2',
            branchNumber: '02',
            title: 'AI Assisted Search',
            icon: Sparkles,
            items: [
              { id: 'semantic_search', label: t('tab_semantic_search'), icon: Search },
              { id: 'processing_status', label: 'Live OCR Ingestion', icon: Cpu },
            ],
          },
          {
            id: 'branch_3',
            branchNumber: '03',
            title: 'Support & Portals',
            icon: HelpCircle,
            items: [
              { id: 'integrations', label: 'State Portals & APIs', icon: Boxes },
              { id: 'help', label: t('tab_help'), icon: HelpCircle },
            ],
          },
        ];
    }
  };

  const treeBranches = getTreeBranches();

  const sidebarContent = (
    <div className="flex flex-col h-full select-none bg-slate-900 text-slate-300 overflow-hidden">
      {/* 1. Header & Role Summary */}
      <div className="p-4 border-b border-slate-800 shrink-0 bg-slate-950/60">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] uppercase font-bold text-amber-400 tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              {t('current_role')}
            </div>
            <div className="text-sm font-bold text-white mt-1">
              {role === 'GOVERNMENT_OFFICER' && t('role_gov_officer')}
              {role === 'VERIFICATION_OFFICER' && t('role_ver_officer')}
              {role === 'DISTRICT_ADMIN' && t('role_dist_admin')}
              {role === 'CITIZEN' && t('role_citizen')}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5 truncate">
              {currentUser?.name || (role === 'CITIZEN' ? 'Public User' : 'Authorized Officer')}
              {currentUser?.district ? ` • ${currentUser.district}` : ''}
            </div>
          </div>

          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Three-Branch Sidebar Navigation Tree */}
      <nav className="flex-1 px-3 py-3 space-y-4 overflow-y-auto no-scrollbar">
        {treeBranches.map((branch) => {
          const BranchIcon = branch.icon;
          const isCollapsed = collapsedBranches[branch.id];

          return (
            <div key={branch.id} className="space-y-1">
              {/* Branch Tree Header */}
              <button
                type="button"
                onClick={() => toggleBranch(branch.id)}
                className="w-full flex items-center justify-between px-2 py-1.5 text-[11px] font-bold text-slate-400 hover:text-slate-200 uppercase tracking-wider rounded transition cursor-pointer hover:bg-slate-800/40"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono font-bold text-amber-400/90 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700/60">
                    {branch.branchNumber}
                  </span>
                  <BranchIcon className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{branch.title}</span>
                </div>
                {isCollapsed ? (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                )}
              </button>

              {/* Branch Items with Tree Connector Line */}
              {!isCollapsed && (
                <div className="pl-3 ml-2.5 border-l border-slate-800 space-y-1 py-0.5">
                  {branch.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleTabChange(item.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-medium transition cursor-pointer relative ${
                          isActive
                            ? 'bg-[#166534] text-white shadow-xs font-semibold'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        {/* Active Left Indicator Pip */}
                        {isActive && (
                          <span className="absolute -left-[13px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        )}

                        <div className="flex items-center gap-2.5 truncate">
                          <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                          <span className="truncate">{item.label}</span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0 ml-2">
                          {item.count !== undefined && item.count > 0 && (
                            <span
                              className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                                isActive
                                  ? 'bg-white/20 text-white'
                                  : item.highlight
                                  ? 'bg-amber-500 text-slate-950 font-bold'
                                  : 'bg-slate-800 text-slate-300 border border-slate-700'
                              }`}
                            >
                              {item.count}
                            </span>
                          )}
                          {item.badge && (
                            <span className="text-[9px] px-1.5 py-0.2 bg-blue-500/20 text-blue-300 rounded font-semibold border border-blue-400/30">
                              {item.badge}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* 3. Official Support / Helpline Card */}
      <div className="p-3 m-3 bg-slate-950/80 rounded-lg border border-slate-800 text-[11px] text-slate-400 shrink-0">
        <div className="font-semibold text-slate-200 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Phone className="w-3 h-3 text-emerald-400" />
            <span>Revenue Helpline</span>
          </span>
          <span className="text-emerald-400 font-mono text-[10px] bg-emerald-950/80 px-1.5 py-0.2 rounded border border-emerald-800/60">
            24x7
          </span>
        </div>
        <div className="mt-1 font-mono font-bold text-slate-100 text-xs">1800-11-2026</div>
        <div className="text-[10px] text-slate-500 mt-1">Smart India Hackathon 2026 Prototype</div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex w-64 bg-slate-900 text-slate-300 flex-col shrink-0 min-h-[calc(100vh-69px)] border-r border-slate-800">
        {sidebarContent}
      </aside>

      {/* Mobile / Tablet Drawer (Slide-in off-canvas with backdrop overlay) */}
      {isOpenOnMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop overlay with blur */}
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs transition-opacity duration-200"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          {/* Drawer content sliding in from left */}
          <div className="relative w-4/5 max-w-xs bg-slate-900 text-slate-300 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
