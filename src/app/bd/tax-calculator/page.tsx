import React from "react";
import { TaxCalculator } from "@/components/calculators/TaxCalculator";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedTools } from "@/components/seo/RelatedTools";
import { FAQSection } from "@/components/seo/FAQSection";
import { buildCalculatorJsonLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata = {
  title: "Bangladesh Income Tax Calculator – Estimate Your Tax (2024–2025)",
  description: "Calculate your Bangladesh personal income tax for tax year 2024–2025 based on NBR tax slabs, exemptions, and investment rebate rules.",
  keywords: [
    "Bangladesh income tax calculator",
    "BD income tax 2024 2025",
    "NBR tax slab calculator",
    "investment rebate calculator BD",
    "tax exemption calculator Bangladesh",
  ],
};

export default function BDTaxCalculatorPage() {
  const taxFaqs = [
    {
      question: "What are the income tax slabs in Bangladesh for tax year 2024–2025?",
      answer: "Income tax slabs for individual taxpayers in Bangladesh: First ৳3,50,000 is 0%; Next ৳1,00,000 at 5%; Next ৳3,00,000 at 10%; Next ৳4,00,000 at 15%; Next ৳5,00,000 at 20%; Remaining income above ৳16,50,000 at 25%.",
    },
    {
      question: "How is investment tax rebate calculated in Bangladesh?",
      answer: "Under current NBR rules, tax rebate is calculated as 15% of eligible investments (or 3% of total taxable income, or ৳10,00,000, whichever is lower). Eligible investments include Deposit Pension Schemes (DPS up to ৳1,20,000/yr), Government Sanchayapatra, Life Insurance, and Stock Market shares.",
    },
    {
      question: "What is the minimum tax in Bangladesh if my calculated tax falls below minimum threshold?",
      answer: "If your taxable income exceeds the tax-free limit, the minimum tax payable is: ৳5,000 for Dhaka and Chittagong City Corporations; ৳4,00,000 for other City Corporations; and ৳3,00,000 for all other areas in Bangladesh.",
    },
  ];

  return (
    <div className="space-y-10">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Bangladesh Income Tax Calculator",
          description: "Estimate annual income tax liabilities for Bangladesh (2024–2025)",
          url: "https://calculate.app/bd/tax-calculator",
        })}
      />

      <Breadcrumbs
        items={[
          { name: "Bangladesh", url: "/bd" },
          { name: "Tax Calculator", url: "/bd/tax-calculator" },
        ]}
      />

      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Bangladesh Income Tax Calculator (2024–2025)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Estimate your annual personal income tax liability, effective tax percentage, and eligible investment tax rebates in Bangladesh based on National Board of Revenue (NBR) rules.
        </p>
      </div>

      <TaxCalculator />

      {/* Tax Slab Rules Summary */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-10 space-y-6 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Official Bangladesh Income Tax Slabs (2024–2025)
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold">
              <tr>
                <th className="p-3">Income Slab (Taka)</th>
                <th className="p-3">Tax Rate</th>
                <th className="p-3">Max Tax in Slab</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
              <tr>
                <td className="p-3">First ৳3,50,000 (General Threshold)</td>
                <td className="p-3 text-emerald-600 font-bold">0%</td>
                <td className="p-3">৳0</td>
              </tr>
              <tr>
                <td className="p-3">Next ৳1,00,000</td>
                <td className="p-3 font-bold">5%</td>
                <td className="p-3">৳5,000</td>
              </tr>
              <tr>
                <td className="p-3">Next ৳3,00,000</td>
                <td className="p-3 font-bold">10%</td>
                <td className="p-3">৳30,000</td>
              </tr>
              <tr>
                <td className="p-3">Next ৳4,00,000</td>
                <td className="p-3 font-bold">15%</td>
                <td className="p-3">৳60,000</td>
              </tr>
              <tr>
                <td className="p-3">Next ৳5,00,000</td>
                <td className="p-3 font-bold">20%</td>
                <td className="p-3">৳1,00,000</td>
              </tr>
              <tr>
                <td className="p-3">Remaining Balance Above ৳16,50,000</td>
                <td className="p-3 font-bold text-rose-500">25%</td>
                <td className="p-3">25% of excess</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <FAQSection faqs={taxFaqs} />

      <RelatedTools currentCategory="Tax" />
    </div>
  );
}
