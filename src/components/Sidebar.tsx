import React from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  BarChart3,
  BookOpen,
  Camera,
  Cpu,
  FileCheck,
  Home,
  LifeBuoy,
  Lock,
  MapPin,
  Radio,
  Settings,
  Shield,
  ShieldAlert,
  User
} from 'lucide-react';
import { AppPage, useApp } from '../context/AppContext';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { currentPage, setCurrentPage, user, alerts, citizenReports, unreadNotificationCount } = useApp();

  const handleNav = (page: AppPage) => {
    setCurrentPage(page);
    if (onClose) onClose();
  };

  const activeAlertsCount = alerts.filter(a => a.status === 'ACTIVE').length;
  const pendingReportsCount = citizenReports.filter(r => r.status === 'PENDING').length;

  const NavItem = ({
    page,
    icon: Icon,
    label,
    badge,
    badgeColor = 'bg-blue-950/40 text-blue-400 border-blue-900/50',
    requiresAuthority = false
  }: {
    page: AppPage;
    icon: any;
    label: string;
    badge?: number | string;
    badgeColor?: string;
    requiresAuthority?: boolean;
  }) => {
    const isActive = currentPage === page;
    const isRestricted = requiresAuthority && user.role !== 'AUTHORITY';

    return (
      <button
        onClick={() => handleNav(page)}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
          isActive
            ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 font-semibold shadow-sm'
            : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'
        }`}
      >
        <div className="flex items-center gap-2.5 truncate">
          <Icon
            size={16}
            className={`shrink-0 transition-colors ${
              isActive ? 'text-blue-400' : 'text-zinc-500 group-hover:text-zinc-300'
            }`}
          />
          <span className="truncate">{label}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {isRestricted && (
            <Lock size={12} className="text-zinc-600" title="Authority Role Required" />
          )}
          {badge !== undefined && (
            <span
              className={`px-1.5 py-0.5 text-[10px] font-mono font-bold rounded border ${badgeColor}`}
            >
              {badge}
            </span>
          )}
        </div>
      </button>
    );
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:static top-16 bottom-0 left-0 w-64 bg-zinc-950 border-r border-zinc-800/80 flex flex-col z-40 transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {/* Group: Core Navigation */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 mb-1">
              Public & Safety
            </div>
            <NavItem page="landing" icon={Home} label="Overview & Landing" />
            <NavItem page="citizen-dashboard" icon={User} label="Citizen Dashboard" />
            <NavItem page="gis-map" icon={MapPin} label="Interactive GIS Map" />
            <NavItem page="report-incident" icon={Camera} label="Report Landslide" />
            <NavItem
              page="report-history"
              icon={FileCheck}
              label="Citizen Reports"
              badge={pendingReportsCount > 0 ? pendingReportsCount : undefined}
              badgeColor="bg-amber-950/50 text-amber-300 border-amber-800/60"
            />
            <NavItem page="safe-zones" icon={LifeBuoy} label="Safe Zones & Shelters" />
          </div>

          {/* Group: AI & Early Warning Engine */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 mb-1">
              AI & Analytics
            </div>
            <NavItem page="ai-prediction" icon={Cpu} label="AI Risk Prediction Engine" />
            <NavItem page="risk-monitoring" icon={Activity} label="Risk Telemetry Feeds" />
            <NavItem
              page="early-warning"
              icon={AlertTriangle}
              label="Early Warning Center"
              badge={activeAlertsCount > 0 ? activeAlertsCount : undefined}
              badgeColor="bg-red-950/60 text-red-400 border-red-800/70 animate-pulse"
            />
            <NavItem
              page="notifications"
              icon={Radio}
              label="Emergency Alerts"
              badge={unreadNotificationCount > 0 ? unreadNotificationCount : undefined}
              badgeColor="bg-blue-950/60 text-blue-300 border-blue-800/70"
            />
            <NavItem page="analytics" icon={BarChart3} label="Analytics & Trends" />
          </div>

          {/* Group: Authority Command Center */}
          <div className="space-y-1">
            <div className="px-3 flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 mb-1">
              <span>Authority Command</span>
              {user.role === 'AUTHORITY' && (
                <span className="text-[9px] text-blue-400 bg-blue-950/60 px-1 py-0.2 rounded border border-blue-800/60">
                  ACTIVE
                </span>
              )}
            </div>
            <NavItem
              page="authority-dashboard"
              icon={Shield}
              label="Command Dashboard"
              requiresAuthority
            />
            <NavItem
              page="alert-management"
              icon={AlertOctagon}
              label="Alert Dispatch Queue"
              badge={activeAlertsCount}
              badgeColor="bg-red-950/60 text-red-400 border-red-800/70"
              requiresAuthority
            />
            <NavItem
              page="incident-management"
              icon={ShieldAlert}
              label="Incident Triage & Teams"
              badge={pendingReportsCount}
              badgeColor="bg-amber-950/60 text-amber-300 border-amber-800/70"
              requiresAuthority
            />
          </div>

          {/* Group: System & Specs */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 mb-1">
              Platform & Specs
            </div>
            <NavItem page="login" icon={User} label="Sign In / User Profile" />
            <NavItem page="settings" icon={Settings} label="Geotechnical Parameters" />
            <NavItem page="methodology" icon={BookOpen} label="Methodology & Algorithms" />
          </div>
        </div>

        {/* User Card at bottom */}
        <div className="p-3 border-t border-zinc-800/80 bg-zinc-950/80">
          <button
            onClick={() => handleNav('login')}
            className="w-full flex items-center gap-2.5 p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 transition-all text-left group"
            title="Open Login / Profile Manager"
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-transform group-hover:scale-105 ${
                user.role === 'AUTHORITY'
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
              }`}
            >
              {user.role === 'AUTHORITY' ? <Shield size={15} /> : <User size={15} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-zinc-100 group-hover:text-blue-400 truncate transition-colors">
                {user.name || 'Sign In'}
              </div>
              <div className="text-[10px] text-zinc-400 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>{user.isAuthenticated ? user.role : 'Guest Mode'}</span>
              </div>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
};

