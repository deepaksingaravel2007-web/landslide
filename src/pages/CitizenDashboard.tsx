import React from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle,
  CloudRain,
  Compass,
  Droplets,
  ExternalLink,
  Flame,
  LifeBuoy,
  MapPin,
  Mountain,
  PhoneCall,
  Radio,
  Shield,
  ShieldAlert,
  Thermometer,
  Wind
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RiskBadge } from '../components/RiskBadge';
import { GisMap } from '../components/GisMap';

export const CitizenDashboard: React.FC = () => {
  const { locations, selectedLocation, setSelectedLocation, alerts, citizenReports, safeZones, setCurrentPage, user } = useApp();

  const activeZone = selectedLocation || locations[0] || {
    id: 'loc-1',
    name: 'Nilgiris Upper Ridge',
    state: 'Tamil Nadu',
    region: 'Western Ghats',
    lat: 11.41,
    lng: 76.7,
    elevation: 2240,
    slopeAngle: 36,
    rainfall24h: 78,
    rainfall7d: 210,
    soilMoisture: 72,
    temperature: 17,
    groundDisplacementMm: 1.4,
    vibrationHz: 2.1,
    historicalFrequency: 7,
    riskScore: 68,
    riskLevel: 'HIGH' as const,
    alertStatus: 'WARNING',
    lastUpdated: new Date().toISOString()
  };

  const nearbySafeZones = safeZones.slice(0, 3);
  const relevantAlerts = alerts.filter(a => (a.locationId === activeZone.id || a.locationName === activeZone.name) && a.status === 'ACTIVE');

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Location Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
              Community Safety Hub
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span className="text-xs text-gray-400">Live Geo-telemetry</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Citizen Risk Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Real-time slope stability status, emergency advisories, and designated evacuation shelters for your sector.
          </p>
        </div>

        {/* Location & Profile Dropdown */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-blue-400 shrink-0" />
            <select
              value={activeZone.id}
              onChange={e => {
                const found = locations.find(l => l.id === e.target.value);
                if (found) setSelectedLocation(found);
              }}
              className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs font-semibold focus:outline-none focus:border-blue-500 shadow-md"
            >
              {locations.map(l => (
                <option key={l.id} value={l.id}>
                  {l.name} ({l.region}) - {l.riskLevel}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setCurrentPage('login')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-xs text-zinc-300 hover:text-white transition-colors"
            title="Manage account / Switch role"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="font-medium text-[11px] truncate max-w-[120px]">{user.name.split(' ')[0]}</span>
          </button>
        </div>
      </div>

      {/* Main Status Hero Card */}
      <div
        className={`p-6 rounded-2xl border transition-all shadow-xl relative overflow-hidden ${
          activeZone.riskLevel === 'CRITICAL'
            ? 'bg-red-950/20 border-red-900/60 shadow-red-950/30'
            : activeZone.riskLevel === 'HIGH'
            ? 'bg-orange-950/20 border-orange-900/60 shadow-orange-950/20'
            : activeZone.riskLevel === 'MODERATE'
            ? 'bg-yellow-950/20 border-yellow-900/60 shadow-yellow-950/20'
            : 'bg-green-950/20 border-green-900/50 shadow-green-950/20'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <RiskBadge level={activeZone.riskLevel} score={activeZone.riskScore} size="lg" pulse />
              <span className="text-xs font-mono text-gray-400 bg-[#0c0c0c] px-2.5 py-1 rounded-md border border-[#222]">
                {activeZone.region}, {activeZone.state}
              </span>
              <span className="text-xs font-mono text-gray-400 bg-[#0c0c0c] px-2.5 py-1 rounded-md border border-[#222]">
                Lat: {activeZone.lat}° | Lng: {activeZone.lng}°
              </span>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{activeZone.name}</h2>
              <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-2xl leading-relaxed">
                {activeZone.riskLevel === 'CRITICAL'
                  ? 'CRITICAL RED ALERT: Extreme pore saturation & high ground shear detected. Avoid all ghat roads and initiate evacuation to ridge-top relief shelters immediately.'
                  : activeZone.riskLevel === 'HIGH'
                  ? 'ORANGE WARNING: Heavy accumulated precipitation has saturated the colluvial soil mantle. High hazard of localized debris flow along steep cut slopes.'
                  : activeZone.riskLevel === 'MODERATE'
                  ? 'YELLOW ADVISORY: Moderate rainfall observed. Ground conditions stable but drainage culverts should be monitored for sudden mud accumulation.'
                  : 'GREEN SAFE: Baseline geotechnical telemetry indicates normal factor of safety. No immediate landslide trigger detected.'}
              </p>
            </div>
          </div>

          {/* Quick Action buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => setCurrentPage('safe-zones')}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-green-600 hover:bg-green-500 text-white shadow-md flex items-center gap-2 transition-colors"
            >
              <LifeBuoy size={15} />
              <span>Evacuate to Safe Zone</span>
            </button>
            <button
              onClick={() => setCurrentPage('report-incident')}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#161616] hover:bg-[#202020] text-gray-200 border border-[#2a2a2a] flex items-center gap-2 transition-colors"
            >
              <Camera size={15} className="text-blue-400" />
              <span>Report Local Cracks</span>
            </button>
          </div>
        </div>

        {/* Live Sensor Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 pt-6 border-t border-[#222]">
          <div className="p-3 rounded-xl bg-[#0c0c0c] border border-[#222]">
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <CloudRain size={14} className="text-blue-400" />
              <span>24h Rainfall</span>
            </div>
            <div className="text-lg font-bold font-mono text-white mt-1">
              {activeZone.rainfall24h} <span className="text-xs font-normal text-gray-400">mm</span>
            </div>
            <div className="text-[10px] text-gray-500 mt-0.5">7-day: {activeZone.rainfall7d} mm</div>
          </div>

          <div className="p-3 rounded-xl bg-[#0c0c0c] border border-[#222]">
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <Droplets size={14} className="text-blue-400" />
              <span>Soil Moisture</span>
            </div>
            <div className="text-lg font-bold font-mono text-white mt-1">
              {activeZone.soilMoisture} <span className="text-xs font-normal text-gray-400">%</span>
            </div>
            <div className="text-[10px] text-gray-500 mt-0.5">
              {activeZone.soilMoisture > 75 ? 'Pore Saturated' : 'Normal drainage'}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#0c0c0c] border border-[#222]">
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <Mountain size={14} className="text-amber-400" />
              <span>Slope Angle</span>
            </div>
            <div className="text-lg font-bold font-mono text-white mt-1">
              {activeZone.slopeAngle} <span className="text-xs font-normal text-gray-400">deg</span>
            </div>
            <div className="text-[10px] text-gray-500 mt-0.5">Steep colluvial gradient</div>
          </div>

          <div className="p-3 rounded-xl bg-[#0c0c0c] border border-[#222]">
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <Compass size={14} className="text-green-400" />
              <span>Elevation</span>
            </div>
            <div className="text-lg font-bold font-mono text-white mt-1">
              {activeZone.elevation} <span className="text-xs font-normal text-gray-400">m MSL</span>
            </div>
            <div className="text-[10px] text-gray-500 mt-0.5">Highland ridge zone</div>
          </div>

          <div className="p-3 rounded-xl bg-[#0c0c0c] border border-[#222]">
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <Activity size={14} className="text-red-400" />
              <span>Extensometer</span>
            </div>
            <div className="text-lg font-bold font-mono text-white mt-1">
              {activeZone.groundDisplacementMm} <span className="text-xs font-normal text-gray-400">mm</span>
            </div>
            <div className="text-[10px] text-gray-500 mt-0.5">Subterranean shear</div>
          </div>

          <div className="p-3 rounded-xl bg-[#0c0c0c] border border-[#222]">
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <Thermometer size={14} className="text-purple-400" />
              <span>Ambient Temp</span>
            </div>
            <div className="text-lg font-bold font-mono text-white mt-1">
              {activeZone.temperature} <span className="text-xs font-normal text-gray-400">°C</span>
            </div>
            <div className="text-[10px] text-gray-500 mt-0.5">Microclimate sensor</div>
          </div>
        </div>
      </div>

      {/* Grid: GIS Map & Safe Shelters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Mini GIS Map */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-blue-400" />
              <h3 className="font-bold text-sm text-gray-100">Live Spatial Hazard Map</h3>
            </div>
            <button
              onClick={() => setCurrentPage('gis-map')}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
            >
              <span>Full Screen GIS</span>
              <ArrowRight size={12} />
            </button>
          </div>
          <GisMap height="h-[380px]" showFilters={false} />
        </div>

        {/* Right 1 Col: Nearby Safe Shelters & Emergency Contacts */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#111] border border-[#222] space-y-3">
            <div className="flex items-center justify-between border-b border-[#222] pb-2">
              <div className="flex items-center gap-2 text-green-400 font-bold text-xs">
                <LifeBuoy size={16} />
                <span>Designated Evacuation Centers</span>
              </div>
              <span className="text-[10px] text-gray-500 font-mono">
                {nearbySafeZones.length} shelters
              </span>
            </div>

            <div className="space-y-2.5">
              {nearbySafeZones.length === 0 ? (
                <p className="text-xs text-gray-400">No designated shelters registered for this exact sector code.</p>
              ) : (
                nearbySafeZones.map(sz => (
                  <div key={sz.id} className="p-3 rounded-xl bg-[#0c0c0c] border border-[#222] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-xs text-gray-200">{sz.name}</div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-950/40 text-green-400 border border-green-800/40 font-mono">
                        {sz.currentOccupancy}/{sz.capacity} Beds
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-400 flex items-center gap-1">
                      <MapPin size={11} className="text-blue-400 shrink-0" />
                      <span>{sz.distanceKm || 3.5} km away ({sz.estimatedTravelTime || '15 mins travel'})</span>
                    </div>
                    <div className="text-[10px] text-blue-400 font-mono">
                      Safe Route: {sz.safeAccessRoute || sz.evacuationRouteNotes || 'NH-181 High-Ridge Corridor'}
                    </div>
                  </div>
                ))
              )}
            </div>

            <button
              onClick={() => setCurrentPage('safe-zones')}
              className="w-full py-2 rounded-lg bg-[#161616] hover:bg-[#222] text-xs font-semibold text-gray-200 border border-[#2a2a2a] transition-colors block text-center"
            >
              View All Safe Shelters & Checklist
            </button>
          </div>

          {/* Emergency Hotlines Box */}
          <div className="p-4 rounded-2xl bg-red-950/20 border border-red-900/40 space-y-2.5">
            <div className="flex items-center gap-2 text-red-400 font-bold text-xs">
              <PhoneCall size={16} />
              <span>Disaster Helpline Numbers</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded bg-[#0c0c0c] border border-[#222]">
                <div className="text-[10px] text-gray-500">National Disaster Helpline</div>
                <div className="text-red-400 font-bold mt-0.5">1078 / 112</div>
              </div>
              <div className="p-2.5 rounded bg-[#0c0c0c] border border-[#222]">
                <div className="text-[10px] text-gray-500">District EOC Hotline</div>
                <div className="text-red-400 font-bold mt-0.5">1077</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
