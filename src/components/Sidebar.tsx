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
            title: 'Citizen Portal',
            icon: Search,
            items: [
              { id: 'citizen_portal', label: t('tab_citizen_portal'), icon: Search, badge: 'Public' },
            ],
          },
        ];
    }
  };

  const treeBranches = getTreeBranches();

  const sidebarContent = (
    <div className="flex flex-col h-full select-none overflow-hidden bg-forest-deep text-emerald-50/75">
      {/* 1. Header & Role Summary */}
      <div className="shrink-0 border-b border-white/10 bg-white/[0.035] p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300/90">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
              {t('current_role')}
            </div>
            <div className="mt-1.5 font-display text-sm font-bold text-white">
              {role === 'GOVERNMENT_OFFICER' && t('role_gov_officer')}
              {role === 'VERIFICATION_OFFICER' && t('role_ver_officer')}
              {role === 'DISTRICT_ADMIN' && t('role_dist_admin')}
              {role === 'CITIZEN' && t('role_citizen')}
            </div>
            <div className="mt-1 truncate text-[11px] text-emerald-50/45">
              {currentUser?.name || (role === 'CITIZEN' ? 'Public User' : 'Authorized Officer')}
              {currentUser?.district ? ` · ${currentUser.district}` : ''}
            </div>
          </div>

          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="cursor-pointer rounded-lg p-1.5 text-emerald-50/60 transition hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Three-Branch Sidebar Navigation Tree */}
      <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto no-scrollbar">
        {treeBranches.map((branch) => {
          const BranchIcon = branch.icon;
          const isCollapsed = collapsedBranches[branch.id];

          return (
            <div key={branch.id} className="space-y-1">
              {/* Branch Tree Header */}
              <button
                type="button"
                onClick={() => toggleBranch(branch.id)}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-50/40 transition hover:bg-white/[0.04] hover:text-emerald-50/80"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="rounded border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-300/90">
                    {branch.branchNumber}
                  </span>
                  <BranchIcon className="h-3.5 w-3.5 text-emerald-100/40" />
                  <span className="truncate">{branch.title}</span>
                </div>
                {isCollapsed ? (
                  <ChevronRight className="h-3.5 w-3.5 text-emerald-100/30" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-emerald-100/30" />
                )}
              </button>

              {/* Branch Items with Tree Connector Line */}
              {!isCollapsed && (
                <div className="ml-2.5 space-y-1 border-l border-white/10 py-0.5 pl-3">
                  {branch.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleTabChange(item.id)}
                        className={`relative flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition ${
                          isActive
                            ? 'bg-[#f6f3ea] font-semibold text-forest shadow-[0_6px_18px_-12px_rgba(0,0,0,0.65)]'
                            : 'text-emerald-50/65 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        {/* Active Left Indicator Pip */}
                        {isActive && (
                          <span className="absolute -left-[13px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-amber-400" />
                        )}

                        <div className="flex items-center gap-2.5 truncate">
                          <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-emerald-700' : 'text-emerald-100/40'}`} />
                          <span className="truncate">{item.label}</span>
                        </div>

                        <div className="ml-2 flex shrink-0 items-center gap-1.5">
                          {item.count !== undefined && item.count > 0 && (
                            <span
                              className={`rounded px-1.5 py-0.2 text-[10px] font-bold ${
                                isActive
                                  ? 'bg-emerald-800 text-white'
                                  : item.highlight
                                  ? 'bg-amber-400 text-[#0a2a1d] font-bold'
                                  : 'border border-white/10 bg-white/10 text-emerald-50/80'
                              }`}
                            >
                              {item.count}
                            </span>
                          )}
                          {item.badge && (
                            <span className={`rounded px-1.5 py-0.2 text-[9px] font-semibold ${
                              isActive
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'border border-amber-300/20 bg-amber-300/10 text-amber-300/90'
                            }`}>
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
      <div className="m-3 shrink-0 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-[11px] text-emerald-50/50">
        <div className="flex items-center justify-between font-semibold text-emerald-50/90">
          <span className="flex items-center gap-1.5">
            <Phone className="h-3 w-3 text-amber-300" />
            <span>Revenue Helpline</span>
          </span>
          <span className="rounded border border-emerald-400/20 bg-emerald-400/10 px-1.5 py-0.2 font-mono text-[9px] font-bold text-emerald-300">
            24x7
          </span>
        </div>
        <div className="mt-1.5 font-mono text-xs font-bold text-white">1800-11-2026</div>
        <div className="mt-1 text-[10px] text-emerald-50/35">Smart India Hackathon 2026 Prototype</div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden min-h-[calc(100vh-97px)] w-[264px] shrink-0 flex-col border-r border-white/10 bg-forest-deep text-emerald-50/75 lg:flex">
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
          <div className="relative z-10 flex h-full w-4/5 max-w-xs flex-col bg-forest-deep text-emerald-50/75 shadow-2xl animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
