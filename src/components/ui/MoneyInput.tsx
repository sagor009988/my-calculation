"use client";

import React, { useState, useEffect } from "react";
import { formatBDT, parseMoneyInput } from "@/lib/formatting/currency";
import { Info } from "lucide-react";

interface MoneyInputProps {
  id: string;
  label: string;
  value: number;
  onChange: (val: number) => void;
  currencySymbol?: string;
  min?: number;
  max?: number;
  step?: number;
  showSlider?: boolean;
  presets?: number[];
  tooltip?: string;
  placeholder?: string;
  required?: boolean;
}

export const MoneyInput: React.FC<MoneyInputProps> = ({
  id,
  label,
  value,
  onChange,
  currencySymbol = "৳",
  min = 0,
  max = 50000000,
  step = 5000,
  showSlider = false,
  presets,
  tooltip,
  placeholder = "e.g. 50,000",
  required = false,
}) => {
  const [displayValue, setDisplayValue] = useState<string>("");

  useEffect(() => {
    setDisplayValue(value > 0 ? formatBDT(value, false) : "");
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setDisplayValue(raw);
    const parsed = parseMoneyInput(raw);
    onChange(parsed);
  };

  const handleBlur = () => {
    const parsed = parseMoneyInput(displayValue);
    onChange(parsed);
    setDisplayValue(parsed > 0 ? formatBDT(parsed, false) : "");
  };

  const addPreset = (amount: number) => {
    const newVal = Math.min(max, value + amount);
    onChange(newVal);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
          {label} {required && <span className="text-rose-500">*</span>}
          {tooltip && (
            <span className="group relative cursor-pointer text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <Info className="w-4 h-4" />
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-48 p-2 text-xs bg-slate-900 text-slate-100 rounded-lg shadow-xl z-20 pointer-events-none">
                {tooltip}
              </span>
            </span>
          )}
        </label>
        {value > 0 && (
          <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200/50 dark:border-emerald-800/40">
            {formatBDT(value, true)}
          </span>
        )}
      </div>

      <div className="relative rounded-xl shadow-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
          <span className="text-slate-500 dark:text-slate-400 font-bold text-lg">{currencySymbol}</span>
        </div>
        <input
          type="text"
          id={id}
          value={displayValue}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          className="block w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 py-3 pl-9 pr-4 text-slate-900 dark:text-white font-semibold text-lg placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition duration-150"
        />
      </div>

      {presets && presets.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => addPreset(preset)}
              className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-950 dark:hover:text-emerald-300 border border-slate-200 dark:border-slate-700 transition"
            >
              +{formatBDT(preset, true)}
            </button>
          ))}
        </div>
      )}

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
