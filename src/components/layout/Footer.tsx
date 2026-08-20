import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config/site";
import { COUNTRIES } from "@/lib/config/countries";
import { Sparkles, Shield, Lock, FileText, Heart } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 text-xs pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white font-bold">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-black text-xl text-slate-900 dark:text-white">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed max-w-sm">
              Modern financial calculator platform designed for fast, accurate salary, tax, loan and savings decision-making in Bangladesh and beyond.
            </p>
            <div className="flex items-center gap-4 text-[11px] text-slate-500 font-medium">
              <span className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-emerald-500" /> Privacy-First
              </span>
              <span className="flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-emerald-500" /> No Account Needed
              </span>
            </div>
          </div>

          {/* Column 1: Calculators */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Calculators
            </h4>
            <ul className="space-y-2">
              <li><Link href="/bd/salary-calculator" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Salary Calculator</Link></li>
              <li><Link href="/bd/tax-calculator" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Income Tax Calculator</Link></li>
              <li><Link href="/bd/loan-calculator" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Loan Calculator</Link></li>
              <li><Link href="/bd/emi-calculator" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">EMI Calculator</Link></li>
              <li><Link href="/savings-calculator" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Savings Calculator</Link></li>
              <li><Link href="/investment-calculator" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Investment Calculator</Link></li>
            </ul>
          </div>

          {/* Column 2: Resources */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Resources
            </h4>
            <ul className="space-y-2">
              <li><Link href="/how-it-works" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">How It Works</Link></li>
              <li><Link href="/tools" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">All Financial Tools</Link></li>
              <li><Link href="/about" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">About Calculate</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Legal & Disclaimers
            </h4>
            <ul className="space-y-2">
              <li><Link href="/disclaimer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Disclaimer</Link></li>
              <li><Link href="/privacy" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Global Regions bar */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-300">Supported Regions:</span>
            {Object.values(COUNTRIES).map((c) => (
              <span key={c.code} className="inline-flex items-center gap-1 bg-white dark:bg-slate-900 px-2 py-1 rounded border border-slate-200 dark:border-slate-800 text-[11px]">
                <span>{c.flag}</span>
                <span className="font-semibold">{c.name}</span>
              </span>
            ))}
          </div>
          <span className="text-slate-400">© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</span>
        </div>

        {/* Required Bottom Disclaimer */}
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed text-center">
          {SITE_CONFIG.disclaimers.general}
        </div>
      </div>
    </footer>
  );
};
