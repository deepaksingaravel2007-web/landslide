import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileText,
  HeartPulse,
  LifeBuoy,
  MapPin,
  Navigation,
  Phone,
  Shield,
  Truck,
  Users,
  UtensilsCrossed
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SafeZone } from '../types';

export const SafeZonesPage: React.FC = () => {
  const { safeZones, selectedLocation, setSelectedLocation, locations, setCurrentPage } = useApp();
  const [selectedZone, setSelectedZone] = useState<SafeZone | null>(safeZones[0] || null);

  const [checklist, setChecklist] = useState<{ [key: string]: boolean }>({
    'water-torch': true,
    'first-aid': true,
    'docs-plastic': true,
    'powerbank': false,
    'whistle': false,
    'medicines': true
  });

  const toggleChecklist = (key: string) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-green-400">
              Community Evacuation Architecture
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <span className="text-xs text-gray-400">High-Ground Geo-Shelters</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Safe Zones & Evacuation Shelters
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Verified ridge-top relief camps, capacity occupancy, medical facilities, and emergency protocols.
          </p>
        </div>

        <button
          onClick={() => setCurrentPage('gis-map')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-colors"
        >
          <MapPin size={15} />
          <span>View Shelters on GIS Map</span>
        </button>
      </div>

      {/* Grid: Shelters on Left (7 cols) + Checklist & SOPs on Right (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Shelters (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">
            Registered Mountain Relief Centers ({safeZones.length})
          </div>

          <div className="space-y-3.5">
            {safeZones.map(sz => {
              const occupancyPct = Math.round((sz.currentOccupancy / sz.capacity) * 100);
              const isSelected = selectedZone?.id === sz.id;

              return (
                <div
                  key={sz.id}
                  onClick={() => setSelectedZone(sz)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3.5 shadow-lg relative group ${
                    isSelected
                      ? 'bg-green-950/20 border-green-500/70 ring-1 ring-green-500/30'
                      : 'bg-[#0c0c0c] border-[#222] hover:border-[#333]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-green-400 bg-green-950/40 px-2 py-0.5 rounded border border-green-800/40">
                          {sz.id}
                        </span>
                        <h3 className="font-extrabold text-base text-white group-hover:text-green-300 transition-colors">
                          {sz.name}
                        </h3>
                      </div>
                      <div className="text-xs text-gray-400 mt-1 flex items-center gap-1.5">
                        <MapPin size={12} className="text-blue-400" />
                        <span>Elevation: {sz.elevationM || sz.elevationMeters || 1850}m (Ridge Zone) • {sz.distanceKm || 3.2} km from sector</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0 font-mono">
                      <div className="text-sm font-bold text-green-400">
                        {sz.currentOccupancy} / {sz.capacity}
                      </div>
                      <div className="text-[10px] text-gray-500">Beds Occupied</div>
                    </div>
                  </div>

                  {/* Occupancy Meter */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-gray-400">
                      <span>Shelter Capacity Available</span>
                      <span>{100 - occupancyPct}% Available</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#050505] overflow-hidden border border-[#222]">
                      <div
                        className="h-full rounded-full bg-green-500 transition-all"
                        style={{ width: `${occupancyPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Facilities Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {sz.facilities.map((fac, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#050505] text-gray-300 border border-[#222]"
                      >
                        {fac}
                      </span>
                    ))}
                  </div>

                  {/* Route & Contact */}
                  <div className="p-3 rounded-xl bg-[#050505] border border-[#222] text-xs space-y-1">
                    <div className="text-blue-300 font-mono flex items-center gap-1 font-semibold">
                      <Navigation size={12} />
                      <span>Safe Route: {sz.safeAccessRoute || sz.evacuationRouteNotes || 'Ridge Crest Highway'}</span>
                    </div>
                    <div className="text-gray-400 text-[11px] flex items-center gap-2">
                      <Phone size={11} className="text-green-400" />
                      <span>Coordinator: {sz.contactOfficer || sz.contactPerson || 'EOC Relief Officer'} ({sz.contactPhone || sz.contactNumber || '1078'})</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Evacuation Preparation & Safety SOPs (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Emergency Go-Bag Checklist */}
          <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs border-b border-[#222] pb-2.5">
              <CheckCircle2 size={15} />
              <span>Emergency 15-Minute Evacuation Checklist</span>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { id: 'water-torch', label: 'Water bottle (1L per person) & LED flashlight' },
                { id: 'first-aid', label: 'Basic first-aid kit & antiseptic wipes' },
                { id: 'docs-plastic', label: 'Aadhaar card / ID proof in waterproof ziplock' },
                { id: 'powerbank', label: 'Fully charged phone powerbank & charging cable' },
                { id: 'whistle', label: 'Emergency rescue whistle (for signaling search teams)' },
                { id: 'medicines', label: 'Essential daily prescription medicines (3-day supply)' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklist(item.id)}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                    checklist[item.id]
                      ? 'bg-green-950/30 border-green-700/50 text-green-300'
                      : 'bg-[#050505] border-[#222] text-gray-400'
                  }`}
                >
                  <span className="text-xs">{item.label}</span>
                  <CheckCircle2
                    size={15}
                    className={checklist[item.id] ? 'text-green-400' : 'text-gray-600'}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Standard Operating Procedures */}
          <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-3.5 shadow-xl">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs border-b border-[#222] pb-2.5">
              <Shield size={15} />
              <span>NDMA Landslide Evacuation Guidelines</span>
            </div>

            <ul className="space-y-2.5 text-xs text-gray-300">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>
                  <strong>Move to high ground immediately:</strong> Never run downhill or seek shelter in stream gullies or drainage ravines.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>
                  <strong>Stay alert for unusual sounds:</strong> Cracking trees, rolling boulders, or sudden change from clear to muddy stream water.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>
                  <strong>Turn off utilities:</strong> Shut off main electricity switches and LPG gas valves before evacuating your home.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
