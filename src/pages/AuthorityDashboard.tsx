import React from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  MapPin,
  Megaphone,
  Radio,
  RefreshCw,
  Shield,
  ShieldAlert,
  Truck,
  Users,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RiskBadge } from '../components/RiskBadge';

export const AuthorityDashboard: React.FC = () => {
  const { user, locations, alerts, citizenReports, refreshData, isLoading, setCurrentPage } = useApp();

  const criticalLocations = locations.filter(l => l.riskLevel === 'CRITICAL');
  const activeAlerts = alerts.filter(a => a.status === 'ACTIVE');
  const pendingReports = citizenReports.filter(r => r.status === 'PENDING');

  return (
    <div className="space-y-6 pb-12">
      {user.role !== 'AUTHORITY' && (
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 text-amber-300 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2.5">
            <ShieldAlert size={18} className="shrink-0 text-amber-400" />
            <div>
              <strong className="text-white font-semibold">Viewing in Public Guest Mode:</strong> You are currently exploring Authority Operations as a Citizen. Sign in with official responder credentials for dispatch and triage write permissions.
            </div>
          </div>
          <button
            onClick={() => setCurrentPage('login')}
            className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs shrink-0 transition-colors"
          >
            Sign In with Authority ID
          </button>
        </div>
      )}

      {/* Authority Command Header */}
      <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-[#222] shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
                SDMA / DDMA Emergency Operations Center (EOC)
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
              <span className="text-xs text-gray-400 font-mono">Status: LEVEL-3 STANDBY</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Command & Control Operations
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
              Officer: <strong className="text-gray-200">{user.name}</strong> • Jurisdiction: {user.jurisdiction || 'Western Ghats & Himalayas'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => refreshData()}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111] hover:bg-[#181818] text-gray-200 border border-[#2a2a2a] text-xs font-medium transition-colors"
            >
              <RefreshCw size={13} className={isLoading ? 'animate-spin' : ''} />
              <span>Refresh EOC</span>
            </button>
            <button
              onClick={() => setCurrentPage('alert-management')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-md transition-all"
            >
              <Megaphone size={13} />
              <span>Manage Alerts ({activeAlerts.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-red-950/15 border border-red-900/30 space-y-1">
          <div className="text-xs font-mono text-gray-400 flex items-center justify-between">
            <span>Critical Threat Sectors</span>
            <ShieldAlert size={15} className="text-red-400" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-red-400">
            {criticalLocations.length}
          </div>
          <div className="text-[10px] text-gray-500">Pore saturation breach</div>
        </div>

        <div className="p-4 rounded-2xl bg-orange-950/15 border border-orange-900/30 space-y-1">
          <div className="text-xs font-mono text-gray-400 flex items-center justify-between">
            <span>Active CAP Broadcasts</span>
            <Radio size={15} className="text-orange-400" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-orange-400">
            {activeAlerts.length}
          </div>
          <div className="text-[10px] text-gray-500">Disaster warnings issued</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#111] border border-[#222] space-y-1">
          <div className="text-xs font-mono text-gray-400 flex items-center justify-between">
            <span>Pending Field Triage</span>
            <Camera size={15} className="text-blue-400" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-blue-400">
            {pendingReports.length}
          </div>
          <div className="text-[10px] text-gray-500">Citizen photos awaiting review</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#111] border border-[#222] space-y-1">
          <div className="text-xs font-mono text-gray-400 flex items-center justify-between">
            <span>NDRF / SDRF Deployment</span>
            <Truck size={15} className="text-purple-400" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-purple-400">4 Teams</div>
          <div className="text-[10px] text-gray-500">Heavy earthmovers staged</div>
        </div>
      </div>

      {/* Main Grid: Urgent Action Queue & Field Triage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Urgent Action Queue (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
              <AlertTriangle size={14} className="text-red-400" />
              <span>Priority Action Queue</span>
            </div>
            <button
              onClick={() => setCurrentPage('alert-management')}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
            >
              <span>View All Alerts</span>
              <ArrowRight size={12} />
            </button>
          </div>

          <div className="space-y-3">
            {activeAlerts.map(alt => (
              <div
                key={alt.id}
                className="p-4 rounded-2xl bg-[#0c0c0c] border border-red-900/40 space-y-2.5 shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{alt.locationName}</span>
                    <span className="text-[10px] text-gray-500 font-mono">({alt.region})</span>
                  </div>
                  <RiskBadge level={alt.riskLevel} score={alt.riskScore} size="sm" />
                </div>

                <p className="text-xs text-gray-300 leading-relaxed bg-[#050505] p-2.5 rounded-xl border border-[#222]">
                  {alt.recommendedAction}
                </p>

                <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1">
                  <span>Issued: {new Date(alt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <button
                    onClick={() => setCurrentPage('alert-management')}
                    className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold text-xs shadow transition-colors"
                  >
                    Manage Escalation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Citizen Reports Triage (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
              <Camera size={14} className="text-blue-400" />
              <span>Incoming Citizen Triage</span>
            </div>
            <button
              onClick={() => setCurrentPage('incident-management')}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
            >
              <span>Open Triage Queue</span>
              <ArrowRight size={12} />
            </button>
          </div>

          <div className="space-y-3">
            {citizenReports.slice(0, 3).map(rep => (
              <div
                key={rep.id}
                onClick={() => setCurrentPage('incident-management')}
                className="p-3.5 rounded-xl bg-[#0c0c0c] border border-[#222] hover:border-blue-500/50 cursor-pointer space-y-1.5 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-200">{rep.incidentType}</span>
                  <RiskBadge level={rep.severity} size="sm" showIcon={false} />
                </div>
                <div className="text-[11px] text-gray-400 truncate">{rep.locationName}</div>
                <p className="text-xs text-gray-400 line-clamp-1">{rep.description}</p>
                <div className="flex items-center justify-between text-[10px] text-gray-500 pt-1 font-mono">
                  <span>By: {rep.reporterName}</span>
                  <span className="text-blue-400">Inspect & Triage &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
