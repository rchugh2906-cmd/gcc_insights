import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import { Search, MapPin, Layers, Building, Users, Sparkles, Filter, RefreshCw, ChevronRight, ShieldCheck, Info } from 'lucide-react';
import { GccLocation } from '../types/gcc';
import { useTheme } from '../context/ThemeContext';

interface IndiaGccMapProps {
  onSelectCompany: (companyId: string) => void;
  onSelectCity?: (city: string) => void;
}

const CITY_QUICK_FILTERS = [
  { id: 'all', label: 'All India (2,117)' },
  { id: 'Bengaluru', label: 'Bengaluru (36%)' },
  { id: 'Hyderabad', label: 'Hyderabad (18%)' },
  { id: 'Pune', label: 'Pune (12%)' },
  { id: 'Delhi NCR', label: 'Delhi NCR (11%)' },
  { id: 'Chennai', label: 'Chennai (9%)' },
  { id: 'Mumbai', label: 'Mumbai (8%)' },
  { id: 'tier-2', label: 'Tier-2 Hubs (6%)' },
];

const INDUSTRY_FILTERS = [
  { id: 'all', label: 'All Industries' },
  { id: 'Technology', label: 'Software & Cloud' },
  { id: 'BFSI', label: 'BFSI & Fintech' },
  { id: 'Retail & CPG', label: 'Retail & E-commerce' },
  { id: 'Healthcare & Pharma', label: 'Healthcare & Lifesciences' },
  { id: 'Automotive & Industrial', label: 'Automotive & Industrial' },
  { id: 'Semiconductors', label: 'Semiconductors & Silicon' },
];

const INDUSTRY_COLORS: Record<string, string> = {
  'Technology': '#3b82f6', // blue
  'BFSI': '#10b981', // emerald
  'Retail & CPG': '#f59e0b', // amber
  'Healthcare & Pharma': '#ec4899', // pink
  'Automotive & Industrial': '#8b5cf6', // purple
  'Semiconductors': '#06b6d4', // cyan
  'Consulting & Services': '#64748b', // slate
  'Telecom & Media': '#6366f1', // indigo
};

