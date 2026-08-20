import React from "react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/config/site";

export const metadata = {
  title: "Financial & Tax Disclaimer – Calculate",
  description: "Official disclaimers regarding financial and tax calculation accuracy on Calculate.",
};

export default function DisclaimerPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <Breadcrumbs items={[{ name: "Disclaimer", url: "/disclaimer" }]} />

      <div className="space-y-3">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Financial & Tax Disclaimer
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Please read this important notice regarding calculation estimates.
        </p>
      </div>

      <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">General Disclaimer</h2>
        <p>{SITE_CONFIG.disclaimers.general}</p>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">Tax Advice Disclaimer</h2>
        <p>{SITE_CONFIG.disclaimers.tax}</p>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">Financial Estimates Disclaimer</h2>
        <p>{SITE_CONFIG.disclaimers.financial}</p>
      </div>
    </div>
  );
}
