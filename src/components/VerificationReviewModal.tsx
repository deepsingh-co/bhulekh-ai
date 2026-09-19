import React, { useState } from 'react';
import { LandRecord, User, ExtractedField } from '../types';
import { getRecordDocumentPreview } from '../utils/sampleDeeds';
import {
  updateRecordField,
  approveLandRecord,
  rejectLandRecord,
  returnLandRecord
} from '../services/api';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Check,
  Edit2,
  XCircle,
  FileText,
  ShieldCheck,
  QrCode,
  AlertTriangle,
  History,
  Send,
  Lock,
  ChevronRight,
  Maximize2,
  AlertCircle
} from 'lucide-react';

interface VerificationReviewModalProps {
  record: LandRecord;
  currentUser: User;
  onClose: () => void;
  onApproveSuccess: (updatedRecord: LandRecord) => void;
  onRejectSuccess: (updatedRecord: LandRecord) => void;
  onReturnSuccess: (updatedRecord: LandRecord) => void;
  onFieldUpdateSuccess: (updatedRecord: LandRecord) => void;
}

export const VerificationReviewModal: React.FC<VerificationReviewModalProps> = ({
  record,
  currentUser,
  onClose,
  onApproveSuccess,
  onRejectSuccess,
  onReturnSuccess,
  onFieldUpdateSuccess,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [activeEditingField, setActiveEditingField] = useState<string | null>(null);
  const [fieldDraftValue, setFieldDraftValue] = useState<string>('');
  const [fieldRemarks, setFieldRemarks] = useState<string>('');
  const [approvalRemarks, setApprovalRemarks] = useState<string>(
    'Verified against District Revenue archives. Cadastral boundaries match cadastral map.'
  );
  const [rejectionReason, setRejectionReason] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showRejectPrompt, setShowRejectPrompt] = useState<boolean>(false);
  const [showReturnPrompt, setShowReturnPrompt] = useState<boolean>(false);
  const [actionError, setActionError] = useState<string>('');
  const [returnNotes, setReturnNotes] = useState<string>('');
  const [mobileActiveColumn, setMobileActiveColumn] = useState<'deed' | 'ocr' | 'fields'>('fields');

  const fieldsList = Object.values(record.fields || {});

  const handleStartEdit = (field: ExtractedField) => {
    setActiveEditingField(field.fieldName);
    setFieldDraftValue(field.value);
    setFieldRemarks(field.officerRemarks || '');
    setActionError('');
  };

  const handleSaveFieldAction = async (field: ExtractedField, action: 'accepted' | 'edited' | 'rejected') => {
    setIsSubmitting(true);
    setActionError('');
    try {
      const res = await updateRecordField(
        record.id,
        field.fieldName,
        action === 'edited' ? fieldDraftValue : field.value,
        action,
        fieldRemarks
      );
      setIsSubmitting(false);
      if (res.success && res.data) {
        onFieldUpdateSuccess(res.data);
        setActiveEditingField(null);
      } else {
        setActionError(res.message || 'Failed to update field');
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setActionError('Network error while updating field value');
    }
  };

  const handleApproveRecord = async () => {
    setIsSubmitting(true);
    setActionError('');
    try {
      const res = await approveLandRecord(record.id, approvalRemarks, true);
      setIsSubmitting(false);
      if (res.success && res.data) {
        onApproveSuccess(res.data);
      } else {
        setActionError(res.message || 'Approval failed. Verify permissions.');
      }
    } catch (err) {
      setIsSubmitting(false);
      setActionError('Approval failed due to connection error.');
    }
  };

  const handleRejectRecord = async () => {
    if (!rejectionReason.trim()) {
      setActionError('Please enter a specific official reason for rejection.');
      return;
    }
    setIsSubmitting(true);
    setActionError('');
    try {
      const res = await rejectLandRecord(record.id, rejectionReason);
      setIsSubmitting(false);
      if (res.success && res.data) {
        onRejectSuccess(res.data);
      } else {
        setActionError(res.message || 'Rejection failed.');
      }
    } catch (err) {
      setIsSubmitting(false);
      setActionError('Rejection failed due to connection error.');
    }
  };

  const handleReturnRecord = async () => {
    if (!returnNotes.trim()) {
      setActionError('Please specify correction requirements.');
      return;
    }
    setIsSubmitting(true);
    setActionError('');
    try {
      const res = await returnLandRecord(record.id, returnNotes);
      setIsSubmitting(false);
      if (res.success && res.data) {
        onReturnSuccess(res.data);
      } else {
        setActionError(res.message || 'Return failed.');
      }
    } catch (err) {
      setIsSubmitting(false);
      setActionError('Return operation failed.');
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs z-50 flex items-center justify-center p-2 sm:p-4 overflow-hidden">
      <div className="bg-white w-full max-w-[98vw] h-[95vh] rounded-xl shadow-2xl flex flex-col border border-slate-300 overflow-hidden">
        {/* Top Header Bar */}
        <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-amber-400"></span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold tracking-tight">
                  Human-in-the-Loop Verification Review
                </h3>
                <span className="text-[10px] bg-slate-800 text-amber-300 border border-slate-700 px-2 py-0.5 rounded font-mono">
                  {record.id}
                </span>
                <span className="text-[10px] bg-blue-900/80 text-blue-200 px-2 py-0.5 rounded font-mono">
                  Survey: {record.surveyNumber}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Village: {record.village}, {record.taluka} • Reviewing Officer: {currentUser.name} ({currentUser.designation})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 text-xs font-mono bg-slate-800 px-3 py-1 rounded border border-slate-700">
              <span className="text-slate-400">Overall AI Confidence:</span>
              <span className={`font-bold ${
                record.overallConfidence >= 95 ? 'text-emerald-400' : record.overallConfidence >= 70 ? 'text-amber-400' : 'text-red-400'
              }`}>
                {record.overallConfidence}%
              </span>
            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Error Banner */}
        {actionError && (
          <div className="bg-red-600 text-white px-5 py-2 text-xs flex items-center justify-between shadow-sm shrink-0">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-white" />
              <span className="font-semibold">{actionError}</span>
            </div>
            <button
              onClick={() => setActionError('')}
              className="text-red-200 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Mobile View Switcher Tabs (< lg screens) */}
        <div className="lg:hidden bg-slate-800 text-white px-2 py-1.5 flex items-center justify-between gap-1 border-b border-slate-700 shrink-0">
          <button
            onClick={() => setMobileActiveColumn('deed')}
            className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition text-center flex items-center justify-center gap-1 cursor-pointer ${
              mobileActiveColumn === 'deed'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>1. Deed Scan</span>
          </button>
          <button
            onClick={() => setMobileActiveColumn('ocr')}
            className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition text-center flex items-center justify-center gap-1 cursor-pointer ${
              mobileActiveColumn === 'ocr'
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <span>2. Raw OCR</span>
          </button>
          <button
            onClick={() => setMobileActiveColumn('fields')}
            className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition text-center flex items-center justify-center gap-1 cursor-pointer ${
              mobileActiveColumn === 'fields'
                ? 'bg-[#166534] text-white font-bold shadow-xs'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>3. Fields ({fieldsList.length})</span>
          </button>
        </div>

        {/* 3-Column Verification Workspace Layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden bg-slate-100 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {/* =========================================================================
              LEFT COLUMN (4 cols): Original Scanned Archive Document Preview with Zoom/Pan
              ========================================================================= */}
          <div className={`${mobileActiveColumn === 'deed' ? 'flex' : 'hidden'} lg:flex lg:col-span-4 flex-col bg-slate-200 h-full overflow-hidden`}>
            <div className="bg-slate-800 text-slate-200 px-3 py-2 text-xs flex items-center justify-between shrink-0">
              <span className="font-bold flex items-center gap-1.5 text-[11px]">
                <FileText className="w-3.5 h-3.5 text-amber-400" />
                Column 1: Original Scanned Archive Document
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setZoomLevel(prev => Math.max(50, prev - 15))}
                  className="p-1 hover:bg-slate-700 rounded text-slate-300"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] font-mono px-1">{zoomLevel}%</span>
                <button
                  onClick={() => setZoomLevel(prev => Math.min(220, prev + 15))}
                  className="p-1 hover:bg-slate-700 rounded text-slate-300"
                  title="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setZoomLevel(100)}
                  className="p-1 hover:bg-slate-700 rounded text-slate-300"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Document Viewer Canvas */}
            <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-slate-300/60">
              <div
                style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
                className="transition-transform duration-100 max-w-full shadow-lg bg-white p-2 border border-slate-400 rounded w-full flex flex-col items-center"
              >
                {record.fileBase64?.startsWith('data:application/pdf') || (record.documentType === 'PDF' && record.fileBase64) ? (
                  <iframe
                    src={getRecordDocumentPreview(record)}
                    title={record.documentName}
                    className="w-full h-[520px] rounded border border-slate-300"
                  />
                ) : (
                  <img
                    src={getRecordDocumentPreview(record)}
                    alt="Scanned revenue deed"
                    className="max-w-full h-auto object-contain select-none max-h-[550px]"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="text-[9px] text-center text-slate-500 mt-2 font-mono border-t border-slate-200 pt-1 w-full">
                  Archival Specimen: {record.documentName} • Resolution: 300 DPI
                </div>
              </div>
            </div>

            <div className="p-2 bg-slate-800 text-[10px] text-slate-400 flex justify-between">
              <span>Physical Deed Seal: District Registrar Nashik</span>
              <span>Watermark Verified</span>
            </div>
          </div>

          {/* =========================================================================
              CENTER COLUMN (3.5 cols): Raw OCR Extracted Text (Sarvam Vision OCR)
              ========================================================================= */}
          <div className={`${mobileActiveColumn === 'ocr' ? 'flex' : 'hidden'} lg:flex lg:col-span-3 flex-col bg-slate-900 text-slate-200 h-full overflow-hidden`}>
            <div className="bg-slate-950 px-3 py-2 text-xs flex items-center justify-between border-b border-slate-800 shrink-0">
              <span className="font-bold flex items-center gap-1.5 text-[11px] text-amber-300">
                <FileText className="w-3.5 h-3.5" />
                Column 2: Raw Sarvam Vision OCR Text
              </span>
              <span className="text-[10px] font-mono text-slate-400">Devanagari OCR</span>
            </div>

            <div className="flex-1 p-3.5 overflow-y-auto font-mono text-xs text-slate-300 leading-relaxed bg-slate-900">
              <div className="p-2 bg-slate-800/80 rounded border border-slate-700/80 text-[11px] mb-3 text-slate-400">
                OCR recognition output directly emitted by Sarvam Vision OCR engine before entity normalization.
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-200">
                {record.rawOcrText}
              </pre>
            </div>

            {/* OCR Engine Telemetry */}
            <div className="p-2.5 bg-slate-950 border-t border-slate-800 text-[10px] text-slate-400 flex justify-between font-mono">
              <span>Model: Sarvam-Vision-2.5</span>
              <span>Speed: 340ms / page</span>
            </div>
          </div>

          {/* =========================================================================
              RIGHT COLUMN (4.5 cols): Editable Extracted Fields & Officer Decision
              ========================================================================= */}
          <div className={`${mobileActiveColumn === 'fields' ? 'flex' : 'hidden'} lg:flex lg:col-span-5 flex-col bg-white h-full overflow-hidden`}>
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 flex items-center justify-between shrink-0">
              <div>
                <span className="text-xs font-bold text-slate-900">
                  Column 3: Extracted Cadastral Attributes (14 Fields)
                </span>
                <div className="text-[10px] text-slate-500">
                  Verify extracted values. Fields with &lt;70% confidence require manual scrutiny.
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] font-semibold">
                <span className="flex items-center gap-1 text-emerald-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> &gt;95%
                </span>
                <span className="flex items-center gap-1 text-amber-700">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span> 70-95%
                </span>
                <span className="flex items-center gap-1 text-red-700">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span> &lt;70%
                </span>
              </div>
            </div>

            {/* Editable Fields Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {fieldsList.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs">
                  No extracted fields loaded. Run AI processing first.
                </div>
              ) : (
                fieldsList.map((field) => {
                  const isEditing = activeEditingField === field.fieldName;
                  const conf = field.confidence;
                  const confColor =
                    conf >= 95
                      ? 'border-emerald-200 bg-emerald-50/40 text-emerald-800'
                      : conf >= 70
                      ? 'border-amber-200 bg-amber-50/40 text-amber-800'
                      : 'border-red-200 bg-red-50/50 text-red-800';

                  return (
                    <div
                      key={field.fieldName}
                      className={`p-3 rounded-lg border transition text-xs ${
                        isEditing
                          ? 'border-blue-500 bg-blue-50/30 ring-1 ring-blue-400'
                          : field.status === 'accepted'
                          ? 'border-emerald-300 bg-emerald-50/20'
                          : field.status === 'edited'
                          ? 'border-blue-300 bg-blue-50/20'
                          : field.status === 'rejected'
                          ? 'border-red-300 bg-red-50/20'
                          : confColor
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-slate-800">{field.label}</span>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.2 rounded font-mono ${
                              conf >= 95
                                ? 'bg-emerald-100 text-emerald-800'
                                : conf >= 70
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-red-100 text-red-800 font-extrabold'
                            }`}
                          >
                            {conf}% Conf
                          </span>
                          {field.status && field.status !== 'pending' && (
                            <span className="text-[9px] uppercase font-bold px-1 rounded bg-slate-200 text-slate-700">
                              {field.status}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Field Values & Edit Box */}
                      {!isEditing ? (
                        <div className="space-y-1">
                          <div className="text-slate-900 font-semibold text-xs break-words">
                            {field.value || <span className="text-slate-400 italic">Not extracted</span>}
                          </div>
                          {field.ocrSource && field.ocrSource !== field.value && (
                            <div className="text-[10px] text-slate-500 font-mono">
                              Raw OCR: &quot;{field.ocrSource}&quot;
                            </div>
                          )}
                          {field.officerRemarks && (
                            <div className="text-[10px] text-blue-700 font-medium bg-blue-50 px-2 py-0.5 rounded mt-1">
                              Officer Note: {field.officerRemarks}
                            </div>
                          )}

                          {/* Quick Decision Buttons */}
                          <div className="pt-2 flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleSaveFieldAction(field, 'accepted')}
                              className="px-2 py-0.8 text-[11px] font-semibold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 rounded transition flex items-center gap-1"
                              title="Accept AI Extracted Value"
                            >
                              <Check className="w-3 h-3" />
                              Accept AI
                            </button>
                            <button
                              onClick={() => handleStartEdit(field)}
                              className="px-2 py-0.8 text-[11px] font-semibold text-blue-700 bg-blue-100 hover:bg-blue-200 rounded transition flex items-center gap-1"
                              title="Edit Value"
                            >
                              <Edit2 className="w-3 h-3" />
                              Edit Value
                            </button>
                            <button
                              onClick={() => handleSaveFieldAction(field, 'rejected')}
                              className="px-2 py-0.8 text-[11px] font-semibold text-red-700 bg-red-100 hover:bg-red-200 rounded transition flex items-center gap-1"
                              title="Reject Field"
                            >
                              <X className="w-3 h-3" />
                              Reject
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-2 space-y-2 pt-2 border-t border-blue-200">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-600 mb-0.5">
                              Corrected Value:
                            </label>
                            <input
                              type="text"
                              value={fieldDraftValue}
                              onChange={(e) => setFieldDraftValue(e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-blue-400 rounded focus:outline-none bg-white font-medium text-slate-900"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-slate-600 mb-0.5">
                              Audit Reason / Officer Remark:
                            </label>
                            <input
                              type="text"
                              value={fieldRemarks}
                              onChange={(e) => setFieldRemarks(e.target.value)}
                              placeholder="e.g. Corrected Devanagari spelling error from deed"
                              className="w-full px-2.5 py-1 text-xs border border-slate-300 rounded focus:outline-none bg-white text-slate-700"
                            />
                          </div>

                          <div className="flex items-center justify-end gap-1.5 pt-1">
                            <button
                              onClick={() => setActiveEditingField(null)}
                              className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-800"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleSaveFieldAction(field, 'edited')}
                              disabled={isSubmitting}
                              className="px-3 py-1 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 transition"
                            >
                              Save Field & Log Audit
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Final Endorsement Bar */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3 shrink-0">
              {/* Approval Remarks Input */}
              {!showRejectPrompt && !showReturnPrompt && (
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Gazetted Endorsement & Audit Remarks:
                  </label>
                  <input
                    type="text"
                    value={approvalRemarks}
                    onChange={(e) => setApprovalRemarks(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-[#166534] bg-white text-slate-900"
                  />
                </div>
              )}

              {/* Rejection Prompt */}
              {showRejectPrompt && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg space-y-2">
                  <div className="text-xs font-bold text-red-900">
                    Mandatory Scrutiny Rejection Notice:
                  </div>
                  <input
                    type="text"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Enter reason (e.g. Signature mismatch, unreadable deed, fraudulent survey)..."
                    className="w-full px-3 py-1.5 text-xs border border-red-300 rounded bg-white text-red-950"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setShowRejectPrompt(false)}
                      className="px-2.5 py-1 text-xs text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleRejectRecord}
                      disabled={isSubmitting}
                      className="px-3 py-1 text-xs font-bold bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Confirm Rejection
                    </button>
                  </div>
                </div>
              )}

              {/* Return Prompt */}
              {showReturnPrompt && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg space-y-2">
                  <div className="text-xs font-bold text-amber-900">
                    Return to Government Officer for Correction:
                  </div>
                  <input
                    type="text"
                    value={returnNotes}
                    onChange={(e) => setReturnNotes(e.target.value)}
                    placeholder="Instructions for re-scanning or rectifying deed..."
                    className="w-full px-3 py-1.5 text-xs border border-amber-300 rounded bg-white text-amber-950"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setShowReturnPrompt(false)}
                      className="px-2.5 py-1 text-xs text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleReturnRecord}
                      disabled={isSubmitting}
                      className="px-3 py-1 text-xs font-bold bg-amber-600 text-white rounded hover:bg-amber-700"
                    >
                      Return Document
                    </button>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              {!showRejectPrompt && !showReturnPrompt && (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setShowRejectPrompt(true)}
                      className="flex-1 sm:flex-initial px-3 py-2 text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded transition cursor-pointer text-center"
                    >
                      Reject Record
                    </button>
                    <button
                      onClick={() => setShowReturnPrompt(true)}
                      className="flex-1 sm:flex-initial px-3 py-2 text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded transition cursor-pointer text-center"
                    >
                      Return for Correction
                    </button>
                  </div>

                  <button
                    onClick={handleApproveRecord}
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-white bg-[#166534] hover:bg-[#14532d] rounded-md shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Approve & Apply Digital Seal (Publish)
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
