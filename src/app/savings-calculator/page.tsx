import React from "react";
import { SavingsCalculator } from "@/components/calculators/SavingsCalculator";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedTools } from "@/components/seo/RelatedTools";
import { FAQSection } from "@/components/seo/FAQSection";
import { buildCalculatorJsonLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata = {
  title: "Savings Calculator – Compound Growth & Wealth Accumulation",
  description: "Calculate compound growth on your monthly savings. See how small recurring deposits build long-term wealth over time.",
  keywords: [
    "savings calculator",
    "compound interest savings calculator",
    "monthly savings growth",
    "deposit calculator",
  ],
};

export default function SavingsCalculatorPage() {
  const savingsFaqs = [
    {
      question: "What is compound interest in monthly savings?",
      answer: "Compound interest means you earn interest on both your initial deposit and the interest accumulated from previous periods, leading to exponential wealth growth.",
    },
    {
      question: "What savings interest rates can I expect in Bangladesh?",
      answer: "Traditional DPS and fixed savings accounts in Bangladesh generally offer interest rates between 6% to 9.5% annually depending on bank terms and tenure.",
    },
  ];

  return (
    <div className="space-y-10">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Savings Calculator",
          description: "Compound Interest and Savings Growth Calculator",
          url: "https://calculate.app/savings-calculator",
        })}
      />

      <Breadcrumbs items={[{ name: "Savings Calculator", url: "/savings-calculator" }]} />

      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Savings & Compound Growth Calculator
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Forecast how your initial deposit and monthly contributions grow over time with compound interest.
        </p>
      </div>

      <SavingsCalculator />

      <FAQSection faqs={savingsFaqs} />

      <RelatedTools currentCategory="Savings" />
    </div>
  );
}
