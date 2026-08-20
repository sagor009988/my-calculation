import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ArrowRight, DollarSign, Landmark, CreditCard, PiggyBank } from "lucide-react";

export const metadata = {
  title: "Bangladesh Financial Calculators Portal - Calculate",
  description: "Calculate salary, income tax, loans, and EMI in Bangladesh with updated 2024–2025 NBR rules and bank interest rates.",
};

export default function BDPortalPage() {
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ name: "Bangladesh", url: "/bd" }]} />

      <div className="space-y-2">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          🇧🇩 Bangladesh Financial & Tax Calculators
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Fast, accurate calculators updated with Finance Act 2024 tax rules and Bangladeshi Taka (৳) formatting.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/bd/salary-calculator"
          className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 transition space-y-3"
        >
          <div className="p-3 w-fit rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold">
            <DollarSign className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition">
            Bangladesh Salary Calculator
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Convert gross to net take-home salary. Includes basic salary, housing, medical, transport allowances, provident fund, and estimated income tax.
          </p>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
            Calculate Salary <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </span>
        </Link>

        <Link
          href="/bd/tax-calculator"
          className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 transition space-y-3"
        >
          <div className="p-3 w-fit rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 font-bold">
            <Landmark className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition">
            Bangladesh Income Tax Calculator (2024–2025)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Estimate annual income tax liabilities based on NBR tax slabs (0%, 5%, 10%, 15%, 20%, 25%), exemptions, and DPS/Sanchayapatra rebate rules.
          </p>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
            Estimate Income Tax <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </span>
        </Link>

        <Link
          href="/bd/loan-calculator"
          className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 transition space-y-3"
        >
          <div className="p-3 w-fit rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold">
            <CreditCard className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition">
            Bangladesh Loan Calculator
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Calculate periodic loan payments, principal vs interest ratio, and view full amortization payment schedule table.
          </p>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
            Calculate Loan <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </span>
        </Link>

        <Link
          href="/bd/emi-calculator"
          className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500 transition space-y-3"
        >
          <div className="p-3 w-fit rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 font-bold">
            <PiggyBank className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition">
            Bangladesh Loan EMI Calculator
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Calculate monthly EMI for bank loans in Bangladesh and test prepayment scenarios to reduce loan tenure and save interest.
          </p>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
            Calculate EMI <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </span>
        </Link>
      </div>
    </div>
  );
}
