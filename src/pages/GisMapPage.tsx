import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Compass,
  Cpu,
  Download,
  ExternalLink,
  Filter,
  Layers,
  LifeBuoy,
  MapPin,
  Maximize2,
  Mountain,
  Navigation,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  Wind
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GisMap } from '../components/GisMap';
import { RiskBadge } from '../components/RiskBadge';
import { LocationZone } from '../types';

export const GisMapPage: React.FC = () => {
  const { locations, selectedLocation, setSelectedLocation, setCurrentPage } = useApp();
  const [selectedZone, setSelectedZone] = useState<LocationZone | null>(
    selectedLocation || locations[0] || null
  );

  const activeZone = selectedZone || selectedLocation || locations[0];

  const handleSelect = (loc: LocationZone) => {
    setSelectedZone(loc);
    setSelectedLocation(loc);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
              Spatial Intelligence
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span className="text-xs text-gray-400">Geospatial Hazard Radius Mapping</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Interactive GIS Landslide Map
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Real-time GIS surveillance with color-coded risk polygons, elevation contours, and multi-sensor overlays.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage('ai-prediction')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111] hover:bg-[#181818] text-gray-200 border border-[#2a2a2a] text-xs font-semibold transition-colors"
          >
            <Cpu size={14} className="text-blue-400" />
            <span>AI Risk Sandbox</span>
          </button>
          <button
            onClick={() => setCurrentPage('safe-zones')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-green-600 hover:bg-green-500 text-white text-xs font-bold transition-colors shadow-md"
          >
            <LifeBuoy size={14} />
            <span>Evacuation Zones</span>
          </button>
        </div>
      </div>

      {/* Main Map + Side Details Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Full Map Canvas (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <GisMap onSelectLocation={handleSelect} height="h-[580px]" showFilters={true} />

          {/* Quick Info bar below map */}
          <div className="p-3.5 rounded-xl bg-[#0c0c0c] border border-[#222] flex flex-wrap items-center justify-between gap-3 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <span>{locations.length} Geotechnical Observation Sectors Monitored</span>
            </div>
            <div className="text-[11px] font-mono text-gray-500">
              CRS: WGS 84 (EPSG:4326) | Vector Radar Polygons Active
            </div>
          </div>
        </div>

        {/* Right Details Panel (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          {activeZone ? (
            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
              <div className="flex items-start justify-between gap-2 border-b border-[#222] pb-3">
                <div>
                  <h3 className="font-extrabold text-base text-white">{activeZone.name}</h3>
                  <div className="text-xs text-gray-400">
                    {activeZone.region}, {activeZone.state}
                  </div>
                </div>
                <RiskBadge level={activeZone.riskLevel} score={activeZone.riskScore} size="md" pulse />
              </div>

              {/* Coordinates and Alert Status */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-[#050505] border border-[#222]">
                  <div className="text-[10px] text-gray-500">Coordinates</div>
                  <div className="font-bold text-gray-200 mt-0.5">
                    {activeZone.lat}°, {activeZone.lng}°
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#050505] border border-[#222]">
                  <div className="text-[10px] text-gray-500">Alert Level</div>
                  <div className="font-bold text-blue-400 mt-0.5">{activeZone.alertStatus}</div>
                </div>
              </div>

              {/* Sensor Data Grid */}
              <div className="space-y-2 pt-1 text-xs">
                <div className="text-[11px] font-bold text-gray-300 uppercase tracking-wider font-mono">
                  Live Field Telemetry
                </div>
                <div className="space-y-2 font-mono text-[11px]">
                  <div className="p-2 rounded-lg bg-[#050505] border border-[#222] flex justify-between">
                    <span className="text-gray-400">24h Rainfall:</span>
                    <span className="font-bold text-blue-400">{activeZone.rainfall24h} mm</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#050505] border border-[#222] flex justify-between">
                    <span className="text-gray-400">7-Day Rainfall:</span>
                    <span className="font-bold text-blue-400">{activeZone.rainfall7d} mm</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#050505] border border-[#222] flex justify-between">
                    <span className="text-gray-400">Soil Moisture:</span>
                    <span className="font-bold text-blue-300">{activeZone.soilMoisture}%</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#050505] border border-[#222] flex justify-between">
                    <span className="text-gray-400">Slope Gradient:</span>
                    <span className="font-bold text-amber-400">{activeZone.slopeAngle}°</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#050505] border border-[#222] flex justify-between">
                    <span className="text-gray-400">Elevation:</span>
                    <span className="font-bold text-green-400">{activeZone.elevation} m</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#050505] border border-[#222] flex justify-between">
                    <span className="text-gray-400">Ground Displacement:</span>
                    <span className="font-bold text-red-400">{activeZone.groundDisplacementMm} mm</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 border-t border-[#222]">
                <button
                  onClick={() => {
                    setSelectedLocation(activeZone);
                    setCurrentPage('ai-prediction');
                  }}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Cpu size={14} />
                  <span>Run AI Prediction on this Sector</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedLocation(activeZone);
                    setCurrentPage('citizen-dashboard');
                  }}
                  className="w-full py-2 rounded-xl bg-[#161616] hover:bg-[#202020] text-gray-200 text-xs font-semibold border border-[#2a2a2a] transition-colors block text-center"
                >
                  Open Citizen View
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-[#0c0c0c] border border-[#222] text-center text-gray-400 text-xs">
              Click any pin on the map to inspect telemetry details.
            </div>
          )}

          {/* Quick Monitored Sectors Selector List */}
          <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-2.5">
            <div className="text-xs font-bold text-gray-300 uppercase tracking-wider font-mono">
              Quick Sector Directory
            </div>
            <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
              {locations.map(loc => (
                <button
                  key={loc.id}
                  onClick={() => handleSelect(loc)}
                  className={`w-full p-2 rounded-lg text-left text-xs flex items-center justify-between transition-colors border ${
                    activeZone?.id === loc.id
                      ? 'bg-blue-950/40 border-blue-600/60 text-blue-300 font-semibold'
                      : 'bg-[#050505] border-[#222] text-gray-300 hover:bg-[#161616]'
                  }`}
                >
                  <span className="truncate">{loc.name}</span>
                  <RiskBadge level={loc.riskLevel} score={loc.riskScore} size="sm" showIcon={false} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
