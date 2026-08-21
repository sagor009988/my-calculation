"use client";

import React, { useState, useEffect } from "react";
import { calculateInvestment, InvestmentInput, InvestmentResult } from "@/lib/calculators/investment/investmentCalculator";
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

export const InvestmentCalculator: React.FC = () => {
  const [initialInvestment, setInitialInvestment] = useState<number>(0);
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(0);
  const [expectedReturn, setExpectedReturn] = useState<number>(0);
  const [durationYears, setDurationYears] = useState<number>(0);

  const [result, setResult] = useState<InvestmentResult | null>(null);
  const [isQROpen, setIsQROpen] = useState(false);

  // Sync URL search params on mount if redirected from QR scanner
  useEffect(() => {
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const urlInitial = searchParams.get("initialInvestment") || searchParams.get("initial");
      const urlMonthly = searchParams.get("monthlyInvestment") || searchParams.get("monthly");
      if (urlInitial) setInitialInvestment(Number(urlInitial));
      if (urlMonthly) setMonthlyInvestment(Number(urlMonthly));
    }
  }, []);

  useEffect(() => {
    const input: InvestmentInput = {
      initialInvestment,
      monthlyInvestment,
      expectedAnnualReturn: expectedReturn,
      investmentDurationYears: durationYears,
    };
    const res = calculateInvestment(input);
    setResult(res);

    if (initialInvestment > 0 || monthlyInvestment > 0) {
      saveRecentCalculation({
        type: "Investment",
        title: "SIP Investment Projection",
        keyMetricLabel: "Estimated Wealth",
        keyMetricValue: formatBDT(res.estimatedFinalAmount, true),
        url: "/investment-calculator",
      });
    }
  }, [initialInvestment, monthlyInvestment, expectedReturn, durationYears]);

  if (!result) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Column */}
        <div className="lg:col-span-6 space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm">
          <MoneyInput
            id="initial-investment"
            label="Initial Lump-Sum Investment"
            value={initialInvestment}
            onChange={setInitialInvestment}
            presets={[50000, 100000, 500000]}
            showSlider
            max={5000000}
            step={25000}
          />

          <MoneyInput
            id="monthly-sip"
            label="Monthly SIP Investment"
            value={monthlyInvestment}
            onChange={setMonthlyInvestment}
            presets={[5000, 10000, 25000, 50000]}
            showSlider
            max={200000}
            step={2500}
            required
          />

          <PercentageInput
            id="expected-return"
            label="Expected Annual Return Rate (%)"
            value={expectedReturn}
            onChange={setExpectedReturn}
            min={0}
            max={30}
            step={0.5}
            placeholder="e.g. 10.0"
            showSlider
          />

          <DurationInput
            id="investment-duration"
            label="Investment Duration"
            years={durationYears}
            onYearsChange={setDurationYears}
            maxYears={40}
          />
        </div>

        {/* Output Column */}
        <div className="lg:col-span-6 space-y-6">
          <ResultCard
            title="Estimated Wealth Portfolio Value"
            primaryValue={formatBDT(result.estimatedFinalAmount, true)}
            periodLabel={`${durationYears} years`}
            secondaryStats={[
              { label: "Principal Invested", value: formatBDT(result.principalInvested, true) },
              { label: "Estimated Returns", value: formatBDT(result.estimatedReturns, true), highlight: true },
              { label: "Initial Investment", value: formatBDT(result.initialInvestment, true) },
              { label: "Monthly Investment", value: formatBDT(result.monthlyInvestment, true) },
            ]}
            badge="SIP ESTIMATE"
            onOpenQR={() => setIsQROpen(true)}
            onDownloadPDF={() =>
              downloadAsPDF({
                title: "My Calculation - SIP Investment Wealth",
                filename: "My-Calculation-Investment.pdf",
                elementId: "result-card-container",
                details: {
                  "Initial Lump-Sum": formatBDT(result.initialInvestment, true),
                  "Monthly SIP Investment": formatBDT(result.monthlyInvestment, true),
                  "Expected Annual Return": `${result.expectedAnnualReturn}%`,
                  "Total Principal Invested": formatBDT(result.principalInvested, true),
                  "Estimated Capital Gains": formatBDT(result.estimatedReturns, true),
                  "Final Estimated Wealth": formatBDT(result.estimatedFinalAmount, true),
                },
              })
            }
            onDownloadPNG={() => downloadAsPNG("result-card-container", "investment-calculation.png")}
            onPrint={() => window.print()}
          />

          <SavingsGrowthChart data={result.yearlyProjections} title="Investment Compound Growth" />
        </div>
      </div>

      <DisclaimerBox type="financial" assumptions={result.assumptions} />

      <QRCodeGeneratorModal
        isOpen={isQROpen}
        onClose={() => setIsQROpen(false)}
        title="Share Investment Calculation"
        type="Investment"
        params={{ initialInvestment, monthlyInvestment, expectedReturn, durationYears }}
      />
    </div>
  );
};
