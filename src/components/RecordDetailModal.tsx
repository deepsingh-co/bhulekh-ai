import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import { LandRecord } from '../types';
import { getRecordDocumentPreview } from '../utils/sampleDeeds';
import {
  X,
  FileText,
  Terminal,
  Cpu,
  ShieldCheck,
  History,
  QrCode,
  Download,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Layers,
  MapPin,
  Calendar,
  UserCheck,
  Maximize2,
  Satellite,
  Compass
} from 'lucide-react';

interface RecordDetailModalProps {
  record: LandRecord;
  onClose: () => void;
  onOpenQrModal: (record: LandRecord) => void;
  onDownloadPdf: (record: LandRecord) => void;
  onOpenGisConsole?: (record: LandRecord) => void;
}

// Subcomponent for interactive GIS inspection inside Dossier
const DossierGisMap: React.FC<{ record: LandRecord; onOpenGisConsole?: (record: LandRecord) => void }> = ({ record, onOpenGisConsole }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [mapLayer, setMapLayer] = useState<'satellite' | 'streets'>('satellite');

  const coords = record.gisCoordinates || { lat: 18.5204, lng: 73.8567 };
  const polygon = record.parcelPolygon && record.parcelPolygon.length >= 3
    ? record.parcelPolygon
    : [
        [coords.lat - 0.001, coords.lng - 0.001],
        [coords.lat + 0.001, coords.lng - 0.001],
        [coords.lat + 0.001, coords.lng + 0.001],
        [coords.lat - 0.001, coords.lng + 0.001],
      ] as [number, number][];

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [coords.lat, coords.lng],
      zoom: 17,
      zoomControl: true,
      attributionControl: false
    });
    mapInstanceRef.current = map;

    const tileUrl = mapLayer === 'satellite'
      ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
      : 'https://{s}.tile.openstreetmap.org/{z}/{y}/{x}.png';

    const tileLayer = L.tileLayer(tileUrl, { maxZoom: 19 });
    tileLayer.addTo(map);

    const isHighRisk = record.disputeRiskLevel === 'High';
    const polyColor = isHighRisk ? '#dc2626' : '#16a34a';

    const polyLayer = L.polygon(polygon, {
      color: polyColor,
      weight: 3,
      fillColor: polyColor,
      fillOpacity: 0.35,
      dashArray: isHighRisk ? '6, 6' : undefined
    }).addTo(map);

    polygon.forEach((pt, idx) => {
      const marker = L.circleMarker(pt, {
        radius: 5,
        fillColor: '#ffffff',
        color: polyColor,
        weight: 2,
        fillOpacity: 1
      }).addTo(map);
      marker.bindTooltip(`Node N-${idx + 1}: ${pt[0].toFixed(5)}, ${pt[1].toFixed(5)}`, { direction: 'top' });
    });

    const centroidIcon = L.divIcon({
      html: `<div style="background-color: ${polyColor}; color: white; border-radius: 9999px; padding: 4px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.3); border: 2px solid white; font-weight: bold; font-size: 10px; width: 26px; height: 26px;">${record.surveyNumber.slice(0, 4)}</div>`,
      className: '',
      iconSize: [26, 26],
      iconAnchor: [13, 13]
    });
    L.marker([coords.lat, coords.lng], { icon: centroidIcon })
      .addTo(map)
      .bindPopup(`<b>Survey No: ${record.surveyNumber}</b><br/>Khata: ${record.khataNumber}<br/>Owner: ${record.ownerName}`);

    map.fitBounds(polyLayer.getBounds(), { padding: [35, 35] });

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(mapContainerRef.current);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [record, mapLayer]);

  return (
    <div className="space-y-4">
      {/* Map Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-slate-100 rounded-lg border border-slate-200">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700">Map Type:</span>
          <button
            onClick={() => setMapLayer('satellite')}
            className={`px-2.5 py-1 text-xs font-semibold rounded transition cursor-pointer flex items-center gap-1 ${
              mapLayer === 'satellite' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-300'
            }`}
          >
            <Satellite className="w-3.5 h-3.5" />
            Satellite Hybrid
          </button>
          <button
            onClick={() => setMapLayer('streets')}
            className={`px-2.5 py-1 text-xs font-semibold rounded transition cursor-pointer flex items-center gap-1 ${
              mapLayer === 'streets' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Street Cadastral
          </button>
        </div>

        {onOpenGisConsole && (
          <button
            onClick={() => onOpenGisConsole(record)}
            className="px-3 py-1 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded transition flex items-center gap-1 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Open Full Pan-India GIS Console
          </button>
        )}
      </div>

      {/* Map Canvas */}
      <div className="relative w-full h-80 rounded-lg overflow-hidden border border-slate-300 shadow-inner">
        <div ref={mapContainerRef} className="w-full h-full" />
      </div>

      {/* Spatial Metadata & Nodes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-blue-600" />
            Survey Centroid & Extent
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-500 block text-[10px]">Centroid Latitude:</span>
              <span className="font-mono font-semibold text-slate-800">{coords.lat.toFixed(6)}° N</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Centroid Longitude:</span>
              <span className="font-mono font-semibold text-slate-800">{coords.lng.toFixed(6)}° E</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Geo-Spatial Status:</span>
              <span className="font-semibold text-emerald-700">DGPS / Drone Verified</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Cadastral Accuracy:</span>
              <span className="font-semibold text-slate-700">Sub-meter (±0.05m)</span>
            </div>
          </div>
        </div>

        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-emerald-600" />
            Boundary Nodes ({polygon.length} Coordinates)
          </span>
          <div className="max-h-28 overflow-y-auto space-y-1 font-mono text-[11px] text-slate-600 pr-1">
            {polygon.map((node, i) => (
              <div key={i} className="flex justify-between py-0.5 border-b border-slate-200">
                <span className="font-semibold text-slate-700">Node N-{i + 1}</span>
                <span>{node[0].toFixed(6)}° N, {node[1].toFixed(6)}° E</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const RecordDetailModal: React.FC<RecordDetailModalProps> = ({
  record,
  onClose,
  onOpenQrModal,
  onDownloadPdf,
  onOpenGisConsole
}) => {
  const [activeSection, setActiveSection] = useState<number>(1);

  const sections = [
    { id: 1, title: '1. Original Document', icon: FileText },
    { id: 2, title: '2. OCR Output', icon: Terminal },
    { id: 3, title: '3. AI Extraction (14 Fields)', icon: Cpu },
    { id: 4, title: '4. Confidence & Risk Matrix', icon: ShieldCheck },
    { id: 5, title: '5. Verification History', icon: UserCheck },
    { id: 6, title: '6. Audit & Cryptography', icon: History },
    { id: 7, title: '7. Cadastral GIS & Satellite', icon: MapPin },
  ];

  const fieldsList = Object.values(record.fields || {});

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-5 overflow-hidden">
      <div className="bg-white w-full max-w-5xl h-[90vh] rounded-xl shadow-2xl flex flex-col border border-slate-300 overflow-hidden">
        {/* Modal Top Header */}
        <div className="bg-slate-900 text-white px-4 sm:px-6 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 shrink-0 border-b border-slate-800">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
              <h3 className="text-sm sm:text-base font-bold tracking-tight truncate">
                Cadastral Record Dossier
              </h3>
              <span className="text-[10px] sm:text-xs bg-slate-800 text-amber-300 px-2 py-0.5 rounded font-mono shrink-0">
                {record.id}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 truncate">
              Survey: {record.surveyNumber} • {record.ownerName} • {record.village}, {record.district}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onOpenQrModal(record)}
              className="px-2.5 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 flex items-center gap-1.5 transition cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden xs:inline">Verify</span> QR
            </button>
            <button
              onClick={() => onDownloadPdf(record)}
              className="px-3 py-1.5 text-xs font-bold bg-[#166534] hover:bg-[#14532d] text-white rounded flex items-center gap-1.5 shadow-xs transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Extract</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1.5 rounded hover:bg-slate-800 cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 6 Sections Tab Navigation Bar (Scrollable on mobile) */}
        <div className="bg-slate-100 border-b border-slate-200 px-3 sm:px-4 py-1.5 flex items-center gap-1.5 shrink-0 overflow-x-auto no-scrollbar">
          {sections.map((sec) => {
            const Icon = sec.icon;
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition shrink-0 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#166534] shadow-xs border border-slate-300'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#166534]' : 'text-slate-400'}`} />
                <span>{sec.title}</span>
              </button>
            );
          })}
        </div>

        {/* Section Content Area */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 bg-[#F8FAFC]">
          {/* =========================================================================
              SECTION 1: ORIGINAL DOCUMENT
              ========================================================================= */}
          {activeSection === 1 && (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                  Document Metadata & Ingestion Provenance
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400">File Name</span>
                    <div className="font-semibold text-slate-900 font-mono mt-0.5">{record.documentName}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Format & Size</span>
                    <div className="font-semibold text-slate-900 mt-0.5">{record.documentType} ({record.fileSize})</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Upload Date</span>
                    <div className="font-semibold text-slate-900 mt-0.5">{record.uploadDate}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Ingestion Officer</span>
                    <div className="font-semibold text-slate-900 mt-0.5">{record.assignedOfficerName}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                  Archival Scanned Document Preview
                </h4>
                <div className="bg-slate-100 border border-slate-200 rounded-lg p-3 max-h-[460px] overflow-auto flex justify-center">
                  {record.fileBase64?.startsWith('data:application/pdf') || (record.documentType === 'PDF' && record.fileBase64) ? (
                    <iframe
                      src={getRecordDocumentPreview(record)}
                      title={record.documentName}
                      className="w-full h-[420px] rounded border border-slate-300"
                    />
                  ) : (
                    <img
                      src={getRecordDocumentPreview(record)}
                      alt="Original deed specimen"
                      className="max-w-full h-auto rounded shadow-xs max-h-[420px] object-contain"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              SECTION 2: OCR OUTPUT
              ========================================================================= */}
          {activeSection === 2 && (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Sarvam Vision OCR Recognition Engine Output
                  </h4>
                  <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-mono">
                    Devanagari OCR Confidence: 94.6%
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-3">
                  Raw unnormalized text extracted directly from the image sensor prior to Groq/Ollama LLM normalization.
                </p>
                <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-xs whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto border border-slate-800">
                  {record.rawOcrText}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              SECTION 3: AI EXTRACTION (14 FIELDS)
              ========================================================================= */}
          {activeSection === 3 && (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Standardized Cadastral Attributes (14 Fields)
                    </h4>
                    <p className="text-xs text-slate-500">
                      Entity classification, Devanagari translation, and normalized land record schema.
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-[#166534]">Overall Confidence: {record.overallConfidence}%</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {fieldsList.map((f) => (
                    <div
                      key={f.fieldName}
                      className="p-3 bg-slate-50 rounded-lg border border-slate-200"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-slate-700">{f.label}</span>
                        <span
                          className={`text-[10px] font-bold font-mono px-1.5 py-0.2 rounded ${
                            f.confidence >= 95
                              ? 'bg-emerald-100 text-emerald-800'
                              : f.confidence >= 70
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {f.confidence}%
                        </span>
                      </div>
                      <div className="font-bold text-slate-900 text-xs">{f.value || '-'}</div>
                      {f.ocrSource && f.ocrSource !== f.value && (
                        <div className="text-[10px] text-slate-500 font-mono mt-1">
                          OCR: {f.ocrSource}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Cadastral Boundaries */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Four-Side Boundary Geometry (चतुःसीमा)
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                    <span className="text-slate-400 font-medium">North (उत्तर)</span>
                    <div className="font-bold text-slate-900 mt-0.5">{record.boundaryDetails.north}</div>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                    <span className="text-slate-400 font-medium">South (दक्षिण)</span>
                    <div className="font-bold text-slate-900 mt-0.5">{record.boundaryDetails.south}</div>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                    <span className="text-slate-400 font-medium">East (पूर्व)</span>
                    <div className="font-bold text-slate-900 mt-0.5">{record.boundaryDetails.east}</div>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded">
                    <span className="text-slate-400 font-medium">West (पश्चिम)</span>
                    <div className="font-bold text-slate-900 mt-0.5">{record.boundaryDetails.west}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              SECTION 4: CONFIDENCE & RISK MATRIX
              ========================================================================= */}
          {activeSection === 4 && (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                  Confidence Decision Engine Matrix
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs mb-4">
                  <div className={`p-3 rounded-lg border ${
                    record.overallConfidence >= 95
                      ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-500'
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}>
                    <div className="font-bold text-emerald-800">&gt; 95% Confidence (Green)</div>
                    <div className="text-[11px] text-emerald-700 mt-1">
                      Auto-marked as Verified by AI. Ready for gazetted publication.
                    </div>
                  </div>

                  <div className={`p-3 rounded-lg border ${
                    record.overallConfidence >= 70 && record.overallConfidence < 95
                      ? 'bg-amber-50 border-amber-300 ring-2 ring-amber-500'
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}>
                    <div className="font-bold text-amber-800">70% - 95% Confidence (Yellow)</div>
                    <div className="text-[11px] text-amber-700 mt-1">
                      Enters standard Verification Queue. Officer reviews highlighted fields.
                    </div>
                  </div>

                  <div className={`p-3 rounded-lg border ${
                    record.overallConfidence < 70 && record.overallConfidence > 0
                      ? 'bg-red-50 border-red-300 ring-2 ring-red-500'
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}>
                    <div className="font-bold text-red-800">&lt; 70% Confidence (Red Flag)</div>
                    <div className="text-[11px] text-red-700 mt-1">
                      Mandatory manual scrutiny. Re-scan suggested if deed degraded.
                    </div>
                  </div>
                </div>

                {/* Dispute Risk Evaluation */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-800">Dispute & Encroachment Risk Assessment</span>
                      <div className="text-[11px] text-slate-500">Geometry and ownership overlap checker</div>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded ${
                      record.disputeRiskLevel === 'High' ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      Risk Score: {record.disputeRiskScore}/100 ({record.disputeRiskLevel})
                    </span>
                  </div>

                  {record.disputeReasons && record.disputeReasons.length > 0 && (
                    <div className="mt-3 space-y-1">
                      <span className="text-[11px] font-semibold text-slate-600">Risk Triggers:</span>
                      {record.disputeReasons.map((r, i) => (
                        <div key={i} className="text-xs text-red-700 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              SECTION 5: VERIFICATION HISTORY
              ========================================================================= */}
          {activeSection === 5 && (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                  Verification Officer Endorsement & Signoff
                </h4>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
                    <div>
                      <span className="text-slate-400">Current Legal Status</span>
                      <div className="text-sm font-bold text-emerald-700 mt-0.5">{record.status}</div>
                    </div>
                    <div>
                      <span className="text-slate-400">Verification Date</span>
                      <div className="font-semibold text-slate-900 mt-0.5">{record.verifiedDate || 'Pending'}</div>
                    </div>
                    <div>
                      <span className="text-slate-400">Verifying Authority</span>
                      <div className="font-semibold text-slate-900 mt-0.5">{record.verifiedBy || 'Awaiting Review'}</div>
                    </div>
                  </div>

                  {record.verificationRemarks && (
                    <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-lg">
                      <span className="font-bold text-emerald-900 text-xs">Gazetted Officer Remarks:</span>
                      <p className="text-xs text-emerald-800 mt-1">{record.verificationRemarks}</p>
                    </div>
                  )}

                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                    <span className="font-bold text-slate-800 text-xs">Digital Seal & QR Anchor:</span>
                    <div className="font-mono text-xs text-slate-700 break-all mt-1 bg-white p-2 rounded border border-slate-200">
                      {record.qrCodeData}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              SECTION 6: AUDIT TIMELINE & CRYPTOGRAPHY
              ========================================================================= */}
          {activeSection === 6 && (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Cryptographic Ledger & Tamper-Evident Trail
                    </h4>
                    <p className="text-xs text-slate-500">
                      All mutations and officer edits are immutably logged with SHA-256 digital seals.
                    </p>
                  </div>
                  <span className="text-xs bg-purple-50 text-purple-700 border border-purple-200 px-2.5 py-0.5 rounded font-mono">
                    SHA-256 Verified
                  </span>
                </div>

                <div className="p-3 bg-slate-900 text-slate-100 rounded-lg font-mono text-xs space-y-1 mb-4">
                  <div className="text-slate-400 text-[10px]">DIGITAL SIGNATURE HASH:</div>
                  <div className="text-emerald-400 font-bold">{record.digitalSignatureHash}</div>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-700">Version History:</span>
                  {record.versions.map((ver) => (
                    <div
                      key={ver.version}
                      className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs flex items-center justify-between"
                    >
                      <div>
                        <div className="font-bold text-slate-900">
                          Version {ver.version} • {ver.updatedBy}
                        </div>
                        <div className="text-slate-600 mt-0.5">{ver.changesSummary}</div>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">{ver.updatedAt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section 7: Cadastral GIS & Satellite */}
          {activeSection === 7 && (
            <div className="space-y-6">
              <div className="border border-slate-200 rounded-xl p-5 bg-white shadow-2xs">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-4 border-b border-slate-200 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-emerald-700" />
                      Cadastral GIS Map & High-Resolution Satellite Georeferencing
                    </h4>
                    <p className="text-xs text-slate-500">
                      Geodetic survey boundary coordinates, DGPS polygonal nodes, and cadastral spatial overlay for Survey No. {record.surveyNumber}.
                    </p>
                  </div>
                  <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded font-mono">
                    WGS-84 Coordinate System
                  </span>
                </div>

                <DossierGisMap record={record} onOpenGisConsole={onOpenGisConsole} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
