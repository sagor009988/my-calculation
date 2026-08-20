import React from "react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = {
  title: "Terms of Service – Calculate",
  description: "Calculate Terms of Service.",
};

export default function TermsPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <Breadcrumbs items={[{ name: "Terms of Service", url: "/terms" }]} />

      <div className="space-y-3">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Terms of Service
        </h1>
      </div>

      <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8">
        <p>By using Calculate, you agree to use our calculators for informational and estimation purposes only.</p>
      </div>
    </div>
  );
}
