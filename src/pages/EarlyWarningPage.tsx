import React, { useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  Layers,
  MapPin,
  Megaphone,
  Radio,
  Send,
  Shield,
  ShieldAlert,
  Smartphone,
  Volume2,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RiskBadge } from '../components/RiskBadge';
import { EarlyWarningAlert } from '../types';

export const EarlyWarningPage: React.FC = () => {
  const { alerts, locations, user, createAlert, updateAlertStatus, setCurrentPage } = useApp();
  const [filterSeverity, setFilterSeverity] = useState<'ALL' | 'ADVISORY' | 'WARNING' | 'EMERGENCY'>('ALL');
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);

  // Broadcast Modal State
  const [broadcastLocation, setBroadcastLocation] = useState(locations[0]?.name || 'Nilgiris Upper Ridge');
  const [broadcastSeverity, setBroadcastSeverity] = useState<'ADVISORY' | 'WARNING' | 'EMERGENCY'>('EMERGENCY');
  const [broadcastAction, setBroadcastAction] = useState('Immediate Evacuation Advisory in effect.');
  const [broadcastChannels, setBroadcastChannels] = useState<string[]>(['SMS', 'APP_PUSH', 'NDMA_CAP']);

  const filteredAlerts = alerts.filter(a => {
    if (filterSeverity === 'ALL') return true;
    return a.severity === filterSeverity;
  });

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    const loc = locations.find(l => l.name === broadcastLocation);
    await createAlert({
      locationId: loc ? loc.id : 'loc-custom',
      locationName: broadcastLocation,
      region: loc ? loc.region : 'Western Ghats',
      riskScore: loc ? loc.riskScore : 85,
      riskLevel: broadcastSeverity === 'EMERGENCY' ? 'CRITICAL' : broadcastSeverity === 'WARNING' ? 'HIGH' : 'MODERATE',
      triggerFactors: ['Rainfall threshold breach', 'Pore pressure spike', 'Slope extensometer alert'],
      recommendedAction: broadcastAction,
      severity: broadcastSeverity,
      broadcastChannels,
      issuedBy: user.name || 'Disaster Management Officer'
    });
    setShowBroadcastModal(false);
  };

  const toggleChannel = (channel: string) => {
    setBroadcastChannels(prev =>
      prev.includes(channel) ? prev.filter(c => c !== channel) : [...prev, channel]
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-red-400">
              National Disaster Warning Broadcast
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
            <span className="text-xs text-gray-400">Multi-Channel CAP Feeds Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Early Warning Center
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Automated geotechnical trigger rules, broadcast channels, and active disaster alerts.
          </p>
        </div>

        <button
          onClick={() => setShowBroadcastModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg transition-all"
        >
          <Megaphone size={15} />
          <span>Dispatch Emergency Broadcast</span>
        </button>
      </div>

      {/* Trigger Threshold Matrix */}
      <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-3 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#222] pb-2.5">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
            <Zap size={15} />
            <span>Automated Early Warning Trigger Rules (GSI & NDMA Standard)</span>
          </div>
          <span className="text-[10px] text-gray-500 font-mono">Continuous Rule Engine v1.0</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-800/40 space-y-1">
            <div className="text-amber-400 font-bold font-mono text-xs">YELLOW ADVISORY</div>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              24h Rain &gt; 65mm OR Soil Moisture &gt; 60%. Alerts highway maintenance teams to inspect drain culverts.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-orange-950/20 border border-orange-800/40 space-y-1">
            <div className="text-orange-400 font-bold font-mono text-xs">ORANGE WARNING</div>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              24h Rain &gt; 115mm OR Ground Displacement &gt; 1.5mm. Recommends restricting nighttime ghat road traffic.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-red-950/20 border border-red-800/40 space-y-1">
            <div className="text-red-400 font-bold font-mono text-xs">RED EMERGENCY</div>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              24h Rain &gt; 200mm OR Extensometer Shear &gt; 3mm. Triggers sirens, SMS broadcast, and evacuation to safe relief camps.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex items-center justify-between">
        <div className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">
          Active Warning Feeds ({alerts.length})
        </div>
        <div className="flex items-center gap-1.5">
          {(['ALL', 'EMERGENCY', 'WARNING', 'ADVISORY'] as const).map(sev => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all border ${
                filterSeverity === sev
                  ? 'bg-blue-600 text-white border-blue-500 shadow'
                  : 'bg-[#0c0c0c] text-gray-400 border-[#222] hover:text-gray-200'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Active Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#0c0c0c] border border-[#222] text-center text-xs text-gray-400">
            No active alerts matching this filter criteria.
          </div>
        ) : (
          filteredAlerts.map(alt => (
            <div
              key={alt.id}
              className={`p-5 rounded-2xl border transition-all space-y-3.5 shadow-xl relative overflow-hidden ${
                alt.severity === 'EMERGENCY'
                  ? 'bg-red-950/20 border-red-800/60'
                  : alt.severity === 'WARNING'
                  ? 'bg-orange-950/20 border-orange-800/60'
                  : 'bg-amber-950/20 border-amber-800/60'
              }`}
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#222] pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-gray-400 bg-[#050505] px-2 py-0.5 rounded border border-[#222]">
                    {alt.id}
                  </span>
                  <h3 className="font-extrabold text-base text-white">{alt.locationName}</h3>
                  <span className="text-xs text-gray-500 font-mono">({alt.region})</span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold border ${
                      alt.severity === 'EMERGENCY'
                        ? 'bg-red-600 text-white border-red-500'
                        : alt.severity === 'WARNING'
                        ? 'bg-orange-600 text-white border-orange-500'
                        : 'bg-amber-600 text-white border-amber-500'
                    }`}
                  >
                    {alt.severity} ALERT
                  </span>
                  <RiskBadge level={alt.riskLevel} score={alt.riskScore} size="sm" />
                </div>
              </div>

              {/* Recommended Action Box */}
              <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1 text-xs">
                <div className="text-[10px] font-mono text-blue-400 uppercase font-bold">
                  Recommended Evacuation & Safety Action
                </div>
                <p className="text-gray-200 font-medium leading-relaxed">{alt.recommendedAction}</p>
              </div>

              {/* Trigger Factors & Broadcast Channels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <div className="text-[10px] text-gray-400 font-mono uppercase">Telemetry Triggers:</div>
                  <div className="flex flex-wrap gap-1">
                    {alt.triggerFactors.map((f, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#050505] text-gray-300 border border-[#222]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-gray-400 font-mono uppercase">Dispatched Channels:</div>
                  <div className="flex flex-wrap gap-1">
                    {alt.broadcastChannels.map((ch, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#050505] text-blue-300 border border-blue-800/40 flex items-center gap-1"
                      >
                        <Radio size={10} />
                        <span>{ch}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#222] text-[11px] text-gray-400">
                <div className="flex items-center gap-2">
                  <span>Issued By: <strong className="text-gray-300">{alt.issuedBy}</strong></span>
                  <span>•</span>
                  <span>{new Date(alt.timestamp).toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-2">
                  {alt.status === 'ACTIVE' ? (
                    <button
                      onClick={() => updateAlertStatus(alt.id, 'ACKNOWLEDGED', user.name)}
                      className="px-3 py-1 rounded-lg bg-[#1a1a1a] hover:bg-[#222] text-gray-200 text-xs font-medium border border-[#333] transition-colors"
                    >
                      Acknowledge
                    </button>
                  ) : (
                    <span className="text-green-400 font-mono flex items-center gap-1">
                      <CheckCircle2 size={12} />
                      <span>{alt.status}</span>
                    </span>
                  )}
                  <button
                    onClick={() => setCurrentPage('safe-zones')}
                    className="px-3 py-1 rounded-lg bg-green-600 hover:bg-green-500 text-white text-xs font-semibold shadow transition-colors"
                  >
                    View Safe Routes
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Emergency Broadcast Modal */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form
            onSubmit={handleBroadcast}
            className="bg-[#0c0c0c] border border-[#222] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-[#222] pb-3">
              <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
                <Megaphone size={18} />
                <span>Issue Emergency Landslide Broadcast</span>
              </div>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-gray-300 font-semibold">Target Hazard Sector</label>
                <select
                  value={broadcastLocation}
                  onChange={e => setBroadcastLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#050505] border border-[#222] text-gray-200 focus:outline-none focus:border-blue-500"
                >
                  {locations.map(l => (
                    <option key={l.id} value={l.name}>
                      {l.name} ({l.region}) - {l.riskLevel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-gray-300 font-semibold">Alert Severity Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['ADVISORY', 'WARNING', 'EMERGENCY'] as const).map(sev => (
                    <button
                      key={sev}
                      type="button"
                      onClick={() => setBroadcastSeverity(sev)}
                      className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                        broadcastSeverity === sev
                          ? sev === 'EMERGENCY'
                            ? 'bg-red-600 text-white border-red-500'
                            : sev === 'WARNING'
                            ? 'bg-orange-600 text-white border-orange-500'
                            : 'bg-amber-600 text-white border-amber-500'
                          : 'bg-[#050505] text-gray-400 border-[#222]'
                      }`}
                    >
                      {sev}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-gray-300 font-semibold">Action & Evacuation Instructions</label>
                <textarea
                  rows={3}
                  required
                  value={broadcastAction}
                  onChange={e => setBroadcastAction(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#050505] border border-[#222] text-gray-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-gray-300 font-semibold">Multi-Channel Transmission Networks</label>
                <div className="grid grid-cols-2 gap-2">
                  {['SMS', 'APP_PUSH', 'NDMA_CAP', 'LOCAL_SIREN'].map(ch => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => toggleChannel(ch)}
                      className={`p-2 rounded-lg text-xs font-mono text-left border flex items-center justify-between ${
                        broadcastChannels.includes(ch)
                          ? 'bg-blue-950/30 border-blue-500 text-blue-300 font-bold'
                          : 'bg-[#050505] border-[#222] text-gray-400'
                      }`}
                    >
                      <span>{ch}</span>
                      {broadcastChannels.includes(ch) && <CheckCircle2 size={12} />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#222] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="px-4 py-2 rounded-xl bg-[#1a1a1a] text-gray-300 text-xs hover:bg-[#222]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg"
              >
                Transmit Alert Immediately
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
