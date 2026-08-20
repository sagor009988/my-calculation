"use client";

import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { encodeCalculationToURL } from "@/lib/qr/qrParser";
import { downloadAsPNG } from "@/lib/export/pdfExport";
import { X, QrCode, Copy, Check, Download, Share2 } from "lucide-react";

interface QRCodeGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  type: "Salary" | "Tax" | "Loan" | "EMI" | "Savings" | "Investment" | "Account";
  params?: Record<string, any>;
  userAccount?: {
    id: string;
    name: string;
    email?: string;
  };
}

export const QRCodeGeneratorModal: React.FC<QRCodeGeneratorModalProps> = ({
  isOpen,
  onClose,
  title = "Share via QR Code",
  type,
  params = {},
  userAccount,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  let qrValue = "";
  if (type === "Account" && userAccount) {
    qrValue = JSON.stringify({ type: "Account", ...userAccount });
  } else {
    qrValue = encodeCalculationToURL(type as any, params);
  }

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(qrValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQR = () => {
    downloadAsPNG("qr-code-element", `${type.toLowerCase()}-calculation-qr.png`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden space-y-4 p-6 text-center">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* QR Code Container */}
        <div
          id="qr-code-element"
          className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 inline-block shadow-inner"
        >
          <QRCodeSVG value={qrValue} size={180} level="H" includeMargin />
          <p className="text-[10px] font-mono font-bold text-slate-500 mt-2">
            CALCULATE • {type.toUpperCase()} STATUS
          </p>
        </div>

        {/* Text Preview & Actions */}
        <div className="space-y-2 text-xs">
          <p className="text-slate-500 dark:text-slate-400">
            Scan this QR code with any smartphone camera or Calculate scanner to instantly load this status.
          </p>

          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={handleCopyUrl}
              className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied!" : "Copy Link"}
            </button>

            <button
              onClick={handleDownloadQR}
              className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center justify-center gap-1.5 shadow-md transition"
            >
              <Download className="w-4 h-4" /> Download QR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