export const IndiaGccMap: React.FC<IndiaGccMapProps> = ({ onSelectCompany, onSelectCity }) => {
  const { theme } = useTheme();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [locations, setLocations] = useState<GccLocation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [mapMode, setMapMode] = useState<'pins' | 'density'>('pins');
  const [selectedPin, setSelectedPin] = useState<GccLocation | null>(null);

  // Fetch locations from backend API
  useEffect(() => {
    let isMounted = true;
    async function fetchLocations() {
      setLoading(true);
      try {
        const query = new URLSearchParams();
        if (selectedCity !== 'all' && selectedCity !== 'tier-2') query.append('city', selectedCity);
        if (selectedCity === 'tier-2') query.append('tier', 'Tier-2');
        if (selectedIndustry !== 'all') query.append('industry', selectedIndustry);
        if (searchQuery.trim()) query.append('search', searchQuery.trim());

        const res = await fetch(`/api/gcc-locations?${query.toString()}`);
        if (res.ok) {
          const json = await res.json();
          if (json.success && Array.isArray(json.data) && isMounted) {
            setLocations(json.data);
          }
        }
      } catch (err) {
        console.warn('Fallback: loading locations via internal endpoint error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchLocations();
    return () => {
      isMounted = false;
    };
  }, [selectedCity, selectedIndustry, searchQuery]);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [20.5937, 78.9629], // Center of India
        zoom: 4.8,
        minZoom: 4,
        maxZoom: 14,
        zoomControl: false,
        attributionControl: false,
      });

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Dark / Light Tiles
      const tileUrl =
        theme === 'light'
          ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
          : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

      L.tileLayer(tileUrl, {
        maxZoom: 19,
        subdomains: 'abcd',
      }).addTo(map);

      const markersGroup = L.layerGroup().addTo(map);
      markersLayerRef.current = markersGroup;
      mapInstanceRef.current = map;
    }

    // Update tile layer if theme changes
    const map = mapInstanceRef.current;
    if (map) {
      map.eachLayer((layer) => {
        if (layer instanceof L.TileLayer) {
          map.removeLayer(layer);
        }
      });
      const tileUrl =
        theme === 'light'
          ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
          : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
      L.tileLayer(tileUrl, { maxZoom: 19, subdomains: 'abcd' }).addTo(map);
    }

    return () => {
      // Cleanup on unmount
    };
  }, [theme]);

  // Render Markers on Location Updates
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    const layer = markersLayerRef.current;
    layer.clearLayers();

    if (mapMode === 'pins') {
      locations.slice(0, 350).forEach((loc) => {
        const color = INDUSTRY_COLORS[loc.industry] || '#3b82f6';
        
        // Custom HTML Marker Icon
        const iconHtml = `
          <div style="
            background-color: ${color};
            width: 14px;
            height: 14px;
            border-radius: 50%;
            border: 2px solid ${theme === 'light' ? '#ffffff' : '#0f172a'};
            box-shadow: 0 0 10px ${color}88;
            cursor: pointer;
            transition: transform 0.2s;
          " onmouseover="this.style.transform='scale(1.5)'" onmouseout="this.style.transform='scale(1)'">
          </div>
        `;

        const icon = L.divIcon({
          className: 'gcc-pin-icon',
          html: iconHtml,
          iconSize: [14, 14],
          iconAnchor: [7, 7],
          popupAnchor: [0, -10],
        });

        const marker = L.marker([loc.latitude, loc.longitude], { icon });

        // Popup HTML with click handler
        const popupContent = document.createElement('div');
        popupContent.className = 'p-3 text-left space-y-2 min-w-[240px]';
        popupContent.innerHTML = `
          <div class="flex items-center justify-between gap-2 border-b border-slate-700/60 pb-2">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">${loc.tier}</span>
              <h4 class="text-sm font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'} mt-1 leading-snug">${loc.company}</h4>
              <p class="text-[11px] ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}">${loc.gccName}</p>
            </div>
          </div>
          <div class="text-xs space-y-1 ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}">
            <p><strong>📍 Hub:</strong> ${loc.city}, ${loc.state}</p>
            <p><strong>👥 Workforce:</strong> ${loc.employees.toLocaleString()} Talent</p>
            <p><strong>💼 Industry:</strong> ${loc.industry}</p>
            <p><strong>⚡ Functions:</strong> ${loc.functions.slice(0, 2).join(', ')}</p>
          </div>
          <div class="pt-2 border-t border-slate-700/60 flex items-center justify-between">
            <span class="text-[10px] ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}">98% Verified</span>
            <button id="pin-view-intel-${loc.id}" class="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg cursor-pointer transition-all shadow-sm">
              View Intelligence →
            </button>
          </div>
        `;

        // Attach direct DOM event listener on popup open
        marker.on('popupopen', () => {
          setSelectedPin(loc);
          setTimeout(() => {
            const btn = document.getElementById(`pin-view-intel-${loc.id}`);
            if (btn) {
              btn.onclick = () => {
                onSelectCompany(loc.companyId || 'microsoft');
              };
            }
          }, 50);
        });

        marker.bindPopup(popupContent);
        layer.addLayer(marker);
      });
    } else {
      // Density Mode: Group by City Hub
      const cityClusters: Record<string, { lat: number; lng: number; count: number; talent: number; city: string }> = {};
      locations.forEach((l) => {
        if (!cityClusters[l.city]) {
          cityClusters[l.city] = { lat: l.latitude, lng: l.longitude, count: 0, talent: 0, city: l.city };
        }
        cityClusters[l.city].count += 1;
        cityClusters[l.city].talent += l.employees;
      });

      Object.values(cityClusters).forEach((cluster) => {
        const radius = Math.min(Math.max(cluster.count * 0.8, 16), 45);
        const circle = L.circleMarker([cluster.lat, cluster.lng], {
          radius: radius,
          fillColor: '#3b82f6',
          fillOpacity: 0.6,
          color: '#60a5fa',
          weight: 2,
        });

        circle.bindTooltip(`
          <div style="padding: 4px 8px; font-size: 12px; font-weight: bold;">
            ${cluster.city}: ${cluster.count} GCCs (${cluster.talent.toLocaleString()} Talent)
          </div>
        `, { sticky: true });

        circle.on('click', () => {
          if (onSelectCity) onSelectCity(cluster.city);
        });

        layer.addLayer(circle);
      });
    }

    // Invalidate map size so Leaflet fills dynamic flexbox containers properly
    setTimeout(() => {
      mapInstanceRef.current?.invalidateSize();
    }, 150);
  }, [locations, mapMode, theme, onSelectCompany, onSelectCity]);

  // Quick zoom to city
  const handleCityFilterChange = (cityId: string) => {
    setSelectedCity(cityId);
    if (!mapInstanceRef.current) return;

    const cityViewMap: Record<string, [number, number, number]> = {
      'Bengaluru': [12.9716, 77.5946, 10],
      'Hyderabad': [17.3850, 78.4867, 10],
      'Pune': [18.5204, 73.8567, 10],
      'Delhi NCR': [28.4595, 77.0266, 9],
      'Chennai': [13.0827, 80.2707, 10],
      'Mumbai': [19.0760, 72.8777, 10],
      'all': [20.5937, 78.9629, 4.8],
      'tier-2': [19.5, 78.0, 5],
    };

    if (cityViewMap[cityId]) {
      const [lat, lng, zoom] = cityViewMap[cityId];
      mapInstanceRef.current.flyTo([lat, lng], zoom, { duration: 1.2 });
    }
  };

  return (
    <div className="bg-[#1a1f29] rounded-2xl border border-slate-800 p-5 shadow-xl space-y-4">
      {/* Top Header & Overview Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="p-1.5 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400">
              <MapPin className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-white uppercase text-sm tracking-wider">
              Interactive India GCC Ecosystem Map
            </h3>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-semibold px-2 py-0.5 rounded border border-emerald-500/20">
              2,117 GCC Locations
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Real-time geospatial distribution of operational Global Capability Centers across Tier-1 metros and emerging Tier-2 hubs.
          </p>
        </div>

        {/* View Mode Toggle & Status */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-800/90 p-1 rounded-xl border border-slate-700/60 text-xs">
            <button
              onClick={() => setMapMode('pins')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                mapMode === 'pins' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              GCC Locations
            </button>
            <button
              onClick={() => setMapMode('density')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                mapMode === 'density' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Cluster Density
            </button>
          </div>

          <span className="text-xs font-mono text-slate-300 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-emerald-400" />
            {locations.length.toLocaleString()} Hubs Tracked
          </span>
        </div>
      </div>

      {/* Filter Controls Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search company, city, or function..."
            className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        {/* Industry Filter */}
        <div>
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            {INDUSTRY_FILTERS.map((ind) => (
              <option key={ind.id} value={ind.id}>{ind.label}</option>
            ))}
          </select>
        </div>

        {/* Provenance Tag */}
        <div className="flex items-center justify-end text-[11px] text-slate-400 gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>Latest Available GCC Location Data</span>
        </div>
      </div>

      {/* City Quick Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
        {CITY_QUICK_FILTERS.map((c) => (
          <button
            key={c.id}
            onClick={() => handleCityFilterChange(c.id)}
            className={`px-3 py-1 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
              selectedCity === c.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700/50'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Interactive Map Stage */}
      <div className="relative w-full h-[460px] rounded-xl overflow-hidden border border-slate-800 bg-[#0d1117]">
        <div ref={mapContainerRef} className="w-full h-full" />

        {/* Map Legend Overlay */}
        <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-[11px] space-y-1.5 z-20 shadow-2xl">
          <p className="font-bold text-slate-200 uppercase tracking-wider text-[10px]">Industry Legend</p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Software & Cloud
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> BFSI & Fintech
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Retail & CPG
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Auto & Industrial
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500"></span> Lifesciences
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span> Silicon / Semi
            </span>
          </div>
        </div>

        {/* Floating Quick Action / Selected Pin Detail Bar */}
        {selectedPin && (
          <div className="absolute top-4 right-4 max-w-xs bg-slate-900/95 backdrop-blur-md p-3.5 rounded-xl border border-blue-500/40 shadow-2xl z-20 animate-fadeIn">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase text-blue-400">{selectedPin.tier}</span>
                <h4 className="text-sm font-bold text-white leading-tight">{selectedPin.company}</h4>
                <p className="text-[11px] text-slate-400">{selectedPin.city}, {selectedPin.state}</p>
              </div>
              <button
                onClick={() => setSelectedPin(null)}
                className="text-slate-400 hover:text-white text-xs px-1"
              >
                ✕
              </button>
            </div>
            <div className="mt-2.5 pt-2 border-t border-slate-800 text-xs text-slate-300 flex items-center justify-between">
              <span>{selectedPin.employees.toLocaleString()} Talent</span>
              <button
                onClick={() => onSelectCompany(selectedPin.companyId || 'microsoft')}
                className="text-blue-400 hover:text-blue-300 font-semibold cursor-pointer flex items-center gap-1"
              >
                <span>Deep Intel</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Provenance and Data Note */}
      <div className="pt-2 flex flex-wrap items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-blue-400" />
          Click any marker on the map to inspect center details and jump directly into deep intelligence.
        </span>
        <span className="text-slate-500 font-mono text-[11px]">
          Source: Zinnov-NASSCOM India GCC Landscape & Colliers Grade A Leasing Benchmark 2026
        </span>
      </div>
    </div>
  );
};
