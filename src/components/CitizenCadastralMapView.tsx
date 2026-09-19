import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { LandRecord } from '../types';
import {
  MapPin,
  Satellite,
  Layers,
  Compass,
  Download,
  QrCode,
  FileText,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  RotateCcw,
  CheckCircle2,
  Maximize2
} from 'lucide-react';

interface CitizenCadastralMapViewProps {
  records: LandRecord[];
  onSelectRecord: (record: LandRecord) => void;
  onOpenRecordDetail: (record: LandRecord) => void;
  onOpenQrModal: (record: LandRecord) => void;
  onDownloadPdf: (record: LandRecord) => void;
  onOpenFullGisConsole?: (record?: LandRecord) => void;
  onOpenParcelModal?: (record: LandRecord) => void;
}

export const CitizenCadastralMapView: React.FC<CitizenCadastralMapViewProps> = ({
  records,
  onSelectRecord,
  onOpenRecordDetail,
  onOpenQrModal,
  onDownloadPdf,
  onOpenFullGisConsole,
  onOpenParcelModal,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const baseTileRef = useRef<L.TileLayer | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  const [baseLayer, setBaseLayer] = useState<'streets' | 'satellite'>('satellite');
  const [selectedRecord, setSelectedRecord] = useState<LandRecord | null>(records[0] || null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    const initialLat = records[0]?.gisCoordinates?.lat || 20.5937;
    const initialLng = records[0]?.gisCoordinates?.lng || 78.9629;
    const initialZoom = records.length > 0 ? 12 : 5;

    const map = L.map(mapContainerRef.current, {
      center: [initialLat, initialLng],
      zoom: initialZoom,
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

    const group = L.layerGroup().addTo(map);
    layerGroupRef.current = group;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    if (mapContainerRef.current) {
      resizeObserver.observe(mapContainerRef.current);
    }

    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Basemap Layer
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

  // Render Polygons and Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const bounds = L.latLngBounds([]);
    let count = 0;

    records.forEach((r) => {
      const isSelected = selectedRecord?.id === r.id;
      const isHighRisk = r.disputeRiskLevel === 'High';
      const strokeColor = isSelected ? '#b45309' : (isHighRisk ? '#dc2626' : '#166534');
      const fillColor = isSelected ? '#f59e0b' : (isHighRisk ? '#ef4444' : '#22c55e');

      // Add Polygon if present
      if (r.parcelPolygon && r.parcelPolygon.length > 0) {
        count++;
        const polygon = L.polygon(r.parcelPolygon as [number, number][], {
          color: strokeColor,
          weight: isSelected ? 4 : 2,
          fillColor: fillColor,
          fillOpacity: isSelected ? 0.75 : (baseLayer === 'satellite' ? 0.55 : 0.4),
        }).addTo(group);

        polygon.bindPopup(`
          <div style="font-family: system-ui, sans-serif; font-size: 12px; line-height: 1.4; padding: 2px;">
            <div style="font-weight: bold; color: ${strokeColor}; font-size: 13px;">Survey No. ${r.surveyNumber}</div>
            <div style="color: #334155; font-size: 11px;">Owner: <b>${r.ownerName}</b></div>
            <div style="color: #64748b; font-size: 11px;">${r.village}, ${r.district} (${r.state || 'Maharashtra'})</div>
            <div style="color: #475569; font-size: 10px; margin-top: 3px;">Area: <b>${r.area}</b> • ${r.landType}</div>
          </div>
        `);

        polygon.on('click', () => {
          setSelectedRecord(r);
          onSelectRecord(r);
        });

        r.parcelPolygon.forEach(coord => bounds.extend(coord as [number, number]));
      } else if (r.gisCoordinates) {
        // Fallback Pin Marker
        count++;
        const marker = L.circleMarker([r.gisCoordinates.lat, r.gisCoordinates.lng], {
          radius: 7,
          fillColor: fillColor,
          color: '#ffffff',
          weight: 2,
          fillOpacity: 0.9,
        }).addTo(group);

        marker.bindPopup(`
          <div style="font-family: system-ui, sans-serif; font-size: 12px; line-height: 1.4;">
            <b style="color: ${strokeColor};">Survey No. ${r.surveyNumber}</b>
            <div>${r.ownerName}</div>
            <div style="font-size: 11px; color: #64748b;">${r.village}, ${r.district}</div>
          </div>
        `);

        marker.on('click', () => {
          setSelectedRecord(r);
          onSelectRecord(r);
        });

        bounds.extend([r.gisCoordinates.lat, r.gisCoordinates.lng]);
      }
    });

    if (count > 0 && bounds.isValid()) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 16 });
    }
  }, [records, baseLayer, selectedRecord?.id]);

  // Center on Selected Record when clicked from external
  const centerOnRecord = (record: LandRecord) => {
    setSelectedRecord(record);
    onSelectRecord(record);
    const map = mapInstanceRef.current;
    if (!map) return;

    if (record.parcelPolygon && record.parcelPolygon.length > 0) {
      const b = L.latLngBounds(record.parcelPolygon as [number, number][]);
      map.fitBounds(b, { padding: [50, 50], maxZoom: 17, animate: true });
    } else if (record.gisCoordinates) {
      map.flyTo([record.gisCoordinates.lat, record.gisCoordinates.lng], 16, { animate: true });
    }
  };

  return (
    <div className="space-y-3">
      {/* Map Control Toolbar */}
      <div className="p-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          {/* Basemap Toggle */}
          <div className="flex items-center bg-white p-0.5 rounded-lg border border-slate-300 text-xs shadow-2xs">
            <button
              onClick={() => setBaseLayer('satellite')}
              className={`px-3 py-1 rounded-md font-bold flex items-center gap-1.5 transition cursor-pointer ${
                baseLayer === 'satellite'
                  ? 'bg-[#166534] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Satellite className="w-3.5 h-3.5" />
              Satellite Imagery
            </button>
            <button
              onClick={() => setBaseLayer('streets')}
              className={`px-3 py-1 rounded-md font-bold flex items-center gap-1.5 transition cursor-pointer ${
                baseLayer === 'streets'
                  ? 'bg-[#166534] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Cadastral Street
            </button>
          </div>

          <span className="text-[11px] font-semibold text-slate-500 hidden sm:inline">
            Showing {records.length} georeferenced parcels on canvas
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Legend */}
          <div className="hidden md:flex items-center gap-2 text-[11px] bg-white px-2.5 py-1 rounded-lg border border-slate-200">
            <span className="flex items-center gap-1 font-semibold text-emerald-800">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500"></span> Verified (7/12)
            </span>
            <span className="flex items-center gap-1 font-semibold text-red-800">
              <span className="w-2.5 h-2.5 rounded-xs bg-red-500"></span> Disputed
            </span>
            <span className="flex items-center gap-1 font-semibold text-amber-800">
              <span className="w-2.5 h-2.5 rounded-xs bg-amber-500"></span> Selected
            </span>
          </div>

          {onOpenFullGisConsole && (
            <button
              onClick={() => onOpenFullGisConsole(selectedRecord || undefined)}
              className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-md font-bold transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
              title="Open multi-layer Pan-India GIS Console"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full Pan-India GIS Console</span>
            </button>
          )}
        </div>
      </div>

      {/* Map + Selected Parcel Inspector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-slate-200 rounded-xl overflow-hidden bg-white shadow-xs">
        {/* Leaflet Map Stage (8 cols) */}
        <div className="lg:col-span-8 h-[380px] sm:h-[460px] lg:h-[540px] relative border-b lg:border-b-0 lg:border-r border-slate-200">
          <div ref={mapContainerRef} className="w-full h-full z-10" />

          {/* Quick Compass Overlay Card */}
          <div className="absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-slate-300 shadow-sm text-xs font-semibold text-slate-800 flex items-center gap-2 pointer-events-none">
            <Compass className="w-3.5 h-3.5 text-emerald-600 animate-spin" style={{ animationDuration: '12s' }} />
            <span>Interactive Cadastral GIS Viewer</span>
          </div>

          {/* Fit all button overlay */}
          <button
            onClick={() => {
              const map = mapInstanceRef.current;
              if (!map || records.length === 0) return;
              const bounds = L.latLngBounds([]);
              records.forEach(r => {
                if (r.parcelPolygon) r.parcelPolygon.forEach(c => bounds.extend(c as [number, number]));
                else if (r.gisCoordinates) bounds.extend([r.gisCoordinates.lat, r.gisCoordinates.lng]);
              });
              if (bounds.isValid()) map.fitBounds(bounds, { padding: [40, 40] });
            }}
            className="absolute bottom-4 right-4 z-20 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-lg shadow-md text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Recenter All Parcels
          </button>
        </div>

        {/* Selected Parcel Dossier Card (4 cols) */}
        <div className="lg:col-span-4 h-full min-h-[380px] lg:h-[540px] overflow-y-auto p-4 sm:p-5 flex flex-col justify-between bg-white">
          {selectedRecord ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Selected Cadastral Parcel
                  </span>
                  <h4 className="text-base font-bold text-slate-900">
                    Survey No. {selectedRecord.surveyNumber}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Khata: {selectedRecord.khataNumber} • Mutation: {selectedRecord.mutationNumber}
                  </p>
                </div>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded font-bold shrink-0 ${
                    selectedRecord.disputeRiskLevel === 'High'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  Risk: {selectedRecord.disputeRiskScore}/100
                </span>
              </div>

              {/* Ownership & Location */}
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Recorded Owner</span>
                  <div className="font-bold text-slate-900 text-sm">{selectedRecord.ownerName}</div>
                  {selectedRecord.ownerNameMr && (
                    <div className="text-xs text-slate-600 font-serif">{selectedRecord.ownerNameMr}</div>
                  )}
                  {selectedRecord.fatherName && (
                    <div className="text-[11px] text-slate-500">S/O {selectedRecord.fatherName}</div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <div>
                    <span className="text-slate-400 text-[10px] block">State</span>
                    <span className="font-semibold text-slate-800">{selectedRecord.state || 'Maharashtra'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">District</span>
                    <span className="font-semibold text-slate-800">{selectedRecord.district}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Taluka</span>
                    <span className="font-semibold text-slate-800">{selectedRecord.taluka}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Village</span>
                    <span className="font-semibold text-slate-800">{selectedRecord.village}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 bg-emerald-50/50 rounded border border-emerald-100">
                    <span className="text-[10px] text-emerald-700 block font-medium">Extent / Area</span>
                    <span className="font-bold text-emerald-900">{selectedRecord.area}</span>
                  </div>
                  <div className="p-2 bg-blue-50/50 rounded border border-blue-100">
                    <span className="text-[10px] text-blue-700 block font-medium">Classification</span>
                    <span className="font-bold text-blue-900 truncate block">{selectedRecord.landType}</span>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">GPS Centroid (WGS84)</span>
                  <div className="font-mono text-xs text-slate-800 mt-0.5">
                    {selectedRecord.gisCoordinates?.lat.toFixed(5)}°N, {selectedRecord.gisCoordinates?.lng.toFixed(5)}°E
                  </div>
                  {selectedRecord.parcelPolygon && (
                    <div className="text-[10px] text-slate-500 mt-0.5">
                      {selectedRecord.parcelPolygon.length} Georeferenced boundary nodes
                    </div>
                  )}
                </div>

                {selectedRecord.disputeReasons && selectedRecord.disputeReasons.length > 0 && (
                  <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg space-y-1">
                    <span className="font-bold text-red-900 text-[11px] flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                      Cadastral Anomaly / Pending Dispute:
                    </span>
                    {selectedRecord.disputeReasons.map((d, i) => (
                      <p key={i} className="text-[11px] text-red-800 leading-snug">• {d}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-2">
                <button
                  onClick={() => onOpenRecordDetail(selectedRecord)}
                  className="w-full py-2 bg-[#166534] hover:bg-[#14532d] text-white text-xs font-bold rounded transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Inspect Complete Cadastral Dossier
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onDownloadPdf(selectedRecord)}
                    className="py-1.5 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold rounded transition flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Extract 7/12
                  </button>

                  <button
                    onClick={() => onOpenQrModal(selectedRecord)}
                    className="py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-xs font-semibold rounded transition flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    Verify QR
                  </button>
                </div>

                {onOpenParcelModal && (
                  <button
                    onClick={() => onOpenParcelModal(selectedRecord)}
                    className="w-full py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold rounded transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    Inspect High-Res Boundary Nodes
                  </button>
                )}
              </div>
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
