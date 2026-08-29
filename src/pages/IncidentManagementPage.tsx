import React, { useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Clock,
  Eye,
  FileCheck,
  Filter,
  MapPin,
  MessageSquare,
  Search,
  Shield,
  ShieldAlert,
  Sparkles,
  Truck,
  User,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { updateReportStatus } from '../services/api';
import { RiskBadge } from '../components/RiskBadge';
import { CitizenReport } from '../types';

export const IncidentManagementPage: React.FC = () => {
  const { citizenReports, refreshData, user, setCurrentPage } = useApp();
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'PENDING' | 'VERIFIED' | 'RESPONDED'>('ALL');
  const [selectedReport, setSelectedReport] = useState<CitizenReport | null>(null);
  const [responseNotes, setResponseNotes] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const filteredReports = citizenReports.filter(r => {
    if (filterStatus === 'ALL') return true;
    return r.status === filterStatus;
  });

  const handleUpdateStatus = async (id: string, status: 'VERIFIED' | 'RESPONDED' | 'REJECTED') => {
    setIsUpdating(true);
    try {
      await updateReportStatus(id, status, user.name, responseNotes || undefined);
      await refreshData();
      setSelectedReport(null);
      setResponseNotes('');
    } catch (e) {
      console.warn('Failed to update status:', e);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {user.role !== 'AUTHORITY' && (
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/60 text-amber-300 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2.5">
            <ShieldAlert size={18} className="shrink-0 text-amber-400" />
            <div>
              <strong className="text-white font-semibold">Authority Clearance Mode:</strong> You are viewing incident triage in preview mode. Sign in with NDRF/EOC officer credentials to approve inspections.
            </div>
          </div>
          <button
            onClick={() => setCurrentPage('login')}
            className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs shrink-0 transition-colors"
          >
            Sign In with Officer Badge
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
              Authority Incident Triage
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="text-xs text-gray-400">Field Verification & SDRF Dispatch</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Incident Review & Verification Queue
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Review incoming citizen photographs, verify slope cracks with Gemini AI vision findings, and deploy highway clearing teams.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400 font-mono uppercase">Filter:</span>
        {(['ALL', 'PENDING', 'VERIFIED', 'RESPONDED'] as const).map(st => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
              filterStatus === st
                ? 'bg-blue-600 text-white border-blue-500 shadow'
                : 'bg-[#0c0c0c] text-gray-400 border-[#222] hover:text-gray-200'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Incidents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredReports.map(rep => (
          <div
            key={rep.id}
            onClick={() => setSelectedReport(rep)}
            className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] hover:border-blue-500/50 transition-all cursor-pointer space-y-3.5 shadow-lg relative group"
          >
            <div className="flex items-start justify-between gap-2 border-b border-[#222] pb-2.5">
              <div>
                <span className="text-[10px] font-mono text-blue-400 font-bold bg-blue-950/40 px-2 py-0.5 rounded border border-blue-800/40">
                  {rep.id}
                </span>
                <h3 className="font-bold text-sm text-white mt-1.5 group-hover:text-blue-300 transition-colors">
                  {rep.incidentType}
                </h3>
              </div>
              <RiskBadge level={rep.severity} size="sm" />
            </div>

            <div className="text-xs text-gray-400 space-y-1">
              <div className="flex items-center gap-1.5 text-gray-300 font-medium truncate">
                <MapPin size={13} className="text-blue-400 shrink-0" />
                <span>{rep.locationName}</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-gray-500 font-mono">
                <Clock size={11} />
                <span>{new Date(rep.timestamp).toLocaleString()}</span>
              </div>
            </div>

            <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed bg-[#050505] p-2.5 rounded-xl border border-[#222]">
              {rep.description}
            </p>

            {rep.aiAssessment && (
              <div className="p-2.5 rounded-lg bg-blue-950/20 border border-blue-500/30 text-[11px] text-blue-300 flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <Sparkles size={12} className="text-yellow-400" />
                  <span>AI: {(rep.aiAssessment.summary || rep.aiAssessment.aiNotes || 'Slope anomaly detected').slice(0, 45)}...</span>
                </span>
                <span className="font-bold font-mono">
                  {Math.round((rep.aiAssessment.confidence ?? (rep.aiAssessment.aiSeverityScore ? rep.aiAssessment.aiSeverityScore / 100 : 0.85)) * 100)}%
                </span>
              </div>
            )}

            <div className="flex items-center justify-between pt-1 text-xs">
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                  rep.status === 'VERIFIED'
                    ? 'bg-blue-950/40 text-blue-300 border-blue-800/60'
                    : rep.status === 'RESPONDED'
                    ? 'bg-green-950/40 text-green-300 border-green-800/60'
                    : 'bg-amber-950/40 text-amber-300 border-amber-800/60'
                }`}
              >
                {rep.status}
              </span>

              <span className="text-blue-400 font-semibold text-xs flex items-center gap-0.5">
                Review & Triage &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Triage Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0c0c0c] border border-[#222] rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#222] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-blue-400">
                  Triage Incident #{selectedReport.id}
                </span>
                <RiskBadge level={selectedReport.severity} size="sm" />
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="p-1 rounded-lg text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <h3 className="font-extrabold text-lg text-white">{selectedReport.incidentType}</h3>
                <div className="text-gray-400 flex items-center gap-1 mt-0.5">
                  <MapPin size={13} className="text-blue-400" />
                  <span>{selectedReport.locationName} (Lat: {selectedReport.lat}, Lng: {selectedReport.lng})</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#050505] border border-[#222] space-y-1">
                <div className="text-[10px] font-mono text-gray-500 uppercase">Citizen Observation</div>
                <p className="text-gray-200 leading-relaxed">{selectedReport.description}</p>
                <div className="text-[10px] text-gray-500 pt-1 font-mono">
                  Reporter: {selectedReport.reporterName} ({selectedReport.reporterRole}) • Phone: {selectedReport.reporterPhone || 'N/A'}
                </div>
              </div>

              {selectedReport.imageUrl && (
                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-gray-500 uppercase">Field Photograph</div>
                  <img
                    src={selectedReport.imageUrl}
                    alt="Citizen Field Observation"
                    className="w-full h-48 object-cover rounded-xl border border-[#222]"
                  />
                </div>
              )}

              {selectedReport.aiAssessment && (
                <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-blue-300 font-bold">
                    <Sparkles size={15} className="text-yellow-400" />
                    <span>Gemini AI Geotechnical Preliminary Assessment</span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    {selectedReport.aiAssessment.summary || selectedReport.aiAssessment.aiNotes}
                  </p>
                  <div className="text-[10px] text-gray-400 font-mono">
                    Urgency: {selectedReport.aiAssessment.urgency || selectedReport.aiAssessment.recommendedVerificationUrgency || 'MEDIUM'} • Confidence: {Math.round((selectedReport.aiAssessment.confidence ?? 0.85) * 100)}%
                  </div>
                </div>
              )}

              {/* Action Notes input */}
              <div className="space-y-1.5">
                <label className="text-gray-300 font-semibold">Official Dispatch Notes / Action Taken</label>
                <textarea
                  rows={2}
                  value={responseNotes}
                  onChange={e => setResponseNotes(e.target.value)}
                  placeholder="e.g. Dispatched SDRF Team 2 and earthmover to clear debris at hairpin 7..."
                  className="w-full px-3 py-2 rounded-lg bg-[#050505] border border-[#222] text-gray-200 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-[#222] flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => setSelectedReport(null)}
                className="px-4 py-2 rounded-xl bg-[#1a1a1a] text-gray-300 text-xs hover:bg-[#222] transition-colors"
              >
                Cancel
              </button>

              <div className="flex items-center gap-2">
                <button
                  disabled={isUpdating}
                  onClick={() => handleUpdateStatus(selectedReport.id, 'VERIFIED')}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow transition-colors"
                >
                  Verify Field Report
                </button>
                <button
                  disabled={isUpdating}
                  onClick={() => handleUpdateStatus(selectedReport.id, 'RESPONDED')}
                  className="px-4 py-2 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold text-xs shadow transition-colors"
                >
                  Mark Responded / Cleared
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
