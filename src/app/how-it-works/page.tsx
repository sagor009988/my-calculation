import React from "react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = {
  title: "How It Works – Finora Formulas & Calculation Methods",
  description: "Learn how Finora calculates salary components, NBR income tax slabs, loan amortization, and compound savings.",
};

export default function HowItWorksPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <Breadcrumbs items={[{ name: "How It Works", url: "/how-it-works" }]} />

      <div className="space-y-3">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          How Finora Calculations Work
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Full mathematical transparency for every financial formula used across our calculators.
        </p>
      </div>

      <div className="space-y-6 text-xs text-slate-600 dark:text-slate-300 leading-relaxed rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Gross-to-Net Salary Calculation</h2>
          <p>
            The salary engine evaluates basic salary, allowances (housing, medical, transport), and deducts provident fund (10% of basic) and estimated income tax.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">2. Bangladesh Income Tax (NBR Finance Act 2024)</h2>
          <p>
            Taxable income is passed through progressive tax slabs (0%, 5%, 10%, 15%, 20%, 25%). Applicable investment rebates (15% of eligible investments) are subtracted, subject to minimum tax rules.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">3. Loan EMI Amortization (Reducing Balance)</h2>
          <p>
            Bank loan EMIs are computed using standard reducing-balance interest formulas: <code>EMI = [P x R x (1+R)^N] / [(1+R)^N - 1]</code>.
          </p>
        </section>
      </div>
    </div>
  );
}
