import React, { useEffect, useRef, useState, useMemo } from 'react';
import { LandRecord } from '../types';
import L from 'leaflet';
import {
  getAllIndianStates,
  getDistrictsForState,
  getVillagesForDistrict,
  getLocationCentroid,
  INDIA_STATES_DATA
} from '../data/indiaGeography';
import {
  MapPin,
  Layers,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Info,
  ExternalLink,
  RotateCcw,
  Globe2,
  Building2,
  Satellite,
  Map as MapIcon,
  X,
  Compass
} from 'lucide-react';

interface GisMapViewProps {
  records: LandRecord[];
  onSelectRecord: (record: LandRecord) => void;
  focusRecord?: LandRecord | null;
  onClearFocusRecord?: () => void;
}

export const GisMapView: React.FC<GisMapViewProps> = ({
  records,
  onSelectRecord,
  focusRecord,
  onClearFocusRecord,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const polygonLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const baseTileLayerRef = useRef<L.TileLayer | null>(null);

  const [stateFilter, setStateFilter] = useState('All');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [villageFilter, setVillageFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  const [landTypeFilter, setLandTypeFilter] = useState('All');
  const [mapBaseLayer, setMapBaseLayer] = useState<'streets' | 'satellite'>('streets');
  const [selectedParcel, setSelectedParcel] = useState<LandRecord | null>(focusRecord || records[0] || null);

  // Sync focusRecord when passed from Citizen Portal or another tab
  useEffect(() => {
    if (focusRecord) {
      setSelectedParcel(focusRecord);
      if (focusRecord.state) setStateFilter(focusRecord.state);
      if (focusRecord.district) setDistrictFilter(focusRecord.district);
      if (focusRecord.village) setVillageFilter(focusRecord.village);
    }
  }, [focusRecord]);

  // Pan-India state options
  const availableStates = useMemo(() => getAllIndianStates(), []);

  // District options dependent on state
  const availableDistricts = useMemo(() => {
    if (stateFilter !== 'All') {
      return getDistrictsForState(stateFilter).map(d => d.name);
    }
    const fromGeo: string[] = [];
    INDIA_STATES_DATA.forEach(s => s.districts.forEach(d => fromGeo.push(d.name)));
    return Array.from(new Set(fromGeo)).sort();
  }, [stateFilter]);

  // Village options dependent on district/state
  const availableVillages = useMemo(() => {
    if (districtFilter !== 'All') {
      const geoVillages = getVillagesForDistrict(districtFilter, stateFilter);
      if (geoVillages.length > 0) return geoVillages;
      return Array.from(new Set(records.filter(r => r.district.toLowerCase() === districtFilter.toLowerCase()).map(r => r.village)));
    }
    if (stateFilter !== 'All') {
      const stateObj = INDIA_STATES_DATA.find(s => s.name.toLowerCase() === stateFilter.toLowerCase());
      if (stateObj) {
        const vList: string[] = [];
        stateObj.districts.forEach(d => d.talukas.forEach(t => vList.push(...t.villages)));
        return Array.from(new Set(vList)).sort();
      }
    }
    return Array.from(new Set(records.map(r => r.village).filter(Boolean))).sort();
  }, [districtFilter, stateFilter, records]);

  // Initialize Leaflet map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // already initialized

    // Default pan-India view (Centroid of India)
    const map = L.map(mapContainerRef.current, {
      center: [20.5937, 78.9629],
      zoom: 5,
      zoomControl: true,
    });
    mapInstanceRef.current = map;

    // Standard OpenStreetMap base layer
    const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors | Bhulekh National Cadastral GIS',
      maxZoom: 19,
    }).addTo(map);
    baseTileLayerRef.current = streetLayer;

    const layerGroup = L.layerGroup().addTo(map);
    polygonLayerGroupRef.current = layerGroup;

    // Responsive resize observer to re-calculate map bounds on viewport/orientation shift
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    if (mapContainerRef.current) {
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update base tile layer when mapBaseLayer changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (baseTileLayerRef.current) {
      map.removeLayer(baseTileLayerRef.current);
    }

    if (mapBaseLayer === 'satellite') {
      // High-resolution Esri World Imagery
      const satLayer = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
          maxZoom: 19,
        }
      ).addTo(map);
      baseTileLayerRef.current = satLayer;
    } else {
      // Standard Street Map
      const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors | Bhulekh National Cadastral GIS',
        maxZoom: 19,
      }).addTo(map);
      baseTileLayerRef.current = streetLayer;
    }
  }, [mapBaseLayer]);

  // Filter records
  const filtered = useMemo(() => {
    return records.filter((r) => {
      if (stateFilter !== 'All' && r.state && r.state.toLowerCase() !== stateFilter.toLowerCase()) return false;
      if (districtFilter !== 'All' && r.district.toLowerCase() !== districtFilter.toLowerCase()) return false;
      if (villageFilter !== 'All' && r.village.toLowerCase() !== villageFilter.toLowerCase()) return false;
      if (riskFilter !== 'All' && r.disputeRiskLevel !== riskFilter) return false;
      if (landTypeFilter !== 'All' && !r.landType.toLowerCase().includes(landTypeFilter.toLowerCase())) return false;
      return true;
    });
  }, [records, stateFilter, districtFilter, villageFilter, riskFilter, landTypeFilter]);

  // Update polygons and map bounds when records or filters change
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = polygonLayerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    const bounds = L.latLngBounds([]);
    let polygonCount = 0;

    filtered.forEach((r) => {
      if (!r.parcelPolygon || r.parcelPolygon.length === 0) return;
      polygonCount++;

      // Color coding logic:
      // High dispute risk: Red
      // Published / Verified: Green
      // Pending / Uploaded: Amber
      // Focused Record: Distinct golden amber highlight
      const isFocused = Boolean(focusRecord && r.id === focusRecord.id);
      let color = isFocused ? '#b45309' : '#166534'; // Amber or Green
      let fillColor = isFocused ? '#f59e0b' : '#22c55e';
      if (!isFocused && r.disputeRiskLevel === 'High') {
        color = '#dc2626'; // Red
        fillColor = '#ef4444';
      } else if (!isFocused && (r.status === 'Pending Verification' || r.status === 'Processing')) {
        color = '#d97706'; // Amber
        fillColor = '#f59e0b';
      }

      const polygon = L.polygon(r.parcelPolygon as [number, number][], {
        color: color,
        fillColor: fillColor,
        fillOpacity: isFocused ? 0.75 : (mapBaseLayer === 'satellite' ? 0.6 : 0.45),
        weight: isFocused ? 4.5 : 2.5
      });

      // Interactive popup
      const popupContent = `
        <div style="font-family: system-ui, sans-serif; font-size: 12px; line-height: 1.4; min-width: 200px; padding: 2px;">
          <div style="font-weight: bold; color: ${isFocused ? '#b45309' : '#0f172a'}; margin-bottom: 2px; font-size: 13px;">
            ${isFocused ? '★ ' : ''}Survey No. ${r.surveyNumber}
          </div>
          <div style="color: #475569; font-size: 11px;">Owner: <b>${r.ownerName}</b></div>
          <div style="color: #475569; font-size: 11px;">Location: <b>${r.village}</b>, ${r.district} (${r.state || 'India'})</div>
          <div style="color: #475569; font-size: 11px;">Area: <b>${r.area}</b> • ${r.landType}</div>
          <div style="margin-top: 6px; padding-top: 6px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: bold; color: ${color}; font-size: 11px;">${r.status}</span>
            <span style="font-size: 10px; font-weight: 600; color: ${r.disputeRiskLevel === 'High' ? '#dc2626' : '#166534'};">Risk: ${r.disputeRiskScore}/100</span>
          </div>
        </div>
      `;

      polygon.bindPopup(popupContent);

      if (isFocused) {
        setTimeout(() => {
          polygon.openPopup();
        }, 300);
      }

      polygon.on('click', () => {
        setSelectedParcel(r);
      });

      polygon.addTo(layerGroup);
      r.parcelPolygon.forEach(coord => bounds.extend(coord as [number, number]));
    });

    // If specific focusRecord is requested, zoom directly to it
    if (focusRecord && focusRecord.parcelPolygon && focusRecord.parcelPolygon.length > 0) {
      const fBounds = L.latLngBounds(focusRecord.parcelPolygon as [number, number][]);
      map.fitBounds(fBounds, { padding: [60, 60], maxZoom: 17, animate: true });
    } else if (focusRecord && focusRecord.gisCoordinates) {
      map.flyTo([focusRecord.gisCoordinates.lat, focusRecord.gisCoordinates.lng], 16, { animate: true });
    } else if (polygonCount > 0 && bounds.isValid()) {
      // If matching cadastral polygons exist, fit map to their bounds
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 16 });
    } else {
      // If no polygons in specific filter or user selected state/district, center via centroid
      const centroid = getLocationCentroid(stateFilter, districtFilter, villageFilter);
      map.setView([centroid.lat, centroid.lng], centroid.zoom, { animate: true });

      // If a specific village or district has no polygons yet, place a temporary centroid pin
      if (stateFilter !== 'All' || districtFilter !== 'All') {
        const marker = L.circleMarker([centroid.lat, centroid.lng], {
          radius: 8,
          fillColor: '#3b82f6',
          color: '#1d4ed8',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8
        }).addTo(layerGroup);

        marker.bindPopup(`
          <div style="font-family: system-ui, sans-serif; font-size: 12px; line-height: 1.4;">
            <div style="font-weight: bold; color: #1e3a8a;">Revenue Survey Centroid</div>
            <div style="font-size: 11px; color: #475569;">${villageFilter !== 'All' ? villageFilter + ', ' : ''}${districtFilter !== 'All' ? districtFilter + ', ' : ''}${stateFilter !== 'All' ? stateFilter : 'India'}</div>
            <div style="font-size: 10px; color: #64748b; margin-top: 4px;">Lat: ${centroid.lat.toFixed(4)}, Lng: ${centroid.lng.toFixed(4)}</div>
          </div>
        `);
      }
    }
  }, [filtered, stateFilter, districtFilter, villageFilter, mapBaseLayer]);

  const resetAllFilters = () => {
    setStateFilter('All');
    setDistrictFilter('All');
    setVillageFilter('All');
    setRiskFilter('All');
    setLandTypeFilter('All');
    const map = mapInstanceRef.current;
    if (map) {
      map.setView([20.5937, 78.9629], 5, { animate: true });
    }
  };

  const jumpToLocation = (stateName: string, distName: string, villName = 'All') => {
    setStateFilter(stateName);
    setDistrictFilter(distName);
    setVillageFilter(villName);
  };

  return (
    <div className="space-y-4">
      {/* Active Focus Alert Banner (when navigated from Citizen Portal or record click) */}
      {focusRecord && (
        <div className="bg-amber-50 border border-amber-300 p-3 sm:p-4 rounded-xl shadow-2xs flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-3 h-3 rounded-full bg-amber-500 animate-ping shrink-0"></span>
            <div className="min-w-0">
              <div className="font-bold text-amber-950 flex items-center gap-1.5 truncate">
                <Compass className="w-4 h-4 text-amber-600 shrink-0" />
                Targeted Cadastral Parcel: Survey No. {focusRecord.surveyNumber}
              </div>
              <p className="text-[11px] text-amber-800 truncate">
                {focusRecord.ownerName} • {focusRecord.village}, {focusRecord.taluka}, {focusRecord.district} ({focusRecord.state || 'Maharashtra'}) • Area: {focusRecord.area}
              </p>
            </div>
          </div>
          {onClearFocusRecord && (
            <button
              onClick={onClearFocusRecord}
              className="px-3 py-1.5 bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-md font-bold transition flex items-center gap-1.5 shadow-2xs shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Reset & View All Parcels
            </button>
          )}
        </div>
      )}

      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between md:items-center gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-800 flex items-center gap-1">
              <Globe2 className="w-3.5 h-3.5" />
              National Cadastral Map Service (NCMS) • Pan-India GIS
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
            Cadastral GIS Parcel & Geometry Visualizer
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Georeferenced spatial boundaries, revenue survey parcels, and boundary overlap risk analysis across all Indian States.
          </p>
        </div>

        {/* Layer Toggle & Legend */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Basemap Switcher */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-medium">
            <button
              onClick={() => setMapBaseLayer('streets')}
              className={`px-2.5 py-1 rounded-md transition flex items-center gap-1.5 ${
                mapBaseLayer === 'streets'
                  ? 'bg-white text-slate-900 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5 text-blue-600" />
              Street
            </button>
            <button
              onClick={() => setMapBaseLayer('satellite')}
              className={`px-2.5 py-1 rounded-md transition flex items-center gap-1.5 ${
                mapBaseLayer === 'satellite'
                  ? 'bg-white text-slate-900 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Satellite className="w-3.5 h-3.5 text-emerald-600" />
              Satellite
            </button>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-2.5 text-xs bg-slate-50 p-1.5 px-2.5 rounded-lg border border-slate-200">
            <span className="flex items-center gap-1 font-semibold text-emerald-800 text-[11px]">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500"></span>
              Verified
            </span>
            <span className="flex items-center gap-1 font-semibold text-amber-800 text-[11px]">
              <span className="w-2.5 h-2.5 rounded-xs bg-amber-500"></span>
              Pending
            </span>
            <span className="flex items-center gap-1 font-semibold text-red-800 text-[11px]">
              <span className="w-2.5 h-2.5 rounded-xs bg-red-500"></span>
              Disputed
            </span>
          </div>
        </div>
      </div>

      {/* Pan-India Filters Bar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
          {/* 1. State Selector */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Globe2 className="w-3 h-3 text-blue-600" />
              State / राज्य
            </label>
            <select
              value={stateFilter}
              onChange={(e) => {
                setStateFilter(e.target.value);
                setDistrictFilter('All');
                setVillageFilter('All');
              }}
              className="w-full py-1.5 px-2 border border-slate-300 rounded text-xs bg-white text-slate-800 font-medium focus:ring-1 focus:ring-blue-600"
            >
              <option value="All">All India (28 States)</option>
              {availableStates.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* 2. District Selector */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Building2 className="w-3 h-3 text-blue-600" />
              District / ज़िला
            </label>
            <select
              value={districtFilter}
              onChange={(e) => {
                setDistrictFilter(e.target.value);
                setVillageFilter('All');
              }}
              className="w-full py-1.5 px-2 border border-slate-300 rounded text-xs bg-white text-slate-800 font-medium focus:ring-1 focus:ring-blue-600"
            >
              <option value="All">{stateFilter === 'All' ? 'All Districts' : `All in ${stateFilter}`}</option>
              {availableDistricts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Village Selector */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-blue-600" />
              Village / गाँव
            </label>
            <select
              value={villageFilter}
              onChange={(e) => setVillageFilter(e.target.value)}
              className="w-full py-1.5 px-2 border border-slate-300 rounded text-xs bg-white text-slate-800 font-medium focus:ring-1 focus:ring-blue-600"
            >
              <option value="All">{districtFilter === 'All' ? 'All Villages' : `All in ${districtFilter}`}</option>
              {availableVillages.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Risk Filter */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Risk Level
            </label>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="w-full py-1.5 px-2 border border-slate-300 rounded text-xs bg-white text-slate-800"
            >
              <option value="All">All Risk Levels</option>
              <option value="Low">Low Risk</option>
              <option value="Medium">Medium Risk</option>
              <option value="High">High Risk</option>
            </select>
          </div>

          {/* 5. Land Type */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Land Type
            </label>
            <select
              value={landTypeFilter}
              onChange={(e) => setLandTypeFilter(e.target.value)}
              className="w-full py-1.5 px-2 border border-slate-300 rounded text-xs bg-white text-slate-800"
            >
              <option value="All">All Land Types</option>
              <option value="Agricultural">Agricultural</option>
              <option value="Commercial">Commercial (NA)</option>
              <option value="Residential">Residential</option>
            </select>
          </div>

          {/* 6. Reset & Count */}
          <div className="flex items-end">
            <button
              onClick={resetAllFilters}
              className="w-full py-1.5 px-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded text-xs transition flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              Reset All
            </button>
          </div>
        </div>

        {/* Pan-India Quick Jump Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 text-xs">
          <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
            <Compass className="w-3 h-3 text-emerald-600" />
            Quick Cadastral Jumps:
          </span>
          {[
            { label: 'All India', s: 'All', d: 'All' },
            { label: 'Ayodhya (UP)', s: 'Uttar Pradesh', d: 'Ayodhya' },
            { label: 'Trimbak (MH)', s: 'Maharashtra', d: 'Nashik', v: 'Trimbak' },
            { label: 'Baramati (MH)', s: 'Maharashtra', d: 'Pune', v: 'Baramati' },
            { label: 'Anekal (KA)', s: 'Karnataka', d: 'Bengaluru Urban', v: 'Anekal' },
            { label: 'Sanand (GJ)', s: 'Gujarat', d: 'Ahmedabad', v: 'Sanand' },
            { label: 'Mehrauli (DL)', s: 'Delhi (NCT)', d: 'South Delhi', v: 'Mehrauli' },
            { label: 'Ludhiana (PB)', s: 'Punjab', d: 'Ludhiana', v: 'Gill' },
            { label: 'Jaipur (RJ)', s: 'Rajasthan', d: 'Jaipur', v: 'Sanganer' }
          ].map((j) => (
            <button
              key={j.label}
              onClick={() => jumpToLocation(j.s, j.d, j.v || 'All')}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition border ${
                stateFilter === j.s && (j.d === 'All' || districtFilter === j.d)
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {j.label}
            </button>
          ))}
          <span className="ml-auto text-[11px] text-slate-500 font-medium">
            {filtered.length} Parcels In Scope
          </span>
        </div>
      </div>

      {/* Map & Parcel Inspector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Map Container (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs h-[340px] sm:h-[460px] lg:h-[540px] relative">
          <div ref={mapContainerRef} className="w-full h-full z-10" />

          {/* Active Overlay Status Pill */}
          <div className="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur-xs px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-slate-300 shadow-sm text-[11px] sm:text-xs font-semibold text-slate-800 flex items-center gap-2 pointer-events-none max-w-[80%] truncate">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0"></span>
            <span className="truncate">
              {stateFilter === 'All'
                ? 'Pan-India Cadastral View'
                : `${stateFilter}${districtFilter !== 'All' ? ' • ' + districtFilter : ''}${villageFilter !== 'All' ? ' • ' + villageFilter : ''}`}
            </span>
          </div>
        </div>

        {/* Selected Parcel Dossier Drawer (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col justify-between min-h-[340px] lg:h-[540px] overflow-y-auto">
          {selectedParcel ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Selected Cadastral Parcel</span>
                  <h3 className="text-base font-bold text-slate-900">
                    Survey No. {selectedParcel.surveyNumber}
                  </h3>
                </div>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded font-bold ${
                    selectedParcel.disputeRiskLevel === 'High'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  Risk: {selectedParcel.disputeRiskScore}/100
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-slate-400 font-medium">Registered Owner</span>
                  <div className="font-bold text-slate-900 text-sm">{selectedParcel.ownerName}</div>
                  {selectedParcel.ownerNameMr && (
                    <div className="text-[11px] text-slate-500 font-serif">{selectedParcel.ownerNameMr}</div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <div>
                    <span className="text-slate-400 text-[11px]">State</span>
                    <div className="font-semibold text-slate-800">{selectedParcel.state || 'Maharashtra'}</div>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px]">District</span>
                    <div className="font-semibold text-slate-800">{selectedParcel.district}</div>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px]">Taluka / Tehsil</span>
                    <div className="font-semibold text-slate-800">{selectedParcel.taluka}</div>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px]">Village</span>
                    <div className="font-semibold text-slate-800">{selectedParcel.village}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-400">Total Area</span>
                    <div className="font-semibold text-slate-800">{selectedParcel.area}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Land Type</span>
                    <div className="font-semibold text-slate-800">{selectedParcel.landType}</div>
                  </div>
                </div>

                <div>
                  <span className="text-slate-400">Gazetted Legal Status</span>
                  <div className="font-bold text-emerald-700 flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {selectedParcel.status}
                  </div>
                </div>

                {selectedParcel.disputeReasons && selectedParcel.disputeReasons.length > 0 && (
                  <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg space-y-1">
                    <span className="font-bold text-red-900 text-[11px] flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                      Cadastral Anomaly / Dispute:
                    </span>
                    {selectedParcel.disputeReasons.map((d, i) => (
                      <p key={i} className="text-[11px] text-red-800 leading-snug">{d}</p>
                    ))}
                  </div>
                )}

                <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">Centroid Coordinates</span>
                  <div className="font-mono text-xs text-slate-800 mt-0.5">
                    Lat: {selectedParcel.gisCoordinates.lat.toFixed(4)}, Lng: {selectedParcel.gisCoordinates.lng.toFixed(4)}
                  </div>
                  {selectedParcel.parcelPolygon && (
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      Polygon Vertices: {selectedParcel.parcelPolygon.length} georeferenced boundary nodes
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => onSelectRecord(selectedParcel)}
                className="w-full py-2 bg-[#166534] hover:bg-[#14532d] text-white text-xs font-bold rounded transition shadow-xs flex items-center justify-center gap-1.5"
              >
                Inspect Complete Cadastral Dossier
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="text-center py-20 text-slate-400 text-xs space-y-2">
              <Compass className="w-8 h-8 text-slate-300 mx-auto" />
              <div className="font-semibold text-slate-600">Select Any Cadastral Parcel</div>
              <p className="text-slate-400 text-[11px]">
                Click on any colored parcel polygon or marker on the map to inspect boundary geometry, coordinates, and ownership records.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
