"use client";

import React from "react";
import { Percent } from "lucide-react";

interface PercentageInputProps {
  id: string;
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showSlider?: boolean;
  required?: boolean;
  placeholder?: string;
}

export const PercentageInput: React.FC<PercentageInputProps> = ({
  id,
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 0.25,
  showSlider = true,
  required = false,
  placeholder = "e.g. 10",
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
        {value > 0 && (
          <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200/50 dark:border-emerald-800/40">
            {value}%
          </span>
        )}
      </div>

      <div className="relative rounded-xl shadow-sm">
        <input
          type="number"
          id={id}
          value={value === 0 ? "" : value}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            if (isNaN(val)) onChange(0);
            else onChange(Math.min(max, Math.max(min, val)));
          }}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 py-3 pl-4 pr-10 text-slate-900 dark:text-white font-semibold text-lg placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition duration-150"
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5">
          <Percent className="w-5 h-5 text-slate-400" />
        </div>
      </div>

      {showSlider && (
        <div className="pt-2">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-600 dark:accent-emerald-400"
          />
        </div>
      )}
    </div>
  );
};
