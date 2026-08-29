import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Filter,
  Megaphone,
  Radio,
  Search,
  Shield,
  ShieldAlert,
  Trash2,
  User,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RiskBadge } from '../components/RiskBadge';
import { EarlyWarningAlert } from '../types';

export const AlertManagementPage: React.FC = () => {
  const { alerts, updateAlertStatus, createAlert, locations, user, setCurrentPage } = useApp();
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAlert, setSelectedAlert] = useState<EarlyWarningAlert | null>(null);

  const filteredAlerts = alerts.filter(a => {
    const matchStatus = filterStatus === 'ALL' || a.status === filterStatus;
    const matchSearch =
      a.locationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.recommendedAction.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleStatusChange = async (id: string, newStatus: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED') => {
    await updateAlertStatus(id, newStatus, user.name);
    if (selectedAlert && selectedAlert.id === id) {
      setSelectedAlert(prev => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {user.role !== 'AUTHORITY' && (
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 text-amber-300 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2.5">
            <ShieldAlert size={18} className="shrink-0 text-amber-400" />
            <div>
              <strong className="text-white font-semibold">Authority Broadcast Mode:</strong> You are previewing the Alert Dispatch Center. Sign in with EOC / SDMA credentials to broadcast public warnings.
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

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-red-400">
              Authority Operations
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            <span className="text-xs text-gray-400">Public Warning Dispatch Registry</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Emergency Alert Management
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Issue, escalate, acknowledge, and resolve official multi-channel disaster warnings.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-3.5 rounded-2xl bg-[#0c0c0c] border border-[#222] flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Search */}
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search alerts by sector or action..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#050505] border border-[#222] text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 text-xs"
          />
        </div>

        {/* Status Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {(['ALL', 'ACTIVE', 'ACKNOWLEDGED', 'RESOLVED'] as const).map(st => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
                filterStatus === st
                  ? 'bg-blue-600 text-white border-blue-500 shadow'
                  : 'bg-[#050505] text-gray-400 border-[#222] hover:text-gray-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts Table / Cards */}
      <div className="space-y-3">
        {filteredAlerts.map(alt => (
          <div
            key={alt.id}
            onClick={() => setSelectedAlert(alt)}
            className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] hover:border-blue-500/50 transition-all cursor-pointer space-y-3 shadow-lg"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#222] pb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-gray-400 bg-[#050505] px-2 py-0.5 rounded border border-[#222]">
                  {alt.id}
                </span>
                <h3 className="font-bold text-base text-white">{alt.locationName}</h3>
                <span className="text-xs text-gray-500 font-mono">({alt.region})</span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border ${
                    alt.status === 'ACTIVE'
                      ? 'bg-red-950/40 text-red-300 border-red-800/60'
                      : alt.status === 'ACKNOWLEDGED'
                      ? 'bg-amber-950/40 text-amber-300 border-amber-800/60'
                      : 'bg-green-950/40 text-green-300 border-green-800/60'
                  }`}
                >
                  {alt.status}
                </span>
                <RiskBadge level={alt.riskLevel} score={alt.riskScore} size="sm" />
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">{alt.recommendedAction}</p>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#222] text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <span>Issued by: <strong className="text-gray-300">{alt.issuedBy}</strong></span>
                <span>•</span>
                <span>{new Date(alt.timestamp).toLocaleString()}</span>
              </div>

              <div className="flex items-center gap-2">
                {alt.status === 'ACTIVE' && (
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      handleStatusChange(alt.id, 'ACKNOWLEDGED');
                    }}
                    className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow transition-colors"
                  >
                    Acknowledge
                  </button>
                )}
                {alt.status !== 'RESOLVED' && (
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      handleStatusChange(alt.id, 'RESOLVED');
                    }}
                    className="px-3 py-1 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold text-xs shadow transition-colors"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
