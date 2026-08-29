import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Compass,
  Crosshair,
  Filter,
  Info,
  Layers,
  MapPin,
  Maximize2,
  Navigation,
  RefreshCw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Wind
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LocationZone, RiskLevel } from '../types';
import { RiskBadge } from './RiskBadge';

export const GisMap: React.FC<{
  onSelectLocation?: (loc: LocationZone) => void;
  height?: string;
  showFilters?: boolean;
}> = ({ onSelectLocation, height = 'h-[540px]', showFilters = true }) => {
  const { locations, selectedLocation, setSelectedLocation, setCurrentPage } = useApp();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const circlesLayerRef = useRef<L.LayerGroup | null>(null);

  const [filterLevel, setFilterLevel] = useState<'ALL' | RiskLevel>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapLayer, setMapLayer] = useState<'dark' | 'osm' | 'topo'>('dark');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    // Center on India (Nilgiris/Western Ghats region initially)
    const map = L.map(mapContainerRef.current, {
      center: [15.5, 77.5],
      zoom: 6,
      zoomControl: true
    });

    mapInstanceRef.current = map;

    const markersLayer = L.layerGroup().addTo(map);
    const circlesLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;
    circlesLayerRef.current = circlesLayer;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Base Tile Layer
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove existing tile layers
    map.eachLayer(layer => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    let tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    let attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>';

    if (mapLayer === 'osm') {
      tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      attribution = '&copy; OpenStreetMap contributors';
    } else if (mapLayer === 'topo') {
      tileUrl = 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png';
      attribution = '&copy; OpenTopoMap &copy; OpenStreetMap';
    }

    L.tileLayer(tileUrl, {
      maxZoom: 19,
      attribution
    }).addTo(map);
  }, [mapLayer]);

  // Render Markers & Risk Radius Circles
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    const circlesLayer = circlesLayerRef.current;

    if (!map || !markersLayer || !circlesLayer) return;

    markersLayer.clearLayers();
    circlesLayer.clearLayers();

    const filtered = locations.filter(loc => {
      const matchFilter = filterLevel === 'ALL' || loc.riskLevel === filterLevel;
      const matchSearch =
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.state.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });

    filtered.forEach(loc => {
      let pinColor = '#22c55e'; // Green
      let circleFill = '#22c55e';
      let radius = 7000;

      if (loc.riskLevel === 'MODERATE') {
        pinColor = '#eab308';
        circleFill = '#eab308';
        radius = 12000;
      } else if (loc.riskLevel === 'HIGH') {
        pinColor = '#f97316';
        circleFill = '#f97316';
        radius = 18000;
      } else if (loc.riskLevel === 'CRITICAL') {
        pinColor = '#ef4444';
        circleFill = '#ef4444';
        radius = 24000;
      }

      // Animated threat hazard circle
      const circle = L.circle([loc.lat, loc.lng], {
        color: pinColor,
        fillColor: circleFill,
        fillOpacity: loc.riskLevel === 'CRITICAL' ? 0.25 : 0.12,
        weight: loc.riskLevel === 'CRITICAL' ? 2 : 1.5,
        radius,
        dashArray: loc.riskLevel === 'CRITICAL' ? undefined : '4, 4'
      });
      circle.addTo(circlesLayer);

      // Custom DivIcon
      const customIcon = L.divIcon({
        className: 'custom-gis-pin',
        html: `
          <div style="position: relative; display: flex; align-items: center; justify-content: center; cursor: pointer;">
            ${
              loc.riskLevel === 'CRITICAL'
                ? `<div style="position: absolute; width: 32px; height: 32px; border-radius: 9999px; background: rgba(239, 68, 68, 0.4); animation: radar-pulse 2s infinite;"></div>`
                : ''
            }
            <div style="
              width: 26px;
              height: 26px;
              border-radius: 6px;
              background: #080808;
              border: 1.5px solid ${pinColor};
              color: ${pinColor};
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: 800;
              font-size: 11px;
              box-shadow: 0 4px 12px rgba(0,0,0,0.8);
            ">
              ${loc.riskScore}
            </div>
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });

      const marker = L.marker([loc.lat, loc.lng], { icon: customIcon });

      const popupHtml = `
        <div style="font-family: system-ui, sans-serif; min-width: 220px; padding: 4px; background: #0c0c0c; color: #eee; border-radius: 8px;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px; border-bottom: 1px solid #222; padding-bottom: 6px;">
            <div>
              <div style="font-size: 13px; font-weight: 700; color: #fff;">${loc.name}</div>
              <div style="font-size: 11px; color: #888;">${loc.region}, ${loc.state}</div>
            </div>
            <span style="
              font-size: 10px;
              font-weight: 700;
              padding: 2px 6px;
              border-radius: 4px;
              background: ${pinColor}22;
              color: ${pinColor};
              border: 1px solid ${pinColor}55;
            ">${loc.riskLevel}</span>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; font-size: 11px; margin-bottom: 8px; color: #ccc;">
            <div><strong>Rain 24h:</strong> ${loc.rainfall24h} mm</div>
            <div><strong>Moisture:</strong> ${loc.soilMoisture}%</div>
            <div><strong>Slope:</strong> ${loc.slopeAngle}°</div>
            <div><strong>Elevation:</strong> ${loc.elevation} m</div>
            <div><strong>Ground disp:</strong> ${loc.groundDisplacementMm} mm</div>
            <div><strong>Alert:</strong> ${loc.alertStatus}</div>
          </div>

          <div style="font-size: 10px; color: #666; margin-bottom: 6px;">
            Updated: ${new Date(loc.lastUpdated).toLocaleTimeString()}
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);

      marker.on('click', () => {
        setSelectedLocation(loc);
        if (onSelectLocation) onSelectLocation(loc);
      });

      marker.addTo(markersLayer);
    });
  }, [locations, filterLevel, searchQuery]);

  // Center on selected location
  useEffect(() => {
    if (selectedLocation && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([selectedLocation.lat, selectedLocation.lng], 9, {
        duration: 1.2
      });
    }
  }, [selectedLocation?.id]);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserCoords(coords);
        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo([coords.lat, coords.lng], 10);
          L.marker([coords.lat, coords.lng], {
            icon: L.divIcon({
              className: 'user-pin',
              html: `<div style="width: 14px; height: 14px; border-radius: 9999px; background: #3b82f6; border: 2px solid white; box-shadow: 0 0 10px #3b82f6;"></div>`,
              iconSize: [14, 14],
              iconAnchor: [7, 7]
            })
          })
            .bindPopup('<b>Your Current Location</b>')
            .addTo(mapInstanceRef.current);
        }
      },
      err => {
        console.warn('Geolocation denied or failed:', err);
      }
    );
  };

  const handleFitBounds = () => {
    if (!mapInstanceRef.current || locations.length === 0) return;
    const bounds = L.latLngBounds(locations.map(l => [l.lat, l.lng]));
    mapInstanceRef.current.fitBounds(bounds, { padding: [40, 40] });
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-[#222] bg-[#080808] shadow-xl flex flex-col">
      {/* Top Map Control Bar */}
      {showFilters && (
        <div className="p-3 bg-[#0c0c0c] border-b border-[#222] flex flex-wrap items-center justify-between gap-2.5 z-10 text-xs">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search hill stations or states..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#050505] border border-[#222] text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 text-xs"
            />
          </div>

          {/* Risk Level Filter Chips */}
          <div className="flex items-center gap-1 overflow-x-auto py-0.5">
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
                    : 'bg-[#050505] text-gray-400 border-[#222] hover:text-gray-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {/* Layer and Tool Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Tile Layer Selector */}
            <div className="flex items-center bg-[#050505] p-0.5 rounded-lg border border-[#222]">
              <button
                onClick={() => setMapLayer('dark')}
                className={`px-2 py-1 rounded text-[10px] font-semibold ${
                  mapLayer === 'dark' ? 'bg-[#1e1e1e] text-blue-400' : 'text-gray-400'
                }`}
                title="Dark Matter Disaster Base"
              >
                Dark
              </button>
              <button
                onClick={() => setMapLayer('topo')}
                className={`px-2 py-1 rounded text-[10px] font-semibold ${
                  mapLayer === 'topo' ? 'bg-[#1e1e1e] text-blue-400' : 'text-gray-400'
                }`}
                title="Topographic Elevation Relief"
              >
                Topo
              </button>
              <button
                onClick={() => setMapLayer('osm')}
                className={`px-2 py-1 rounded text-[10px] font-semibold ${
                  mapLayer === 'osm' ? 'bg-[#1e1e1e] text-blue-400' : 'text-gray-400'
                }`}
                title="Standard OpenStreetMap"
              >
                OSM
              </button>
            </div>

            <button
              onClick={handleLocateMe}
              className="p-1.5 rounded-lg bg-[#050505] border border-[#222] hover:bg-[#161616] text-gray-300 transition-colors"
              title="Locate My Position"
            >
              <Crosshair size={13} />
            </button>
            <button
              onClick={handleFitBounds}
              className="p-1.5 rounded-lg bg-[#050505] border border-[#222] hover:bg-[#161616] text-gray-300 transition-colors"
              title="Fit All Monitored Zones"
            >
              <Maximize2 size={13} />
            </button>
          </div>
        </div>
      )}

      {/* Leaflet Map DOM Element */}
      <div ref={mapContainerRef} className={`w-full ${height} z-0`} />

      {/* Map Legend Overlay */}
      <div className="absolute bottom-3 left-3 z-10 bg-[#0c0c0c]/95 backdrop-blur border border-[#222] rounded-xl p-2.5 shadow-xl text-xs space-y-1.5 max-w-[210px]">
        <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 border-b border-[#222] pb-1">
          Landslide Risk Scale
        </div>
        <div className="space-y-1 text-[11px] font-mono">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              LOW (0-25)
            </span>
            <span className="text-gray-400">Normal</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-yellow-400">
              <span className="w-2 h-2 rounded-full bg-yellow-500" />
              MODERATE (26-50)
            </span>
            <span className="text-gray-400">Advisory</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-orange-400">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              HIGH (51-75)
            </span>
            <span className="text-gray-400">Warning</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              CRITICAL (76-100)
            </span>
            <span className="text-gray-400">Emergency</span>
          </div>
        </div>
      </div>
    </div>
  );
};
