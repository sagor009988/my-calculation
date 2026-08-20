"use client";

import React, { useState, useEffect, useRef } from "react";
import { decodeQRData, DecodedQRData } from "@/lib/qr/qrParser";
import { parseDocumentImageFile, ParsedDocumentResult } from "@/lib/ocr/documentImageParser";
import { X, Camera, Upload, CheckCircle2, AlertCircle, FileText, QrCode } from "lucide-react";

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanSuccess?: (data: DecodedQRData | ParsedDocumentResult) => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({
  isOpen,
  onClose,
  onScanSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<"camera" | "upload">("upload");
  const [scannedResult, setScannedResult] = useState<DecodedQRData | null>(null);
  const [documentResult, setDocumentResult] = useState<ParsedDocumentResult | null>(null);
  const [isScanningFile, setIsScanningFile] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const scannerContainerRef = useRef<HTMLDivElement>(null);
  const scannerInstanceRef = useRef<any>(null);

  // Initialize Html5Qrcode Scanner when camera tab is active
  useEffect(() => {
    if (!isOpen || activeTab !== "camera") return;

    let isMounted = true;

    async function initCamera() {
      try {
        const { Html5Qrcode } = await import("html5-qrcode");
        if (!isMounted) return;

        const html5Qrcode = new Html5Qrcode("qr-reader-element");
        scannerInstanceRef.current = html5Qrcode;

        await html5Qrcode.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 220, height: 220 } },
          (decodedText) => {
            const decoded = decodeQRData(decodedText);
            setScannedResult(decoded);
            if (onScanSuccess) onScanSuccess(decoded);
            html5Qrcode.stop().catch(() => {});
          },
          () => {}
        );
      } catch (err) {
        console.warn("Camera access failed or unavailable", err);
        setErrorMsg("Unable to access camera. Please allow camera permissions or upload an image file.");
      }
    }

    initCamera();

    return () => {
      isMounted = false;
      if (scannerInstanceRef.current) {
        scannerInstanceRef.current.stop().catch(() => {});
      }
    };
  }, [isOpen, activeTab, onScanSuccess]);

  if (!isOpen) return null;

  // File Upload Handler (Scans file for QR or parses text document)
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsScanningFile(true);
    setErrorMsg(null);
    setScannedResult(null);
    setDocumentResult(null);

    try {
      // 1. Try scanning QR code from uploaded image file
      const { Html5Qrcode } = await import("html5-qrcode");
      const html5Qrcode = new Html5Qrcode("qr-file-dummy");
      try {
        const qrText = await html5Qrcode.scanFile(file, true);
        const decoded = decodeQRData(qrText);
        setScannedResult(decoded);
        if (onScanSuccess) onScanSuccess(decoded);
        setIsScanningFile(false);
        return;
      } catch (qrErr) {
        // Not a QR code image, proceed to Document Text OCR parsing
      }

      // 2. Parse text/financial fields from document image
      const parsedDoc = await parseDocumentImageFile(file);
      setDocumentResult(parsedDoc);
      if (onScanSuccess) onScanSuccess(parsedDoc);
    } catch (err) {
      console.error("File parsing failed", err);
      setErrorMsg("Could not decode QR or read numbers from this image. Try another file.");
    } finally {
      setIsScanningFile(false);
    }
  };

  const handleApplyResult = () => {
    if (scannedResult) {
      if (scannedResult.type === "Salary" && scannedResult.params.grossSalary) {
        window.location.href = `/bd/salary-calculator?grossSalary=${scannedResult.params.grossSalary}`;
      } else if (scannedResult.rawUrl) {
        window.location.href = scannedResult.rawUrl;
      }
    } else if (documentResult) {
      const f = documentResult.extractedFields;
      if (f.grossSalary) {
        window.location.href = `/bd/salary-calculator?grossSalary=${f.grossSalary}&basicSalary=${f.basicSalary || 0}`;
      } else if (f.loanAmount) {
        window.location.href = `/bd/loan-calculator?loanAmount=${f.loanAmount}&annualInterestRate=${f.interestRate || 8.5}`;
      } else if (f.annualIncome) {
        window.location.href = `/bd/tax-calculator?annualIncome=${f.annualIncome}`;
      }
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      {/* Hidden dummy div for Html5Qrcode scanFile */}
      <div id="qr-file-dummy" className="hidden" />

      <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden space-y-4 p-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              QR Scanner & Image Document Reader
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
          <button
            onClick={() => setActiveTab("upload")}
            className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-1.5 transition ${
              activeTab === "upload"
                ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Upload className="w-4 h-4" /> Upload Document / Image
          </button>
          <button
            onClick={() => setActiveTab("camera")}
            className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-1.5 transition ${
              activeTab === "camera"
                ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Camera className="w-4 h-4" /> Live Camera Scanner
          </button>
        </div>

        {/* Camera View */}
        {activeTab === "camera" && (
          <div className="space-y-3">
            <div
              id="qr-reader-element"
              className="w-full h-56 rounded-2xl bg-slate-900 overflow-hidden flex items-center justify-center"
            />
            {errorMsg && (
              <p className="text-xs text-rose-500 flex items-center gap-1 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" /> {errorMsg}
              </p>
            )}
          </div>
        )}

        {/* File Upload View */}
        {activeTab === "upload" && (
          <div className="space-y-4">
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl cursor-pointer bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 transition p-4 text-center">
              <Upload className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mb-2" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Upload Salary Slip, QR Image, or Financial Document
              </span>
              <span className="text-[11px] text-slate-400 mt-1">
                Supports PNG, JPG, WebP. Auto-scans QR codes and extracts financial numbers.
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {isScanningFile && (
              <div className="text-center text-xs font-semibold text-emerald-600 animate-pulse">
                Analyzing image & decoding financial data...
              </div>
            )}
          </div>
        )}

        {/* Decoded QR Result */}
        {scannedResult && (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-500/30 space-y-2 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Scanned QR Payload: {scannedResult.type}
            </div>
            {scannedResult.userAccount ? (
              <div className="space-y-0.5 font-mono text-slate-700 dark:text-slate-300">
                <p>Account ID: {scannedResult.userAccount.id}</p>
                <p>Name: {scannedResult.userAccount.name}</p>
              </div>
            ) : (
              <div className="font-mono text-slate-700 dark:text-slate-300">
                {Object.entries(scannedResult.params).map(([k, v]) => (
                  <p key={k}>
                    {k}: <strong>{String(v)}</strong>
                  </p>
                ))}
              </div>
            )}
            <button
              onClick={handleApplyResult}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition"
            >
              Calculate with Scanned Parameters
            </button>
          </div>
        )}

        {/* Decoded Document OCR Result */}
        {documentResult && !scannedResult && (
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-emerald-500" /> Detected: {documentResult.detectedType} Document
              </span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono font-bold">
                Confidence: {(documentResult.confidenceScore * 100).toFixed(0)}%
              </span>
            </div>

            <div className="space-y-1 font-mono text-slate-700 dark:text-slate-300 pt-1">
              {Object.entries(documentResult.extractedFields).map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-slate-100 dark:border-slate-700/60 py-0.5">
                  <span className="capitalize">{k.replace(/([A-Z])/g, " $1")}:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{String(v)}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleApplyResult}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition"
            >
              Calculate with Extracted Parameters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
