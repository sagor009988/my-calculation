"use client";

import React from "react";
import { formatBDT } from "@/lib/formatting/currency";

interface SavingsGrowthRow {
  year: number;
  totalDeposit?: number;
  principalInvested?: number;
  interestEarned?: number;
  returnsEarned?: number;
  balance?: number;
  totalPortfolioValue?: number;
}

interface SavingsGrowthChartProps {
  data: SavingsGrowthRow[];
  title?: string;
}

export const SavingsGrowthChart: React.FC<SavingsGrowthChartProps> = ({
  data,
  title = "Wealth Growth Over Time",
}) => {
  if (!data || data.length === 0) return null;

  const maxVal = Math.max(...data.map((d) => d.balance || d.totalPortfolioValue || 0));

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
        {title}
      </h3>

      <div className="h-48 flex items-end gap-2 pt-6 pb-2 px-2 border-b border-slate-200 dark:border-slate-800">
        {data.map((item) => {
          const totalVal = item.balance || item.totalPortfolioValue || 0;
          const heightPercent = maxVal > 0 ? (totalVal / maxVal) * 100 : 0;
          const depositAmt = item.totalDeposit ?? item.principalInvested ?? 0;
          const depositHeight = totalVal > 0 ? (depositAmt / totalVal) * 100 : 0;

          return (
            <div key={item.year} className="flex-1 flex flex-col items-center h-full justify-end group relative">
              {/* Tooltip */}
              <div className="absolute bottom-full mb-2 hidden group-hover:block z-20 w-36 p-2 rounded-lg bg-slate-900 text-white text-[10px] shadow-xl text-center pointer-events-none">
                <p className="font-bold">Year {item.year}</p>
                <p>Deposit: {formatBDT(depositAmt, true)}</p>
                <p className="text-emerald-400">Total: {formatBDT(totalVal, true)}</p>
              </div>

              {/* Bar */}
              <div
                className="w-full max-w-[28px] rounded-t-md bg-emerald-500/20 dark:bg-emerald-500/30 overflow-hidden flex flex-col justify-end relative transition-all duration-300 hover:opacity-90"
                style={{ height: `${heightPercent}%` }}
              >
                {/* Interest / Growth Portion */}
                <div className="w-full bg-emerald-500" style={{ height: `${100 - depositHeight}%` }} />
                {/* Principal Portion */}
                <div className="w-full bg-slate-400 dark:bg-slate-600" style={{ height: `${depositHeight}%` }} />
              </div>
              <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-2">
                Y{item.year}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-6 text-xs pt-2">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded bg-slate-400 dark:bg-slate-600" />
          <span className="text-slate-600 dark:text-slate-400 font-medium">Total Deposited</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded bg-emerald-500" />
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">Interest / Growth</span>
        </div>
      </div>
    </div>
  );
};
