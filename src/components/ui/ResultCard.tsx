"use client";

import React, { useState } from "react";
import { Copy, Check, Share2, Printer, Sparkles, QrCode, FileText, Download } from "lucide-react";

interface SecondaryStat {
  label: string;
  value: string;
  subtext?: string;
  highlight?: boolean;
}

interface ResultCardProps {
  title: string;
  primaryValue: string;
  periodLabel?: string;
  secondaryStats?: SecondaryStat[];
  badge?: string;
  onShare?: () => void;
  onPrint?: () => void;
  onDownloadPDF?: () => void;
  onDownloadPNG?: () => void;
  onOpenQR?: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  title,
  primaryValue,
  periodLabel,
  secondaryStats = [],
  badge = "ESTIMATE",
  onShare,
  onPrint,
  onDownloadPDF,
  onDownloadPNG,
  onOpenQR,
}) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`${title}: ${primaryValue} ${periodLabel ? `(${periodLabel})` : ""}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="result-card-container"
      className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 dark:from-emerald-950/20 dark:via-slate-900 dark:to-slate-900 p-6 md:p-8 shadow-xl shadow-emerald-500/5 transition duration-300"
    >
      {/* Background Subtle Accent Glow */}
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between pb-4 flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60">
          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
          {badge}
        </span>

        <div className="flex items-center gap-1.5 no-print">
          {onOpenQR && (
            <button
              onClick={onOpenQR}
              title="Generate QR Code"
              className="rounded-lg p-2 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-emerald-400 transition"
            >
              <QrCode className="w-4 h-4" />
            </button>
          )}

          {onDownloadPDF && (
            <button
              onClick={onDownloadPDF}
              title="Download PDF Report"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition"
            >
              <FileText className="w-4 h-4 text-emerald-600" />
            </button>
          )}

          {onDownloadPNG && (
            <button
              onClick={onDownloadPNG}
              title="Download Image (PNG)"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition"
            >
              <Download className="w-4 h-4 text-indigo-500" />
            </button>
          )}

          <button
            onClick={copyToClipboard}
            title="Copy Result"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>
          {onShare && (
            <button
              onClick={onShare}
              title="Share Calculation"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition"
            >
              <Share2 className="w-4 h-4" />
            </button>
          )}
          {onPrint && (
            <button
              onClick={onPrint}
              title="Print Summary"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition"
            >
              <Printer className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight font-sans">
            {primaryValue}
          </span>
          {periodLabel && (
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              / {periodLabel}
            </span>
          )}
        </div>
      </div>

      {secondaryStats.length > 0 && (
        <div className="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-2 md:grid-cols-3 gap-4">
          {secondaryStats.map((stat, idx) => (
            <div key={idx} className="space-y-0.5">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
                {stat.label}
              </span>
              <span
                className={`text-lg md:text-xl font-extrabold tracking-tight ${
                  stat.highlight
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-slate-800 dark:text-slate-200"
                }`}
              >
                {stat.value}
              </span>
              {stat.subtext && (
                <span className="text-[10px] text-slate-400 dark:text-slate-500 block">
                  {stat.subtext}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
