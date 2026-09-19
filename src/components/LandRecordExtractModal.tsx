import React, { useState } from 'react';
import { LandRecord } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  X,
  Printer,
  ShieldCheck,
  Languages,
  FileCheck,
  CheckCircle2,
} from 'lucide-react';

interface LandRecordExtractModalProps {
  record: LandRecord;
  onClose: () => void;
}

export const LandRecordExtractModal: React.FC<LandRecordExtractModalProps> = ({
  record,
  onClose,
}) => {
  const { currentLanguage, languageOption, supportedLanguages, setLanguage, t } = useLanguage();
  const [bilingualMode, setBilingualMode] = useState(true);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-5 overflow-hidden">
      <div className="bg-white w-full max-w-4xl h-[94vh] rounded-xl shadow-2xl flex flex-col border border-slate-300 overflow-hidden">
        {/* Modal Action Header */}
        <div className="bg-slate-900 text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-sm font-bold flex items-center gap-2">
                <span>{languageOption.sampleRecordTerm}</span>
                <span className="text-[11px] bg-emerald-800 text-emerald-200 px-1.5 py-0.2 rounded font-mono">
                  {languageOption.nativeName}
                </span>
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">
                {t('certified_watermark')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language switch selector right inside extract modal */}
            <select
              value={currentLanguage}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded px-2 py-1 focus:outline-hidden"
              title="Change extract language"
            >
              {supportedLanguages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.flag} {l.nativeName} ({l.name})
                </option>
              ))}
            </select>

            <button
              onClick={() => setBilingualMode(!bilingualMode)}
              className={`px-2.5 py-1 text-xs rounded font-medium border transition ${
                bilingualMode
                  ? 'bg-emerald-800/70 border-emerald-500 text-white'
                  : 'bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              {bilingualMode ? 'Bilingual (EN + Regional)' : 'Single Language'}
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded flex items-center gap-1.5 shadow-xs transition"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Certificate Sheet */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100 flex justify-center print:p-0 print:bg-white">
          <div className="bg-white text-slate-900 w-full max-w-3xl p-6 sm:p-8 rounded-lg shadow-md border border-slate-300 space-y-5 font-sans print:shadow-none print:border-none">
            {/* Government Emblem & Masthead */}
            <div className="text-center border-b-2 border-slate-800 pb-3 space-y-1">
              <div className="flex justify-center mb-1">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
                  alt="Emblem of India"
                  className="h-12 w-auto"
                />
              </div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-700">
                {t('gov_india')} • {t('department')}
              </h2>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
                {languageOption.sampleRecordTerm.toUpperCase()}
              </h1>
              <p className="text-xs text-slate-600 font-serif">
                {t('certified_watermark')}
              </p>
            </div>

            {/* Geographical Hierarchy Table */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs border border-slate-300 p-3 bg-slate-50/50 rounded">
              <div>
                <span className="text-slate-500 font-medium">{t('state')}:</span>
                <div className="font-bold text-slate-900">{record.state || 'Maharashtra'}</div>
              </div>
              <div>
                <span className="text-slate-500 font-medium">{t('district')}:</span>
                <div className="font-bold text-slate-900">{record.district}</div>
              </div>
              <div>
                <span className="text-slate-500 font-medium">{t('taluka')}:</span>
                <div className="font-bold text-slate-900">{record.taluka}</div>
              </div>
              <div>
                <span className="text-slate-500 font-medium">{t('village')}:</span>
                <div className="font-bold text-slate-900">{record.village}</div>
              </div>
            </div>

            {/* Form 7: Ownership & Survey Particulars */}
            <div className="border border-slate-300 rounded overflow-hidden">
              <div className="bg-slate-800 text-white px-3 py-1.5 text-xs font-bold flex justify-between">
                <span>{t('record_of_rights')}</span>
                <span>{t('survey_no')}: {record.surveyNumber}</span>
              </div>
              <table className="w-full text-left text-xs border-collapse">
                <tbody>
                  <tr className="border-b border-slate-200">
                    <td className="p-2.5 bg-slate-50 font-semibold w-1/3 border-r border-slate-200">
                      {t('survey_no')} / {t('hissa_no')}
                    </td>
                    <td className="p-2.5 font-bold font-mono text-slate-900">
                      {record.surveyNumber} {record.hissaNumber ? `/ ${record.hissaNumber}` : ''}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="p-2.5 bg-slate-50 font-semibold border-r border-slate-200">
                      {t('owner_name')}
                    </td>
                    <td className="p-2.5 font-bold text-slate-900 text-sm">
                      {record.ownerName}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="p-2.5 bg-slate-50 font-semibold border-r border-slate-200">
                      {t('cultivator_name')}
                    </td>
                    <td className="p-2.5 text-slate-800">
                      {record.cultivatorName || record.ownerName} (Occupant Class-1)
                    </td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="p-2.5 bg-slate-50 font-semibold border-r border-slate-200">
                      {t('area_hectares')}
                    </td>
                    <td className="p-2.5 font-bold text-slate-900">
                      {record.area}
                    </td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="p-2.5 bg-slate-50 font-semibold border-r border-slate-200">
                      {t('land_type')} & {t('assessment_tax')}
                    </td>
                    <td className="p-2.5 text-slate-800">
                      {record.landType} • Assessment: {record.assessmentTax || '₹ 45.50 / year'}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2.5 bg-slate-50 font-semibold border-r border-slate-200">
                      {t('dispute_risk')}
                    </td>
                    <td className="p-2.5 text-slate-700">
                      {record.disputeRiskLevel === 'High'
                        ? 'Caution: Civil court litigation registered. Refer to case number TS/2024/918.'
                        : 'Nil. Clear unencumbered title endorsed in government registry.'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Crop & Land Agricultural Register */}
            <div className="border border-slate-300 rounded overflow-hidden">
              <div className="bg-slate-800 text-white px-3 py-1.5 text-xs font-bold flex justify-between">
                <span>Crop & Land Register Particulars</span>
                <span>Revenue Year: 2025-2026</span>
              </div>
              <div className="p-3 text-xs grid grid-cols-3 gap-2">
                <div>
                  <span className="text-slate-500">Major Crops:</span>
                  <div className="font-semibold text-slate-900">Wheat / Sugarcane / Cotton</div>
                </div>
                <div>
                  <span className="text-slate-500">Irrigation:</span>
                  <div className="font-semibold text-slate-900">Canal, Well & Borewell</div>
                </div>
                <div>
                  <span className="text-slate-500">Uncultivated:</span>
                  <div className="font-semibold text-slate-900">0.02 Hectares</div>
                </div>
              </div>
            </div>

            {/* Four Boundaries */}
            <div className="border border-slate-300 rounded p-3 text-xs space-y-1.5">
              <div className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                Cadastral Boundary Endorsements (चतुःसीमा):
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-700">
                <div>North: <strong>{record.boundaryDetails.north}</strong></div>
                <div>South: <strong>{record.boundaryDetails.south}</strong></div>
                <div>East: <strong>{record.boundaryDetails.east}</strong></div>
                <div>West: <strong>{record.boundaryDetails.west}</strong></div>
              </div>
            </div>

            {/* Gazetted Certification & Security Seal */}
            <div className="border-t-2 border-slate-800 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-xs text-left">
                <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{t('status_verified')}</span>
                </div>
                <div className="text-slate-500 text-[11px] font-mono">
                  Signer: {record.verifiedBy || 'Revenue Divisional Officer'}
                </div>
                <div className="text-slate-500 text-[11px] font-mono">
                  Date: {record.verifiedDate || record.uploadDate} (IST)
                </div>
                <div className="text-slate-500 text-[10px] font-mono break-all max-w-sm">
                  SHA-256: {record.digitalSignatureHash}
                </div>
              </div>

              {/* Simulated QR Code Stamp */}
              <div className="text-center">
                <div className="w-24 h-24 border-2 border-slate-900 rounded p-1 bg-white mx-auto flex items-center justify-center">
                  <div className="grid grid-cols-4 gap-0.5 w-full h-full">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-xs ${i % 2 === 0 ? 'bg-slate-900' : 'bg-slate-200'}`}
                      ></div>
                    ))}
                  </div>
                </div>
                <span className="text-[10px] font-mono text-slate-500 mt-1 block">
                  Scan to Verify Online
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
