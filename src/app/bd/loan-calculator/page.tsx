import React from "react";
import { LoanCalculator } from "@/components/calculators/LoanCalculator";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedTools } from "@/components/seo/RelatedTools";
import { FAQSection } from "@/components/seo/FAQSection";
import { buildCalculatorJsonLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata = {
  title: "Bangladesh Loan Calculator – Principal, Interest & Amortization",
  description: "Calculate loan payments, annual interest costs, and full amortization schedule for personal, home, or auto loans in Bangladesh.",
  keywords: [
    "Bangladesh loan calculator",
    "loan amortization calculator BD",
    "home loan calculator Bangladesh",
    "interest calculator BD",
  ],
};

export default function BDLoanCalculatorPage() {
  const loanFaqs = [
    {
      question: "How is reducing balance interest calculated on bank loans in Bangladesh?",
      answer: "Under the reducing balance method, interest is charged only on the remaining principal balance at the end of each month, rather than the initial total loan amount.",
    },
    {
      question: "What is the typical interest rate for home and personal loans in Bangladesh?",
      answer: "As of 2024, commercial bank loan interest rates in Bangladesh generally range from 8.5% to 12% depending on central bank SMART reference rate guidelines and loan category.",
    },
  ];

  return (
    <div className="space-y-10">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "Bangladesh Loan Calculator",
          description: "Loan Amortization and Interest Calculator for Bangladesh",
          url: "https://calculate.app/bd/loan-calculator",
        })}
      />

      <Breadcrumbs
        items={[
          { name: "Bangladesh", url: "/bd" },
          { name: "Loan Calculator", url: "/bd/loan-calculator" },
        ]}
      />

      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Bangladesh Loan Calculator
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Calculate monthly loan installments, total interest charges, and view full payment schedule tables for home, auto, or personal loans in Bangladesh.
        </p>
      </div>

      <LoanCalculator />

      <FAQSection faqs={loanFaqs} />

      <RelatedTools currentCategory="Loan" />
    </div>
  );
}
