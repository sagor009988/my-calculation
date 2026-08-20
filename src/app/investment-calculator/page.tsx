import React from "react";
import { InvestmentCalculator } from "@/components/calculators/InvestmentCalculator";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedTools } from "@/components/seo/RelatedTools";
import { FAQSection } from "@/components/seo/FAQSection";
import { buildCalculatorJsonLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata = {
  title: "Investment Calculator – SIP & Mutual Fund Returns",
  description: "Project future returns for lump-sum investments and monthly SIP plans. Estimate long-term portfolio growth with compounding returns.",
  keywords: [
    "investment calculator",
    "SIP return calculator",
    "mutual fund calculator",
    "compound returns calculator",
  ],
};

export default function InvestmentCalculatorPage() {
  const investmentFaqs = [
    {
      question: "What is a Systematic Investment Plan (SIP)?",
      answer: "A Systematic Investment Plan (SIP) allows you to invest a fixed sum regularly (usually monthly) into stocks, mutual funds, or bonds, benefiting from dollar-cost averaging.",
    },
  ];

  return (
    <div className="space-y-10">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Investment Calculator",
          description: "SIP and Mutual Fund Investment Return Projection Calculator",
          url: "https://calculate.app/investment-calculator",
        })}
      />

      <Breadcrumbs items={[{ name: "Investment Calculator", url: "/investment-calculator" }]} />

      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Investment & SIP Return Calculator
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Project your long-term wealth portfolio growth from initial lump-sum investments and recurring monthly SIP contributions.
        </p>
      </div>

      <InvestmentCalculator />

      <FAQSection faqs={investmentFaqs} />

      <RelatedTools currentCategory="Investment" />
    </div>
  );
}
