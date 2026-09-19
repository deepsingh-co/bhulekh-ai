import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { LandRecord } from '../types';
import {
  X,
  MapPin,
  Layers,
  Satellite,
  Compass,
  Download,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Copy,
  Check,
  Maximize2
} from 'lucide-react';

interface CadastralParcelMapModalProps {
  record: LandRecord;
  onClose: () => void;
  onOpenFullGis?: (record: LandRecord) => void;
  onOpenDossier?: (record: LandRecord) => void;
}

export const CadastralParcelMapModal: React.FC<CadastralParcelMapModalProps> = ({
  record,
  onClose,
  onOpenFullGis,
  onOpenDossier,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const baseTileRef = useRef<L.TileLayer | null>(null);
  const [baseLayer, setBaseLayer] = useState<'streets' | 'satellite'>('satellite');
  const [copiedCoords, setCopiedCoords] = useState(false);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    const lat = record.gisCoordinates?.lat || 19.9975;
    const lng = record.gisCoordinates?.lng || 73.7898;

    const map = L.map(mapContainerRef.current, {
      center: [lat, lng],
      zoom: 16,
      zoomControl: true,
    });
    mapInstanceRef.current = map;

    // Basemap: Default Satellite for clear land parcel inspection
    const satLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri &mdash; National Cadastral GIS',
        maxZoom: 19,
      }
    ).addTo(map);
    baseTileRef.current = satLayer;

    // Draw parcel polygon
    if (record.parcelPolygon && record.parcelPolygon.length > 0) {
      const isHighRisk = record.disputeRiskLevel === 'High';
      const strokeColor = isHighRisk ? '#dc2626' : '#166534';
      const fillColor = isHighRisk ? '#ef4444' : '#22c55e';

      const polygon = L.polygon(record.parcelPolygon as [number, number][], {
        color: strokeColor,
        weight: 3,
        fillColor: fillColor,
        fillOpacity: 0.45,
      }).addTo(map);

      // Add boundary node markers
      record.parcelPolygon.forEach((coord, idx) => {
        L.circleMarker(coord as [number, number], {
          radius: 4,
          fillColor: '#ffffff',
          color: strokeColor,
          weight: 2,
          fillOpacity: 1,
        }).addTo(map).bindTooltip(`Node ${idx + 1}`, { permanent: false, direction: 'top' });
      });

      // Fit map to polygon bounds
      const bounds = polygon.getBounds();
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 17 });
    }

    // Add Center Cadastral Pin
    const centerMarker = L.circleMarker([lat, lng], {
      radius: 6,
      fillColor: '#3b82f6',
      color: '#ffffff',
      weight: 2,
      opacity: 1,
      fillOpacity: 1,
    }).addTo(map);

    centerMarker.bindPopup(`
      <div style="font-family: system-ui, sans-serif; font-size: 12px; padding: 2px;">
        <b style="color: #166534;">Survey No. ${record.surveyNumber}</b>
        <div style="color: #334155; margin-top: 2px;">${record.ownerName}</div>
        <div style="color: #64748b; font-size: 11px;">${record.village}, ${record.district}</div>
        <div style="color: #475569; font-size: 10px; margin-top: 4px; font-family: monospace;">
          ${lat.toFixed(5)}, ${lng.toFixed(5)}
        </div>
      </div>
    `).openPopup();

    // Trigger invalidateSize after modal animation
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [record]);

  // Handle Layer Toggle
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (baseTileRef.current) {
      map.removeLayer(baseTileRef.current);
    }

    if (baseLayer === 'satellite') {
      const satLayer = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri &mdash; National Cadastral GIS',
          maxZoom: 19,
        }
      ).addTo(map);
      baseTileRef.current = satLayer;
    } else {
      const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors | Bhulekh GIS',
        maxZoom: 19,
      }).addTo(map);
      baseTileRef.current = streetLayer;
    }
  }, [baseLayer]);

  const copyCoordinates = () => {
    const coordsStr = `${record.gisCoordinates.lat.toFixed(6)}, ${record.gisCoordinates.lng.toFixed(6)}`;
    navigator.clipboard.writeText(coordsStr);
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 2000);
  };

  const downloadGeoJson = () => {
    const feature = {
      type: 'Feature',
      properties: {
        id: record.id,
        surveyNumber: record.surveyNumber,
        khataNumber: record.khataNumber,
        ownerName: record.ownerName,
        village: record.village,
        district: record.district,
        state: record.state,
        area: record.area,
        landType: record.landType,
        status: record.status,
        disputeRiskScore: record.disputeRiskScore,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          (record.parcelPolygon || []).map(([lat, lng]) => [lng, lat])
        ]
      }
    };

    const blob = new Blob([JSON.stringify(feature, null, 2)], { type: 'application/geo+json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cadastral_survey_${record.surveyNumber.replace('/', '-')}_${record.village}.geojson`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-5 overflow-hidden">
      <div className="bg-white w-full max-w-5xl h-[90vh] rounded-xl shadow-2xl flex flex-col border border-slate-300 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-white px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shrink-0 border-b border-slate-800">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 animate-pulse"></span>
              <h3 className="text-sm sm:text-base font-bold tracking-tight truncate flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                Cadastral GIS Parcel Inspector • Survey No. {record.surveyNumber}
              </h3>
              <span className="text-[10px] sm:text-xs bg-slate-800 text-emerald-300 px-2 py-0.5 rounded font-mono border border-slate-700 hidden sm:inline">
                {record.id}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 truncate">
              {record.ownerName} • {record.village}, {record.taluka}, {record.district} ({record.state || 'Maharashtra'})
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenFullGis && (
              <button
                onClick={() => {
                  onClose();
                  onOpenFullGis(record);
                }}
                className="px-2.5 py-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                title="Open in full Pan-India GIS Console"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Full GIS Console</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1.5 rounded hover:bg-slate-800 transition cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Toolbar Bar */}
        <div className="bg-slate-100 border-b border-slate-200 px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs">
          <div className="flex items-center gap-2">
            {/* Basemap Switcher */}
            <div className="flex items-center bg-white p-0.5 rounded-md border border-slate-300 text-xs">
              <button
                onClick={() => setBaseLayer('satellite')}
                className={`px-2.5 py-1 rounded font-semibold flex items-center gap-1 transition cursor-pointer ${
                  baseLayer === 'satellite'
                    ? 'bg-emerald-700 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Satellite className="w-3 h-3" />
                Satellite (High-Res)
              </button>
              <button
                onClick={() => setBaseLayer('streets')}
                className={`px-2.5 py-1 rounded font-semibold flex items-center gap-1 transition cursor-pointer ${
                  baseLayer === 'streets'
                    ? 'bg-emerald-700 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3 h-3" />
                OpenStreetMap Cadastre
              </button>
            </div>

            <span className="text-[11px] text-slate-500 hidden md:inline">
              Datum: WGS84 • Spatial Projection: EPSG:4326
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyCoordinates}
              className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded font-medium flex items-center gap-1 transition cursor-pointer"
              title="Copy latitude and longitude"
            >
              {copiedCoords ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
              <span>{copiedCoords ? 'Copied GPS' : 'Copy GPS'}</span>
            </button>

            <button
              onClick={downloadGeoJson}
              className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded font-medium flex items-center gap-1 transition cursor-pointer"
              title="Download spatial GeoJSON"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span>Export GeoJSON</span>
            </button>
          </div>
        </div>

        {/* Content Body: Map + Parcel Dossier Summary */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-slate-50">
          {/* Map Area (8 cols on lg) */}
          <div className="lg:col-span-8 h-[350px] lg:h-full relative border-b lg:border-b-0 lg:border-r border-slate-200">
            <div ref={mapContainerRef} className="w-full h-full z-10" />

            {/* Boundary Overlay Card */}
            <div className="absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-xs p-2.5 rounded-lg border border-slate-300 shadow-sm text-xs space-y-1 pointer-events-none max-w-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <Compass className="w-3.5 h-3.5 text-emerald-600" />
                Cadastral Survey {record.surveyNumber}
              </div>
              <div className="text-[11px] text-slate-600">
                Centroid: {record.gisCoordinates?.lat?.toFixed(5)}°N, {record.gisCoordinates?.lng?.toFixed(5)}°E
              </div>
              <div className="text-[10px] text-emerald-700 font-medium">
                {record.parcelPolygon?.length || 4} Boundary Geopoints Georeferenced
              </div>
            </div>
          </div>

          {/* Parcel Details Sidebar (4 cols on lg) */}
          <div className="lg:col-span-4 h-full overflow-y-auto p-4 sm:p-5 space-y-4 bg-white">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                Certified Land Parcel Dossier
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Survey No. {record.surveyNumber}
              </h4>
              <p className="text-xs text-slate-500">
                Khata: {record.khataNumber} • Mutation: {record.mutationNumber}
              </p>
            </div>

            {/* Ownership */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Recorded Landowner</span>
              <div className="text-sm font-bold text-slate-900">{record.ownerName}</div>
              {record.ownerNameMr && (
                <div className="text-xs text-slate-600 font-serif">{record.ownerNameMr}</div>
              )}
              {record.fatherName && (
                <div className="text-[11px] text-slate-500">S/O {record.fatherName}</div>
              )}
            </div>

            {/* Geographical Hierarchy */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 bg-slate-50 rounded border border-slate-100">
                <span className="text-[10px] text-slate-400 block font-medium">State</span>
                <span className="font-bold text-slate-800">{record.state || 'Maharashtra'}</span>
              </div>
              <div className="p-2 bg-slate-50 rounded border border-slate-100">
                <span className="text-[10px] text-slate-400 block font-medium">District</span>
                <span className="font-bold text-slate-800">{record.district}</span>
              </div>
              <div className="p-2 bg-slate-50 rounded border border-slate-100">
                <span className="text-[10px] text-slate-400 block font-medium">Taluka / Tehsil</span>
                <span className="font-bold text-slate-800">{record.taluka}</span>
              </div>
              <div className="p-2 bg-slate-50 rounded border border-slate-100">
                <span className="text-[10px] text-slate-400 block font-medium">Village</span>
                <span className="font-bold text-slate-800">{record.village}</span>
              </div>
            </div>

            {/* Extent & Classification */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-emerald-50/60 rounded border border-emerald-100">
                <span className="text-[10px] text-emerald-800 block font-medium">Cadastral Area</span>
                <span className="font-bold text-emerald-900 text-sm">{record.area}</span>
              </div>
              <div className="p-2.5 bg-blue-50/60 rounded border border-blue-100">
                <span className="text-[10px] text-blue-800 block font-medium">Land Classification</span>
                <span className="font-bold text-blue-900 text-xs truncate block">{record.landType}</span>
              </div>
            </div>

            {/* Four Boundaries (Chathurseema) */}
            <div className="space-y-1 text-xs">
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                Chathurseema (Four Boundaries)
              </span>
              <div className="grid grid-cols-2 gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-[11px]">
                <div>
                  <span className="font-bold text-slate-700">North (उत्तर):</span>{' '}
                  <span className="text-slate-600">{record.boundaryDetails?.north || 'Survey No. Adj'}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700">South (दक्षिण):</span>{' '}
                  <span className="text-slate-600">{record.boundaryDetails?.south || 'Village Road'}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700">East (पूर्व):</span>{' '}
                  <span className="text-slate-600">{record.boundaryDetails?.east || 'Nala / Stream'}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700">West (पश्चिम):</span>{' '}
                  <span className="text-slate-600">{record.boundaryDetails?.west || 'Gram Panchayat Land'}</span>
                </div>
              </div>
            </div>

            {/* Legal Status & Dispute Risk */}
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Title Status</span>
                  <span className="font-bold text-emerald-700 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    {record.status}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-medium">Risk Score</span>
                  <span
                    className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                      record.disputeRiskLevel === 'High'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {record.disputeRiskScore}/100 ({record.disputeRiskLevel})
                  </span>
                </div>
              </div>

              {record.disputeReasons && record.disputeReasons.length > 0 && (
                <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg space-y-1">
                  <span className="font-bold text-red-900 text-[11px] flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                    Recorded Anomaly / Pending Litigation:
                  </span>
                  {record.disputeReasons.map((r, i) => (
                    <p key={i} className="text-[11px] text-red-800 leading-tight">• {r}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-2">
              {onOpenDossier && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenDossier(record);
                  }}
                  className="w-full py-2 bg-[#166534] hover:bg-[#14532d] text-white text-xs font-bold rounded transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  View Full Cadastral Dossier (6 Sections)
                </button>
              )}

              {onOpenFullGis && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenFullGis(record);
                  }}
                  className="w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold rounded transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open in Pan-India Multi-Layer GIS Console
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
