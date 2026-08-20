import React from "react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = {
  title: "Privacy Policy – Calculate",
  description: "Calculate Privacy Policy: client-side processing, no database tracking, 100% privacy.",
};

export default function PrivacyPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <Breadcrumbs items={[{ name: "Privacy Policy", url: "/privacy" }]} />

      <div className="space-y-3">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Your privacy is guaranteed by design.
        </p>
      </div>

      <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Client-Side Data Execution</h2>
        <p>
          All calculations are executed locally in your browser using JavaScript. No income figures, loan numbers, or personal inputs are transmitted to our servers.
        </p>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-2">2. Local Storage Usage</h2>
        <p>
          We use browser <code>localStorage</code> solely to save your recent calculation history locally on your device for your convenience. You can clear this history anytime.
        </p>
      </div>
    </div>
  );
}
