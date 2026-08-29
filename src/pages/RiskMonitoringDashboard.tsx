import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowUpDown,
  CheckCircle,
  CloudRain,
  Compass,
  Cpu,
  Droplets,
  ExternalLink,
  Filter,
  Layers,
  MapPin,
  Mountain,
  RefreshCw,
  Search,
  ShieldAlert,
  Thermometer,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RiskBadge } from '../components/RiskBadge';
import { LocationZone, RiskLevel } from '../types';

export const RiskMonitoringDashboard: React.FC = () => {
  const { locations, selectedLocation, setSelectedLocation, refreshData, isLoading, setCurrentPage } = useApp();
  const [filterLevel, setFilterLevel] = useState<'ALL' | RiskLevel>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'riskScore' | 'rainfall24h' | 'soilMoisture' | 'groundDisplacementMm'>('riskScore');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredLocations = locations
    .filter(loc => {
      const matchFilter = filterLevel === 'ALL' || loc.riskLevel === filterLevel;
      const matchSearch =
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.state.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    })
    .sort((a, b) => {
      const valA = a[sortBy];
      const valB = b[sortBy];
      if (sortOrder === 'desc') {
        return (valB as number) - (valA as number);
      }
      return (valA as number) - (valB as number);
    });

  const criticalCount = locations.filter(l => l.riskLevel === 'CRITICAL').length;
  const highCount = locations.filter(l => l.riskLevel === 'HIGH').length;
  const moderateCount = locations.filter(l => l.riskLevel === 'MODERATE').length;
  const lowCount = locations.filter(l => l.riskLevel === 'LOW').length;

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
              Sensor Telemetry Array
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
            <span className="text-xs text-gray-400">IoT Geophones & Piezometers Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Real-Time Risk Monitoring
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Continuous multi-sensor geotechnical surveillance across Western Ghats and Himalayan hill corridors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => refreshData()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111] hover:bg-[#181818] text-gray-200 border border-[#2a2a2a] text-xs font-medium transition-colors"
          >
            <RefreshCw size={13} className={isLoading ? 'animate-spin' : ''} />
            <span>Sync Feeds</span>
          </button>
          <button
            onClick={() => setCurrentPage('gis-map')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors shadow-md"
          >
            <MapPin size={13} />
            <span>View on GIS Map</span>
          </button>
        </div>
      </div>

      {/* Aggregate Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-red-950/20 border border-red-900/40 space-y-1">
          <div className="text-xs font-mono text-red-400 font-bold flex items-center justify-between">
            <span>CRITICAL EMERGENCY</span>
            <ShieldAlert size={15} />
          </div>
          <div className="text-2xl font-bold font-mono text-white">{criticalCount}</div>
          <div className="text-[10px] text-gray-500">Immediate evacuation advisory</div>
        </div>

        <div className="p-4 rounded-2xl bg-orange-950/20 border border-orange-900/40 space-y-1">
          <div className="text-xs font-mono text-orange-400 font-bold flex items-center justify-between">
            <span>HIGH WARNING</span>
            <AlertTriangle size={15} />
          </div>
          <div className="text-2xl font-bold font-mono text-white">{highCount}</div>
          <div className="text-[10px] text-gray-500">Pore saturation threshold breach</div>
        </div>

        <div className="p-4 rounded-2xl bg-yellow-950/20 border border-yellow-900/40 space-y-1">
          <div className="text-xs font-mono text-yellow-400 font-bold flex items-center justify-between">
            <span>MODERATE ADVISORY</span>
            <Activity size={15} />
          </div>
          <div className="text-2xl font-bold font-mono text-white">{moderateCount}</div>
          <div className="text-[10px] text-gray-500">Continuous drainage monitoring</div>
        </div>

        <div className="p-4 rounded-2xl bg-green-950/20 border border-green-900/40 space-y-1">
          <div className="text-xs font-mono text-green-400 font-bold flex items-center justify-between">
            <span>LOW BASELINE</span>
            <CheckCircle size={15} />
          </div>
          <div className="text-2xl font-bold font-mono text-white">{lowCount}</div>
          <div className="text-[10px] text-gray-500">Factor of safety &gt; 1.5</div>
        </div>
      </div>

      {/* Filter and Sort Toolbar */}
      <div className="p-3.5 rounded-2xl bg-[#111] border border-[#222] flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Search */}
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search hill stations or states..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#0c0c0c] border border-[#222] text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 text-xs"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {(['ALL', 'LOW', 'MODERATE', 'HIGH', 'CRITICAL'] as const).map(lvl => (
            <button
              key={lvl}
              onClick={() => setFilterLevel(lvl)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-all border ${
                filterLevel === lvl
                  ? lvl === 'CRITICAL'
                    ? 'bg-red-600 text-white border-red-500 shadow'
                    : lvl === 'HIGH'
                    ? 'bg-orange-600 text-white border-orange-500 shadow'
                    : lvl === 'MODERATE'
                    ? 'bg-yellow-600 text-white border-yellow-500 shadow'
                    : lvl === 'LOW'
                    ? 'bg-green-600 text-white border-green-500 shadow'
                    : 'bg-blue-600 text-white border-blue-500 shadow'
                  : 'bg-[#0c0c0c] text-gray-400 border-[#222] hover:text-gray-200'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-[11px]">Sort by:</span>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="px-2.5 py-1 rounded-lg bg-[#0c0c0c] border border-[#222] text-gray-200 text-xs focus:outline-none focus:border-blue-500"
          >
            <option value="riskScore">Risk Score</option>
            <option value="rainfall24h">24h Rainfall</option>
            <option value="soilMoisture">Soil Moisture</option>
            <option value="groundDisplacementMm">Ground Movement</option>
          </select>
          <button
            onClick={() => setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'))}
            className="p-1 rounded-lg bg-[#0c0c0c] border border-[#222] text-gray-300 hover:bg-[#161616]"
            title="Toggle sort direction"
          >
            <ArrowUpDown size={13} />
          </button>
        </div>
      </div>

      {/* Location Telemetry Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredLocations.map(loc => (
          <div
            key={loc.id}
            onClick={() => setSelectedLocation(loc)}
            className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-3 relative group ${
              loc.riskLevel === 'CRITICAL'
                ? 'bg-red-950/15 border-red-900/40 hover:border-red-600'
                : loc.riskLevel === 'HIGH'
                ? 'bg-orange-950/15 border-orange-900/40 hover:border-orange-600'
                : loc.riskLevel === 'MODERATE'
                ? 'bg-yellow-950/15 border-yellow-900/40 hover:border-yellow-600'
                : 'bg-[#111] border-[#222] hover:border-[#333]'
            }`}
          >
            {/* Card Header */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-bold text-sm text-gray-100 group-hover:text-blue-400 transition-colors">
                  {loc.name}
                </h3>
                <div className="text-[11px] text-gray-400">
                  {loc.region}, {loc.state}
                </div>
              </div>
              <RiskBadge level={loc.riskLevel} score={loc.riskScore} size="sm" pulse />
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div className="p-2 rounded-lg bg-[#0c0c0c] border border-[#222]">
                <div className="text-[10px] text-gray-500 flex items-center gap-1">
                  <CloudRain size={11} className="text-blue-400" />
                  <span>Rain 24h</span>
                </div>
                <div className="font-bold text-gray-200 mt-0.5">{loc.rainfall24h} mm</div>
              </div>

              <div className="p-2 rounded-lg bg-[#0c0c0c] border border-[#222]">
                <div className="text-[10px] text-gray-500 flex items-center gap-1">
                  <Droplets size={11} className="text-blue-400" />
                  <span>Moisture</span>
                </div>
                <div className="font-bold text-gray-200 mt-0.5">{loc.soilMoisture}%</div>
              </div>

              <div className="p-2 rounded-lg bg-[#0c0c0c] border border-[#222]">
                <div className="text-[10px] text-gray-500 flex items-center gap-1">
                  <Mountain size={11} className="text-amber-400" />
                  <span>Slope</span>
                </div>
                <div className="font-bold text-gray-200 mt-0.5">{loc.slopeAngle}°</div>
              </div>

              <div className="p-2 rounded-lg bg-[#0c0c0c] border border-[#222]">
                <div className="text-[10px] text-gray-500 flex items-center gap-1">
                  <Activity size={11} className="text-red-400" />
                  <span>Displacement</span>
                </div>
                <div className="font-bold text-gray-200 mt-0.5">{loc.groundDisplacementMm} mm</div>
              </div>
            </div>

            {/* Progress Bar for Risk Score */}
            <div className="space-y-1 pt-1">
              <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono">
                <span>Hazard Potential</span>
                <span className="font-bold text-gray-200">{loc.riskScore}/100</span>
              </div>
              <div className="h-1.5 rounded-full bg-[#0c0c0c] overflow-hidden border border-[#222]">
                <div
                  className={`h-full rounded-full transition-all ${
                    loc.riskLevel === 'CRITICAL'
                      ? 'bg-red-500'
                      : loc.riskLevel === 'HIGH'
                      ? 'bg-orange-500'
                      : loc.riskLevel === 'MODERATE'
                      ? 'bg-yellow-500'
                      : 'bg-green-500'
                  }`}
                  style={{ width: `${loc.riskScore}%` }}
                />
              </div>
            </div>

            {/* Card Footer */}
            <div className="flex items-center justify-between pt-1 text-[10px] text-gray-500 border-t border-[#222]">
              <span>Updated: {new Date(loc.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              <button
                onClick={e => {
                  e.stopPropagation();
                  setSelectedLocation(loc);
                  setCurrentPage('ai-prediction');
                }}
                className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-0.5"
              >
                <span>AI Predict</span>
                <ExternalLink size={10} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
