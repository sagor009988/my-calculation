import React from "react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Mail, MessageSquare } from "lucide-react";

export const metadata = {
  title: "Contact Us – Calculate",
  description: "Get in touch with the Calculate team.",
};

export default function ContactPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <Breadcrumbs items={[{ name: "Contact Us", url: "/contact" }]} />

      <div className="space-y-3">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Contact Us
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Have feedback or suggested updates for tax rules? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 space-y-4 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-emerald-600" />
          <span className="font-bold text-slate-900 dark:text-white">Email: support@calculate.app</span>
        </div>
      </div>
    </div>
  );
}
