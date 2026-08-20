import React from "react";
import Link from "next/link";
import { Calculator, ArrowRight } from "lucide-react";

export interface RelatedToolItem {
  title: string;
  description: string;
  url: string;
  badge?: string;
}

interface RelatedToolsProps {
  currentCategory: "Salary" | "Tax" | "Loan" | "EMI" | "Savings" | "Investment";
}

export const RELATED_TOOLS_CONFIG: Record<string, RelatedToolItem[]> = {
  Salary: [
    { title: "Income Tax Calculator", description: "Estimate your Bangladesh income tax liabilities and investment rebate.", url: "/bd/tax-calculator" },
    { title: "Loan & EMI Calculator", description: "Planning a major purchase? Calculate monthly loan payments.", url: "/bd/loan-calculator" },
    { title: "Savings Growth Calculator", description: "See how much your salary savings can compound over time.", url: "/savings-calculator" },
    { title: "Investment Calculator", description: "Project returns on SIP investments from your take-home pay.", url: "/investment-calculator" },
  ],
  Tax: [
    { title: "Gross to Net Salary", description: "Calculate take-home salary after tax and provident fund deductions.", url: "/bd/salary-calculator" },
    { title: "Investment Rebate Guide", description: "Maximize your tax savings with allowable investments in Bangladesh.", url: "/bd/tax-calculator" },
    { title: "Loan EMI Calculator", description: "Calculate monthly installments for personal or house loans.", url: "/bd/emi-calculator" },
    { title: "Savings Calculator", description: "Forecast post-tax wealth accumulation.", url: "/savings-calculator" },
  ],
  Loan: [
    { title: "EMI Calculator", description: "Calculate exact monthly loan EMI and test prepayment scenarios.", url: "/bd/emi-calculator" },
    { title: "Salary Calculator", description: "Check if your net take-home salary covers loan installments.", url: "/bd/salary-calculator" },
    { title: "Income Tax Calculator", description: "See if house loan interest yields tax deductions.", url: "/bd/tax-calculator" },
    { title: "Savings Calculator", description: "Plan emergency savings reserves before taking a loan.", url: "/savings-calculator" },
  ],
  EMI: [
    { title: "Loan Calculator", description: "View full payment amortization schedule and principal interest breakdown.", url: "/bd/loan-calculator" },
    { title: "Salary Calculator", description: "Ensure your EMI stays within 30-40% of net monthly income.", url: "/bd/salary-calculator" },
    { title: "Savings Calculator", description: "Compare loan interest costs vs investment savings yields.", url: "/savings-calculator" },
    { title: "Income Tax Calculator", description: "Estimate annual tax savings.", url: "/bd/tax-calculator" },
  ],
  Savings: [
    { title: "Investment Calculator", description: "Calculate returns for higher-yield SIP and stock investments.", url: "/investment-calculator" },
    { title: "Salary Calculator", description: "Optimize your monthly budget to increase savings.", url: "/bd/salary-calculator" },
    { title: "Income Tax Calculator", description: "Invest in DPS / Sanchayapatra to earn tax rebates.", url: "/bd/tax-calculator" },
    { title: "Loan Calculator", description: "Evaluate debt payoffs vs saving and investing.", url: "/bd/loan-calculator" },
  ],
  Investment: [
    { title: "Savings Calculator", description: "Calculate compound interest for low-risk savings.", url: "/savings-calculator" },
    { title: "Tax Rebate Calculator", description: "Calculate tax rebates earned on eligible investments.", url: "/bd/tax-calculator" },
    { title: "Salary Calculator", description: "Determine how much monthly salary to allocate to investments.", url: "/bd/salary-calculator" },
    { title: "Loan Calculator", description: "Compare borrowing costs against expected investment returns.", url: "/bd/loan-calculator" },
  ],
};

export const RelatedTools: React.FC<RelatedToolsProps> = ({ currentCategory }) => {
  const tools = RELATED_TOOLS_CONFIG[currentCategory] || RELATED_TOOLS_CONFIG.Salary;

  return (
    <div className="space-y-4 pt-8 border-t border-slate-200 dark:border-slate-800">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
        <Calculator className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        Related Financial Tools & Calculators
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tools.map((tool, idx) => (
          <Link
            key={idx}
            href={tool.url}
            className="group p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500/50 hover:shadow-md transition space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                {tool.title}
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition" />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
              {tool.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};
