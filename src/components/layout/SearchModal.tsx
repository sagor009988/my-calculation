"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, X, Calculator, ArrowRight } from "lucide-react";

export interface ToolSearchResult {
  title: string;
  category: "Salary" | "Tax" | "Loan" | "EMI" | "Savings" | "Investment";
  url: string;
  description: string;
}

export const SEARCH_INDEX: ToolSearchResult[] = [
  {
    title: "Bangladesh Salary Calculator",
    category: "Salary",
    url: "/bd/salary-calculator",
    description: "Calculate gross to net salary, allowances, tax & provident fund deductions.",
  },
  {
    title: "Bangladesh Income Tax Calculator",
    category: "Tax",
    url: "/bd/tax-calculator",
    description: "Estimate annual income tax, tax slabs & investment rebate for BD.",
  },
  {
    title: "Bangladesh Loan Calculator",
    category: "Loan",
    url: "/bd/loan-calculator",
    description: "Calculate loan payment, interest rate, term & full amortization schedule.",
  },
  {
    title: "Bangladesh EMI Calculator",
    category: "EMI",
    url: "/bd/emi-calculator",
    description: "Monthly loan EMI calculator with term reduction & extra payment modeling.",
  },
  {
    title: "Savings Calculator",
    category: "Savings",
    url: "/savings-calculator",
    description: "Calculate compound interest and growth on monthly savings.",
  },
  {
    title: "Investment Calculator",
    category: "Investment",
    url: "/investment-calculator",
    description: "Estimate long-term returns for SIP and lump sum investments.",
  },
  {
    title: "Gross to Net Salary",
    category: "Salary",
    url: "/bd/salary-calculator",
    description: "Convert gross salary into monthly take-home net salary.",
  },
  {
    title: "Effective Tax Rate Calculator",
    category: "Tax",
    url: "/bd/tax-calculator",
    description: "Find your average tax percentage based on Bangladesh tax slabs.",
  },
  {
    title: "Amortization Calculator",
    category: "Loan",
    url: "/bd/loan-calculator",
    description: "View month-by-month principal and interest breakdown schedule.",
  },
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const results = query.trim()
    ? SEARCH_INDEX.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase())
      )
    : SEARCH_INDEX.slice(0, 6);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b border-slate-200 dark:border-slate-800 px-4 py-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search salary, tax, loan, EMI, savings..."
            autoFocus
            className="w-full bg-transparent px-3 py-1 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none text-base font-medium"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-1">
          {results.length > 0 ? (
            results.map((item, idx) => (
              <Link
                key={idx}
                href={item.url}
                onClick={onClose}
                className="group flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                    <Calculator className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900 dark:text-white text-sm">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition" />
              </Link>
            ))
          ) : (
            <div className="p-8 text-center text-slate-500 text-sm">
              No calculators found matching &quot;{query}&quot;.
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 dark:bg-slate-800/40 px-4 py-2.5 text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-200 dark:border-slate-800">
          <span>Press ESC to exit</span>
          <span>Instant client-side calculation</span>
        </div>
      </div>
    </div>
  );
};
