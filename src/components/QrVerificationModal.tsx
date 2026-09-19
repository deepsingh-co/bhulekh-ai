import React from 'react';
import { LandRecord } from '../types';
import {
  X,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Download,
  Building2,
  Calendar,
  ExternalLink
} from 'lucide-react';

interface QrVerificationModalProps {
  record: LandRecord;
  onClose: () => void;
  onDownloadPdf: (record: LandRecord) => void;
}

export const QrVerificationModal: React.FC<QrVerificationModalProps> = ({
  record,
  onClose,
  onDownloadPdf,
}) => {
  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md border border-slate-300 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold">Cryptographic QR Verification</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 text-center space-y-4">
          {/* Simulated QR Code Canvas */}
          <div className="w-44 h-44 mx-auto bg-white p-3 border-2 border-slate-900 rounded-xl shadow-inner flex flex-col items-center justify-center relative">
            <div className="grid grid-cols-6 gap-1 w-full h-full p-2 bg-slate-100 rounded">
              {Array.from({ length: 36 }).map((_, i) => (
                <div
                  key={i}
                  className={`rounded-xs ${
                    (i % 2 === 0 && i % 3 === 0) || i === 0 || i === 5 || i === 30 || i === 35
                      ? 'bg-slate-900'
                      : 'bg-slate-300/60'
                  }`}
                ></div>
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-8 h-8 rounded-full bg-[#166534] text-white flex items-center justify-center text-xs font-bold shadow-md">
                AI
              </div>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Cryptographically Verified Record
            </span>
            <h4 className="text-base font-bold text-slate-900 mt-2">
              Survey No. {record.surveyNumber} • {record.village}
            </h4>
            <p className="text-xs text-slate-500">
              Owner: <strong className="text-slate-800">{record.ownerName}</strong>
            </p>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-left text-xs space-y-1.5 font-mono">
            <div className="text-[10px] text-slate-400 uppercase">Tamper-Evident SHA-256 Seal:</div>
            <div className="text-slate-900 font-bold truncate text-[11px]">{record.digitalSignatureHash}</div>
            <div className="text-slate-500 text-[10px] pt-1 border-t border-slate-200">
              Signer: {record.verifiedBy || 'Revenue Divisional Officer'}
            </div>
            <div className="text-slate-500 text-[10px]">
              Timestamp: {record.verifiedDate || record.uploadDate} (NIC Time Server)
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition"
            >
              Close
            </button>
            <button
              onClick={() => onDownloadPdf(record)}
              className="flex-1 py-2 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded transition shadow-xs flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Download Extract
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
