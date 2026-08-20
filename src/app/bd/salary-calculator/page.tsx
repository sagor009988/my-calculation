import React from "react";
import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RelatedTools } from "@/components/seo/RelatedTools";
import { FAQSection } from "@/components/seo/FAQSection";
import { buildCalculatorJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { Info, Calculator, CheckCircle2, HelpCircle } from "lucide-react";

export const metadata = {
  title: "My Calculation – Bangladesh Gross to Net Salary Calculator",
  description: "Calculate your take-home net salary in Bangladesh. Convert gross salary into monthly take-home income after basic allowances, provident fund, and NBR income tax.",
  keywords: [
    "My Calculation",
    "Bangladesh salary calculator",
    "gross to net salary Bangladesh",
    "take home salary calculator BD",
    "BD salary tax calculator",
    "provident fund salary calculator",
  ],
};

export default function BDSalaryCalculatorPage() {
  const pageFaqs = [
    {
      question: "What percentage of gross salary is basic salary in Bangladesh?",
      answer: "In Bangladesh private sector practices, basic salary typically ranges between 50% to 60% of total gross monthly salary, with the remainder allocated to housing allowance (30%), medical allowance (10%), and transport allowance (10%).",
    },
    {
      question: "How is Provident Fund (PF) deducted from my salary?",
      answer: "Provident fund is generally deducted at 10% of basic salary from the employee's monthly pay, which is matched equally (10%) by the employer in recognized provident funds.",
    },
    {
      question: "Does festival bonus count towards annual taxable income?",
      answer: "Yes, in Bangladesh all festival bonuses (such as Eid bonuses or Bangla Noboborsho bonus) are considered part of total annual gross salary income for NBR tax calculation.",
    },
  ];

  return (
    <div className="space-y-10">
      <JsonLd
        data={buildCalculatorJsonLd({
          name: "My Calculation - Bangladesh Salary Calculator",
          description: "Gross to Net Salary Calculator for Bangladesh",
          url: "https://mycalculation.app/bd/salary-calculator",
        })}
      />

      <Breadcrumbs
        items={[
          { name: "Bangladesh", url: "/bd" },
          { name: "Salary Calculator", url: "/bd/salary-calculator" },
        ]}
      />

      {/* Header Title & Short Explanation */}
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Bangladesh Salary Calculator – Gross to Net Salary
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Estimate your exact monthly take-home net salary in Bangladeshi Taka (৳). Easily calculate salary components including basic salary, house rent, medical allowance, transport, provident fund (PF), and income tax deductions.
        </p>
      </div>

      {/* Primary Calculator UI */}
      <SalaryCalculator />

      {/* SEO Explanatory Content Section */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-10 space-y-8 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            How This Bangladesh Salary Calculation Works
          </h2>
          <p>
            Your monthly take-home salary is calculated by starting with your gross salary package and making necessary adjustments for non-taxable allowances and mandatory deductions:
          </p>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-mono text-xs space-y-1 text-slate-800 dark:text-slate-200">
            <p><strong>Gross Monthly Salary</strong> = Basic Salary + House Allowance + Medical + Transport + Other Allowances</p>
            <p><strong>Total Deductions</strong> = Provident Fund (PF) + Income Tax Deduction + Loan / Other Deductions</p>
            <p><strong>Net Take-Home Salary</strong> = Gross Monthly Salary - Total Deductions</p>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Example Salary Calculation Breakdown (৳50,000 Monthly Salary)
          </h2>
          <p>
            Suppose your monthly gross salary is <strong>৳50,000</strong> under standard Bangladesh corporate allocation:
          </p>
          <ul className="list-disc list-inside space-y-1 font-mono">
            <li><strong>Basic Salary (50%):</strong> ৳25,000</li>
            <li><strong>House Rent Allowance (30%):</strong> ৳15,000</li>
            <li><strong>Medical & Transport Allowance (20%):</strong> ৳10,000</li>
            <li><strong>Provident Fund Deduction (10% of basic):</strong> ৳2,500</li>
            <li><strong>Estimated Tax (Monthly):</strong> ~৳1,250</li>
            <li><strong>Estimated Monthly Take-Home Net Salary:</strong> ৳46,250</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Who Should Use This Salary Calculator?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
              <span className="font-bold text-slate-900 dark:text-white block mb-1">Job Seekers</span>
              <p>Evaluate job offer CTC letters in Bangladesh and negotiate net take-home pay.</p>
            </div>
            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
              <span className="font-bold text-slate-900 dark:text-white block mb-1">Salaried Employees</span>
              <p>Understand monthly payslip deductions for provident fund and NBR income tax.</p>
            </div>
            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
              <span className="font-bold text-slate-900 dark:text-white block mb-1">HR & Payroll Managers</span>
              <p>Quickly estimate net salary structures for prospective team members.</p>
            </div>
          </div>
        </div>
      </div>

      <FAQSection faqs={pageFaqs} />

      <RelatedTools currentCategory="Salary" />
    </div>
  );
}
