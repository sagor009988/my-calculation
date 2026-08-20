"use client";

import React, { useState } from "react";
import { formatBDT } from "@/lib/formatting/currency";
import { AmortizationScheduleRow } from "@/lib/calculators/loan/loanCalculator";
import { ChevronDown, ChevronUp, Calendar } from "lucide-react";

interface AmortizationTableProps {
  schedule: AmortizationScheduleRow[];
  frequencyLabel?: string;
}

export const AmortizationTable: React.FC<AmortizationTableProps> = ({
  schedule,
  frequencyLabel = "Month",
}) => {
  const [showAll, setShowAll] = useState(false);
  const displayedSchedule = showAll ? schedule : schedule.slice(0, 12);

  if (!schedule || schedule.length === 0) return null;

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Payment Amortization Schedule
          </h3>
        </div>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
          Total {schedule.length} {frequencyLabel}s
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider">
            <tr>
              <th className="py-3 px-4">{frequencyLabel} #</th>
              <th className="py-3 px-4">Payment</th>
              <th className="py-3 px-4">Principal</th>
              <th className="py-3 px-4">Interest</th>
              <th className="py-3 px-4">Total Interest</th>
              <th className="py-3 px-4 text-right">Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono text-slate-800 dark:text-slate-200">
            {displayedSchedule.map((row) => (
              <tr key={row.period} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition">
                <td className="py-3 px-4 font-bold font-sans text-slate-900 dark:text-white">
                  {row.period}
                </td>
                <td className="py-3 px-4">{formatBDT(row.payment, true)}</td>
                <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">
                  {formatBDT(row.principalPaid, true)}
                </td>
                <td className="py-3 px-4 text-rose-500">{formatBDT(row.interestPaid, true)}</td>
                <td className="py-3 px-4 text-slate-500">{formatBDT(row.totalInterestPaidToDate, true)}</td>
                <td className="py-3 px-4 text-right font-bold">{formatBDT(row.remainingBalance, true)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {schedule.length > 12 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5"
        >
          {showAll ? (
            <>
              Show First 12 Payments <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              View Full {schedule.length} Payment Schedule <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>
      )}
    </div>
  );
};
