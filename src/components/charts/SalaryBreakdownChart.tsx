"use client";

import React from "react";
import { formatBDT } from "@/lib/formatting/currency";
import { SalaryBreakdownItem } from "@/lib/calculators/salary/salaryCalculator";

interface SalaryBreakdownChartProps {
  items: SalaryBreakdownItem[];
}

export const SalaryBreakdownChart: React.FC<SalaryBreakdownChartProps> = ({ items }) => {
  const earnings = items.filter((i) => i.type === "earning");
  const deductions = items.filter((i) => i.type === "deduction");
  const netSalary = items.find((i) => i.type === "net");

  const colors: Record<string, string> = {
    "Basic Salary": "bg-emerald-500",
    "Housing & Allowances": "bg-teal-400",
    "Provident Fund (PF)": "bg-amber-400",
    "Estimated Income Tax": "bg-rose-400",
    "Other Deductions": "bg-slate-400",
    "Take-Home Net Salary": "bg-emerald-600",
  };

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
        Salary Breakdown Visualizer
      </h3>

      {/* Stacked Percentage Bar */}
      <div className="h-4 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
        {items
          .filter((i) => i.type !== "net" && i.monthlyAmount > 0)
          .map((item, idx) => (
            <div
              key={idx}
              className={`h-full ${colors[item.label] || "bg-indigo-500"} transition-all duration-300`}
              style={{ width: `${Math.min(100, Math.max(0, item.percentageOfGross))}%` }}
              title={`${item.label}: ${item.percentageOfGross.toFixed(1)}%`}
            />
          ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
        {/* Earnings */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
            Earnings
          </span>
          {earnings.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-slate-100 dark:border-slate-800/60">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${colors[item.label] || "bg-emerald-500"}`} />
                <span className="text-slate-700 dark:text-slate-300 font-medium">{item.label}</span>
              </div>
              <span className="font-semibold font-mono text-slate-900 dark:text-white">
                {formatBDT(item.monthlyAmount, true)}
              </span>
            </div>
          ))}
        </div>

        {/* Deductions */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-rose-500 uppercase tracking-wider block">
            Deductions
          </span>
          {deductions.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-slate-100 dark:border-slate-800/60">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${colors[item.label] || "bg-rose-500"}`} />
                <span className="text-slate-700 dark:text-slate-300 font-medium">{item.label}</span>
              </div>
              <span className="font-semibold font-mono text-rose-600 dark:text-rose-400">
                -{formatBDT(item.monthlyAmount, true)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {netSalary && (
        <div className="mt-3 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200 uppercase tracking-wider">
            Monthly Net Take-Home
          </span>
          <span className="text-lg font-black text-emerald-600 dark:text-emerald-400 font-mono">
            {formatBDT(netSalary.monthlyAmount, true)}
          </span>
        </div>
      )}
    </div>
  );
};
