"use client";

import React from "react";
import { Clock } from "lucide-react";

interface DurationInputProps {
  id: string;
  label: string;
  years: number;
  months?: number;
  onYearsChange: (val: number) => void;
  onMonthsChange?: (val: number) => void;
  maxYears?: number;
}

export const DurationInput: React.FC<DurationInputProps> = ({
  id,
  label,
  years,
  months = 0,
  onYearsChange,
  onMonthsChange,
  maxYears = 40,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          {label}
        </label>
        {(years > 0 || months > 0) && (
          <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200/50 dark:border-emerald-800/40">
            {years > 0 ? `${years} Yr${years !== 1 ? "s" : ""}` : ""} {months > 0 ? `${months} Mo` : ""}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="relative">
          <input
            type="number"
            id={`${id}-years`}
            value={years === 0 ? "" : years}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (isNaN(val)) onYearsChange(0);
              else onYearsChange(Math.min(maxYears, Math.max(0, val)));
            }}
            min={0}
            max={maxYears}
            placeholder="Years"
            className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 py-3 pl-4 pr-10 text-slate-900 dark:text-white font-semibold text-lg focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition"
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
            Yrs
          </span>
        </div>

        {onMonthsChange ? (
          <div className="relative">
            <input
              type="number"
              id={`${id}-months`}
              value={months === 0 ? "" : months}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                if (isNaN(val)) onMonthsChange(0);
                else onMonthsChange(Math.min(11, Math.max(0, val)));
              }}
              min={0}
              max={11}
              placeholder="Months"
              className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 py-3 pl-4 pr-10 text-slate-900 dark:text-white font-semibold text-lg focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
              Mos
            </span>
          </div>
        ) : (
          <div className="flex gap-1.5 items-center">
            {[1, 3, 5, 10, 20].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onYearsChange(preset)}
                className={`flex-1 py-3 text-xs font-semibold rounded-xl border transition ${
                  years === preset
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {preset}y
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="pt-2">
        <input
          type="range"
          min={1}
          max={maxYears}
          value={years}
          onChange={(e) => onYearsChange(Number(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-600 dark:accent-emerald-400"
        />
      </div>
    </div>
  );
};
