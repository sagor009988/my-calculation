"use client";

import React, { useState, useEffect } from "react";
import { calculateSavings, SavingsInput, SavingsResult } from "@/lib/calculators/savings/savingsCalculator";
import { MoneyInput } from "@/components/ui/MoneyInput";
import { PercentageInput } from "@/components/ui/PercentageInput";
import { DurationInput } from "@/components/ui/DurationInput";
import { ResultCard } from "@/components/ui/ResultCard";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { SavingsGrowthChart } from "@/components/charts/SavingsGrowthChart";
import { formatBDT } from "@/lib/formatting/currency";
import { saveRecentCalculation } from "@/lib/storage/recentCalculations";
import { QRCodeGeneratorModal } from "@/components/modals/QRCodeGeneratorModal";
import { downloadAsPDF, downloadAsPNG } from "@/lib/export/pdfExport";
import { PiggyBank, BookOpen } from "lucide-react";

export const SavingsCalculator: React.FC = () => {
  const [initialAmount, setInitialAmount] = useState<number>(0);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(0);
  const [returnRate, setReturnRate] = useState<number>(0);
  const [durationYears, setDurationYears] = useState<number>(0);

  const [result, setResult] = useState<SavingsResult | null>(null);
  const [isQROpen, setIsQROpen] = useState(false);

  // Sync URL search params on mount if redirected from QR scanner
  useEffect(() => {
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const urlInitial = searchParams.get("initialAmount") || searchParams.get("initial");
      const urlMonthly = searchParams.get("monthlyContribution") || searchParams.get("monthly");
      if (urlInitial) setInitialAmount(Number(urlInitial));
      if (urlMonthly) setMonthlyContribution(Number(urlMonthly));
    }
  }, []);

  useEffect(() => {
    const input: SavingsInput = {
      initialAmount,
      monthlyContribution,
      annualReturnRate: returnRate,
      durationYears,
    };
    const res = calculateSavings(input);
    setResult(res);

    if (initialAmount > 0 || monthlyContribution > 0) {
      saveRecentCalculation({
        type: "Savings",
        title: "Compound Savings Calculation",
        keyMetricLabel: "Final Savings Value",
        keyMetricValue: formatBDT(res.estimatedFinalValue, true),
        url: "/savings-calculator",
      });
    }
  }, [initialAmount, monthlyContribution, returnRate, durationYears]);

  if (!result) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Column */}
        <div className="lg:col-span-6 space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm">
          <MoneyInput
            id="initial-savings"
            label="Initial Deposit Amount"
            value={initialAmount}
            onChange={setInitialAmount}
            presets={[10000, 50000, 100000]}
            showSlider
            max={1000000}
            step={10000}
          />

          <MoneyInput
            id="monthly-contribution"
            label="Monthly Contribution"
            value={monthlyContribution}
            onChange={setMonthlyContribution}
            presets={[2000, 5000, 10000, 25000]}
            showSlider
            max={100000}
            step={1000}
            required
          />

          <PercentageInput
            id="savings-return-rate"
            label="Estimated Annual Interest / Return (%)"
            value={returnRate}
            onChange={setReturnRate}
            min={0}
            max={20}
            step={0.25}
            placeholder="e.g. 7.5"
            showSlider
          />

          <DurationInput
            id="savings-duration"
            label="Savings Duration"
            years={durationYears}
            onYearsChange={setDurationYears}
            maxYears={30}
          />
        </div>

        {/* Output Column */}
        <div className="lg:col-span-6 space-y-6">
          <ResultCard
            title="Estimated Total Savings Value"
            primaryValue={formatBDT(result.estimatedFinalValue, true)}
            periodLabel={`${durationYears} years`}
            secondaryStats={[
              { label: "Total Deposited", value: formatBDT(result.totalDeposit, true) },
              { label: "Interest Earned", value: formatBDT(result.estimatedGrowth, true), highlight: true },
              { label: "Initial Deposit", value: formatBDT(result.initialAmount, true) },
              { label: "Monthly Deposit", value: formatBDT(result.monthlyContribution, true) },
            ]}
            badge="SAVINGS PROJECTION"
            onOpenQR={() => setIsQROpen(true)}
            onDownloadPDF={() =>
              downloadAsPDF({
                title: "My Calculation - Savings Projection",
                filename: "My-Calculation-Savings.pdf",
                elementId: "result-card-container",
                details: {
                  "Initial Deposit": formatBDT(result.initialAmount, true),
                  "Monthly Contribution": formatBDT(result.monthlyContribution, true),
                  "Annual Interest Rate": `${result.annualReturnRate}%`,
                  "Total Deposited": formatBDT(result.totalDeposit, true),
                  "Estimated Growth / Interest": formatBDT(result.estimatedGrowth, true),
                  "Final Estimated Value": formatBDT(result.estimatedFinalValue, true),
                },
              })
            }
            onDownloadPNG={() => downloadAsPNG("result-card-container", "savings-calculation.png")}
            onPrint={() => window.print()}
          />

          <SavingsGrowthChart data={result.yearlyBreakdown} title="Savings Accumulation Timeline" />
        </div>
      </div>

      {/* Educational Section: "How Much Should I Save?" */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 space-y-4">
        <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg">
          <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          Educational Guide: How Much Should You Save Each Month?
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
            <span className="font-bold text-emerald-600 dark:text-emerald-400 block text-sm">
              The 50/30/20 Rule
            </span>
            <p>Allocate 50% of net income to Needs, 30% to Wants, and <strong>20% directly to Savings & Investment</strong>.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
            <span className="font-bold text-emerald-600 dark:text-emerald-400 block text-sm">
              Emergency Fund First
            </span>
            <p>Build 3 to 6 months of living expenses in an accessible high-yield savings account or DPS before long-term investments.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
            <span className="font-bold text-emerald-600 dark:text-emerald-400 block text-sm">
              Power of Compounding
            </span>
            <p>Starting 5 years earlier can double your wealth thanks to monthly compound interest accumulation.</p>
          </div>
        </div>
      </div>

      <DisclaimerBox type="financial" assumptions={result.assumptions} />

      <QRCodeGeneratorModal
        isOpen={isQROpen}
        onClose={() => setIsQROpen(false)}
        title="Share Savings Calculation"
        type="Savings"
        params={{ initialAmount, monthlyContribution, returnRate, durationYears }}
      />
    </div>
  );
};
