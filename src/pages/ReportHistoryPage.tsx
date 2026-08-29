import React, { useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle,
  Clock,
  ExternalLink,
  Eye,
  FileCheck,
  Filter,
  Image as ImageIcon,
  MapPin,
  MessageSquare,
  Search,
  Shield,
  Sparkles,
  User,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RiskBadge } from '../components/RiskBadge';
import { CitizenReport } from '../types';

export const ReportHistoryPage: React.FC = () => {
  const { citizenReports, user, updateReportStatus, setCurrentPage } = useApp();
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'PENDING' | 'VERIFIED' | 'RESPONDED'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState<CitizenReport | null>(null);

  const filteredReports = citizenReports.filter(rep => {
    const matchStatus = filterStatus === 'ALL' || rep.status === filterStatus;
    const matchSearch =
      rep.locationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.incidentType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
              Community Observations Registry
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span className="text-xs text-gray-400">{citizenReports.length} Total Reports</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Citizen Incident Reports
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Public crowd-sourced slope observations, ground crack alerts, and verified field responses.
          </p>
        </div>

        <button
          onClick={() => setCurrentPage('report-incident')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-colors"
        >
          <Camera size={15} />
          <span>Report New Incident</span>
        </button>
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
            placeholder="Search reports by location, type, or notes..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#050505] border border-[#222] text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 text-xs"
          />
        </div>

        {/* Status Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {(['ALL', 'PENDING', 'VERIFIED', 'RESPONDED'] as const).map(st => (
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

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredReports.map(rep => (
          <div
            key={rep.id}
            onClick={() => setSelectedReport(rep)}
            className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] hover:border-blue-500/50 transition-all cursor-pointer space-y-3 relative group shadow-lg"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono text-blue-400 font-bold bg-blue-950/40 px-2 py-0.5 rounded border border-blue-800/40">
                  {rep.id}
                </span>
                <h3 className="font-bold text-sm text-gray-100 mt-1.5 group-hover:text-blue-300 transition-colors">
                  {rep.incidentType}
                </h3>
              </div>
              <RiskBadge level={rep.severity} size="sm" />
            </div>

            {/* Location & Time */}
            <div className="text-xs text-gray-400 space-y-1">
              <div className="flex items-center gap-1.5 text-gray-300 font-medium">
                <MapPin size={13} className="text-blue-400 shrink-0" />
                <span className="truncate">{rep.locationName}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px]">
                <Clock size={12} className="text-gray-500 shrink-0" />
                <span>{new Date(rep.timestamp).toLocaleString()}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
              {rep.description}
            </p>

            {/* Status & AI Badge */}
            <div className="pt-2 border-t border-[#222] flex items-center justify-between text-xs">
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                  rep.status === 'VERIFIED'
                    ? 'bg-blue-950 text-blue-300 border-blue-800'
                    : rep.status === 'RESPONDED'
                    ? 'bg-green-950 text-green-300 border-green-800'
                    : 'bg-amber-950 text-amber-300 border-amber-800'
                }`}
              >
                {rep.status}
              </span>

              {rep.aiAssessment && (
                <span className="text-[10px] text-blue-400 font-mono flex items-center gap-1">
                  <Sparkles size={11} className="text-yellow-400" />
                  <span>AI Analyzed</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Report Modal Details */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0c0c0c] border border-[#222] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#222] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-blue-400">
                  Incident Detail #{selectedReport.id}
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

            <div className="space-y-3 text-xs">
              <div>
                <h3 className="font-bold text-base text-white">{selectedReport.incidentType}</h3>
                <div className="text-gray-400 flex items-center gap-1 mt-0.5">
                  <MapPin size={13} className="text-blue-400" />
                  <span>{selectedReport.locationName} (Lat: {selectedReport.lat}, Lng: {selectedReport.lng})</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1">
                <div className="text-[10px] font-mono text-gray-500 uppercase">Reporter Description</div>
                <p className="text-gray-300 leading-relaxed">{selectedReport.description}</p>
                <div className="text-[10px] text-gray-500 pt-1 font-mono">
                  Reported by: {selectedReport.reporterName} ({selectedReport.reporterRole})
                </div>
              </div>

              {/* Photo */}
              {selectedReport.imageUrl && (
                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-gray-500 uppercase">Attached Photo</div>
                  <img
                    src={selectedReport.imageUrl}
                    alt="Field hazard observation"
                    className="w-full h-48 object-cover rounded-xl border border-[#222]"
                  />
                </div>
              )}

              {/* AI Assessment */}
              {selectedReport.aiAssessment && (
                <div className="p-3.5 rounded-xl bg-blue-950/20 border border-blue-500/30 space-y-2">
                  <div className="flex items-center gap-1.5 text-blue-300 font-bold">
                    <Sparkles size={14} className="text-yellow-400" />
                    <span>Gemini AI Geotechnical Analysis</span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{selectedReport.aiAssessment.summary}</p>
                  <div className="text-[10px] text-gray-400 font-mono">
                    Urgency: {selectedReport.aiAssessment.urgency} | Conf: {Math.round(selectedReport.aiAssessment.confidence * 100)}%
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-[#222] flex justify-end">
              <button
                onClick={() => setSelectedReport(null)}
                className="px-4 py-2 rounded-xl bg-[#1a1a1a] text-gray-200 text-xs font-semibold hover:bg-[#222] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
