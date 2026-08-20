"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getRecentCalculations, clearRecentCalculations, RecentCalculation } from "@/lib/storage/recentCalculations";
import { History, Trash2, ArrowRight } from "lucide-react";

export const RecentCalculationsWidget: React.FC = () => {
  const [history, setHistory] = useState<RecentCalculation[]>([]);

  useEffect(() => {
    setHistory(getRecentCalculations());
  }, []);

  const handleClear = () => {
    clearRecentCalculations();
    setHistory([]);
  };

  if (history.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Recent Calculations (Local Privacy)
          </h3>
        </div>
        <button
          onClick={handleClear}
          className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 px-2.5 py-1 rounded-lg transition"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear History
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {history.map((item) => (
          <Link
            key={item.id}
            href={item.url}
            className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-800/30 hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-800 transition group space-y-1"
          >
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <span>{item.type}</span>
              <span>{item.date}</span>
            </div>
            <span className="font-bold text-slate-900 dark:text-white text-xs block group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
              {item.title}
            </span>
            <div className="flex items-baseline justify-between pt-1">
              <span className="text-[11px] text-slate-500">{item.keyMetricLabel}:</span>
              <span className="font-black text-emerald-600 dark:text-emerald-400 font-mono text-xs">
                {item.keyMetricValue}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
