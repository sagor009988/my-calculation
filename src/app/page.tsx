import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config/site";
import { SalaryCalculator } from "@/components/calculators/SalaryCalculator";
import { RecentCalculationsWidget } from "@/components/features/RecentCalculationsWidget";
import { FAQSection } from "@/components/seo/FAQSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Calculator,
  DollarSign,
  Landmark,
  CreditCard,
  PiggyBank,
  CheckCircle2,
  HelpCircle,
  TrendingUp,
} from "lucide-react";

export const metadata = {
  title: "My Calculation - Understand Your Money in Seconds | Financial Calculators",
  description: "Simple salary, tax, loan and financial calculators designed for everyday decisions. Fast, free, privacy-first calculations.",
};

export default function HomePage() {
  const homepageFaqs = [
    {
      question: "How is my take-home salary calculated in Bangladesh?",
      answer: "Take-home net salary is calculated by starting from your monthly gross salary, adding applicable housing, medical, and transport allowances, and subtracting provident fund contributions (typically 10% of basic) and estimated income tax based on National Board of Revenue (NBR) slabs.",
    },
    {
      question: "Are these financial and tax calculations guaranteed?",
      answer: "Calculations on My Calculation are estimates based on standard Finance Act 2024 tax slabs and reducing-balance loan formulas. Individual circumstances, company-specific perks, or municipal tax rules may vary.",
    },
    {
      question: "Is my personal financial data saved on any server?",
      answer: "No. My Calculation operates 100% client-side in your browser. None of your entered salary, loan amount, or tax information is stored or transmitted to any server.",
    },
    {
      question: "What is the tax-free income limit in Bangladesh for 2024–2025?",
      answer: "For the tax year 2024–2025, the tax-free threshold is ৳3,50,000 for general male individual taxpayers, ৳4,00,000 for women and senior citizens aged 65+, ৳4,75,000 for physically disabled and third-gender taxpayers, and ৳5,00,000 for gazetted freedom fighters.",
    },
  ];

  return (
    <div className="space-y-16 py-4">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.domain,
          description: SITE_CONFIG.subtitle,
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white p-8 md:p-14 shadow-2xl border border-slate-800">
        {/* Subtle Decorative Glows */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>SEO-First Modern Fintech Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight font-sans">
            Understand Your Money <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              in Seconds.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
            {SITE_CONFIG.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="#interactive-calculator"
              className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition flex items-center gap-2 group"
            >
              Calculate Your Salary
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>

            <Link
              href="/tools"
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition"
            >
              Explore All Calculators
            </Link>
          </div>

          {/* Quick Trust Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800 text-xs font-semibold text-slate-400">
            {SITE_CONFIG.trustBadges.slice(0, 4).map((badge, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. POPULAR CALCULATORS GRID */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Popular Calculators
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Designed specifically for everyday financial decisions in Bangladesh.
            </p>
          </div>
          <Link
            href="/tools"
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            View All Tools <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            href="/bd/salary-calculator"
            className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500/50 hover:shadow-xl transition space-y-4"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                Salary Calculator
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Convert gross to net monthly salary with BD allowances, PF & tax deductions.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Calculate Salary <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </span>
          </Link>

          <Link
            href="/bd/tax-calculator"
            className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500/50 hover:shadow-xl transition space-y-4"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                Income Tax Calculator
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Versioned 2024–2025 NBR tax slabs, exemptions & investment rebates.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Estimate Tax <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </span>
          </Link>

          <Link
            href="/bd/loan-calculator"
            className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500/50 hover:shadow-xl transition space-y-4"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                Loan Calculator
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Full amortization schedule, principal vs interest chart & payment breakdown.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Calculate Loan <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </span>
          </Link>

          <Link
            href="/bd/emi-calculator"
            className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500/50 hover:shadow-xl transition space-y-4"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
              <PiggyBank className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                EMI Calculator
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Monthly loan EMI with term reduction & prepayment scenario modeling.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Calculate EMI <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </span>
          </Link>
        </div>
      </section>

      {/* 3. INTERACTIVE HERO CALCULATOR PREVIEW */}
      <section id="interactive-calculator" className="space-y-6 pt-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Try the Salary Calculator Now
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Instant calculation with zero page reloads. Toggle between simple and detailed modes.
          </p>
        </div>

        <SalaryCalculator />
      </section>

      {/* RECENT CALCULATIONS WIDGET */}
      <RecentCalculationsWidget />

      {/* 7. WHY USE US SECTION */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 md:p-12 space-y-8 shadow-sm">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Trust & Transparency
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Why Choose Calculate?
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Built for modern consumers who demand fast, transparent, and private financial planning tools.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 space-y-3">
            <div className="p-2.5 w-fit rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Instant Client-Side Speed</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              All math calculations execute directly inside your web browser. No waiting for server responses.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 space-y-3">
            <div className="p-2.5 w-fit rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">100% Privacy Guaranteed</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              We never save or transmit your income, loan amounts, or financial numbers to any external database.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 space-y-3">
            <div className="p-2.5 w-fit rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Official Versioned Rules</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Tax slabs and exemptions strictly adhere to the Bangladesh Finance Act 2024 and Income Tax Act 2023.
            </p>
          </div>
        </div>
      </section>

      {/* 8. HOW IT WORKS SECTION */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            How It Works
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Three simple steps to understand your financial numbers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center font-bold text-sm">
              1
            </span>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Enter Your Figures</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Type your salary, loan amount, interest rate, or savings goal using smart formatted inputs.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center font-bold text-sm">
              2
            </span>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Instant Math Breakdown</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              View dominant result cards, visual charts, payment schedules, and scenario comparisons.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center font-bold text-sm">
              3
            </span>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Download & Share</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Download clean summary PDF reports or copy results to share with family or advisors.
            </p>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <FAQSection faqs={homepageFaqs} />

      {/* 10. SEO CONTENT SECTION */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 md:p-10 space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Comprehensive Bangladesh Financial & Tax Calculators
        </h2>
        <p>
          Navigating salary structures, personal income tax liabilities, bank loan EMIs, and monthly savings goals in Bangladesh can be confusing. Calculate provides a suite of fast, reliable calculators built specifically for Bangladesh employees, freelancers, business owners, and borrowers.
        </p>
        <p>
          Whether you need a <strong>Bangladesh salary calculator</strong> to determine your monthly take-home salary, an <strong>income tax calculator</strong> to calculate NBR tax slabs for 2024–2025, or a <strong>loan EMI calculator</strong> to plan home or personal financing, Calculate gives you clear insights with transparent formulas and zero hidden charges.
        </p>
      </section>

      {/* 11. FINAL CTA */}
      <section className="rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white p-8 md:p-12 text-center space-y-6 shadow-xl">
        <div className="max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-black tracking-tight">Ready to Take Control of Your Money?</h2>
          <p className="text-sm opacity-90">
            Start calculating your salary, tax, loan, or investment projections in seconds.
          </p>
        </div>
        <Link
          href="/bd/salary-calculator"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-emerald-800 font-extrabold text-sm shadow-lg hover:bg-slate-100 transition"
        >
          Calculate Your Salary Now <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
