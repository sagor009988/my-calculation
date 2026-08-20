import React from "react";
import { EMICalculator } from "@/components/calculators/EMICalculator";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedTools } from "@/components/seo/RelatedTools";
import { FAQSection } from "@/components/seo/FAQSection";
import { buildCalculatorJsonLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata = {
  title: "Bangladesh EMI Calculator – Prepayment & Term Reduction",
  description: "Calculate monthly loan EMI in Bangladesh. Model prepayment scenarios to reduce your loan term and save lakhs in interest.",
  keywords: [
    "Bangladesh EMI calculator",
    "monthly loan EMI calculator BD",
    "prepayment EMI calculator",
    "home loan EMI Bangladesh",
  ],
};

export default function BDEMICalculatorPage() {
  const emiFaqs = [
    {
      question: "What is EMI and how is it calculated in Bangladesh?",
      answer: "EMI (Equated Monthly Installment) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month. Formula: EMI = [P x R x (1+R)^N]/[(1+R)^N-1].",
    },
    {
      question: "How does making extra monthly prepayments reduce my loan tenure?",
      answer: "Every extra taka paid above your minimum EMI goes directly toward reducing your principal balance, which drastically cuts future compound interest accumulation.",
    },
  ];

  return (
    <div className="space-y-10">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Bangladesh EMI Calculator",
          description: "Monthly EMI and Prepayment Scenario Calculator",
          url: "https://calculate.app/bd/emi-calculator",
        })}
      />

      <Breadcrumbs
        items={[
          { name: "Bangladesh", url: "/bd" },
          { name: "EMI Calculator", url: "/bd/emi-calculator" },
        ]}
      />

      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Bangladesh EMI Calculator
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Calculate your exact monthly bank loan EMI and test prepayment strategies to finish your loan years earlier.
        </p>
      </div>

      <EMICalculator />

      <FAQSection faqs={emiFaqs} />

      <RelatedTools currentCategory="EMI" />
    </div>
  );
}
