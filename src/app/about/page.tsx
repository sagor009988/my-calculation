import React from "react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/config/site";
import { ShieldCheck, Sparkles, Lock, Globe } from "lucide-react";

export const metadata = {
  title: "About Calculate – Modern Financial Platform",
  description: "Learn about Calculate, our mission to simplify salary, tax, loan, and financial decisions in Bangladesh with privacy-first tools.",
};

export default function AboutPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <Breadcrumbs items={[{ name: "About Us", url: "/about" }]} />

      <div className="space-y-3">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          About {SITE_CONFIG.name}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {SITE_CONFIG.name} is a modern, fast, and privacy-first financial calculation platform built to empower individuals and professionals in Bangladesh and beyond.
        </p>
      </div>

      <div className="space-y-6 text-xs text-slate-600 dark:text-slate-300 leading-relaxed rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Our Core Mission</h2>
        <p>
          Financial calculators shouldn&apos;t look like outdated spread-sheets from two decades ago. We believe everyday financial tools should feel like modern fintech products — fast, responsive, beautifully designed, and completely transparent about assumptions.
        </p>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white pt-4">Key Operating Principles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 text-sm">
              <Lock className="w-4 h-4 text-emerald-500" /> Client-Side Privacy
            </span>
            <p>Your salary, tax, and loan numbers stay strictly in your browser. We store nothing on backend servers.</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 text-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> NBR Rules Transparency
            </span>
            <p>Our tax engine uses explicit, versioned Bangladesh Finance Act rules so you know exactly how slabs apply.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
