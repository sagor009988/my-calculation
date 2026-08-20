"use client";

import React from "react";
import { formatBDT } from "@/lib/formatting/currency";

interface RadialEMIChartProps {
  principal: number;
  totalInterest: number;
  totalPayment: number;
  principalPercentage: number;
  interestPercentage: number;
}

export const RadialEMIChart: React.FC<RadialEMIChartProps> = ({
  principal,
  totalInterest,
  totalPayment,
  principalPercentage,
  interestPercentage,
}) => {
  const radius = 60;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;
  
  const principalOffset = circumference - (principalPercentage / 100) * circumference;
  const interestOffset = circumference - (interestPercentage / 100) * circumference;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm flex flex-col items-center justify-center space-y-6">
      <div className="relative flex items-center justify-center">
        <svg className="w-48 h-48 -rotate-90 transform" viewBox="0 0 160 160">
          {/* Background circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            className="stroke-slate-100 dark:stroke-slate-800 fill-none"
            strokeWidth={strokeWidth}
          />
          {/* Principal Circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            className="stroke-emerald-500 fill-none transition-all duration-700 ease-out"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={principalOffset}
            strokeLinecap="round"
          />
          {/* Interest Circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            className="stroke-rose-500 fill-none transition-all duration-700 ease-out"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={interestOffset}
            strokeLinecap="round"
            style={{ transformOrigin: "center", transform: `rotate(${principalPercentage * 3.6}deg)` }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2 pointer-events-none">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Loan</span>
          <span className="text-xl font-black text-slate-900 dark:text-white font-mono">{formatBDT(totalPayment, true)}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shrink-0" />
          <div className="space-y-0.5">
            <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Principal</span>
            <span className="text-sm font-bold text-slate-900 dark:text-white font-mono block">
              {formatBDT(principal, true)}
            </span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold block">
              {principalPercentage.toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="w-3.5 h-3.5 rounded-full bg-rose-500 shrink-0" />
          <div className="space-y-0.5">
            <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Total Interest</span>
            <span className="text-sm font-bold text-rose-600 dark:text-rose-400 font-mono block">
              {formatBDT(totalInterest, true)}
            </span>
            <span className="text-[10px] text-rose-500 font-semibold block">
              {interestPercentage.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
