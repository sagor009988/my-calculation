"use client";

import React, { useState, useEffect } from "react";
import { calculateEMI, EMIInput, EMIResult } from "@/lib/calculators/emi/emiCalculator";
import { MoneyInput } from "@/components/ui/MoneyInput";
import { PercentageInput } from "@/components/ui/PercentageInput";
import { DurationInput } from "@/components/ui/DurationInput";
import { ResultCard } from "@/components/ui/ResultCard";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { RadialEMIChart } from "@/components/charts/RadialEMIChart";
import { formatBDT } from "@/lib/formatting/currency";
import { saveRecentCalculation } from "@/lib/storage/recentCalculations";
import { QRCodeGeneratorModal } from "@/components/modals/QRCodeGeneratorModal";
import { downloadAsPDF, downloadAsPNG } from "@/lib/export/pdfExport";
import { TrendingDown, Zap } from "lucide-react";

export const EMICalculator: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState<number>(0);
  const [interestRate, setInterestRate] = useState<number>(0);
  const [loanYears, setLoanYears] = useState<number>(0);
  const [extraPayment, setExtraPayment] = useState<number>(0);

  const [result, setResult] = useState<EMIResult | null>(null);
  const [isQROpen, setIsQROpen] = useState(false);

  // Sync URL search params on mount if redirected from QR scanner
  useEffect(() => {
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const urlAmount = searchParams.get("loanAmount") || searchParams.get("amount");
      const urlRate = searchParams.get("annualInterestRate") || searchParams.get("rate");
      if (urlAmount) setLoanAmount(Number(urlAmount));
      if (urlRate) setInterestRate(Number(urlRate));
    }
  }, []);

  useEffect(() => {
    const input: EMIInput = {
      loanAmount,
      annualInterestRate: interestRate,
      loanTermMonths: loanYears * 12,
      extraMonthlyPayment: extraPayment,
    };
    const res = calculateEMI(input);
    setResult(res);

    if (loanAmount > 0) {
      saveRecentCalculation({
        type: "EMI",
        title: "Bangladesh Loan EMI",
        keyMetricLabel: "Monthly EMI",
        keyMetricValue: formatBDT(res.monthlyEMI, true),
        url: "/bd/emi-calculator",
      });
    }
  }, [loanAmount, interestRate, loanYears, extraPayment]);

  if (!result) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Inputs */}
        <div className="lg:col-span-6 space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm">
          <MoneyInput
            id="emi-loan-amount"
            label="Total Loan Principal Amount"
            value={loanAmount}
            onChange={setLoanAmount}
            presets={[500000, 1000000, 2500000, 5000000]}
            showSlider
            max={20000000}
            step={50000}
            required
          />

          <PercentageInput
            id="emi-interest-rate"
            label="Annual Interest Rate (%)"
            value={interestRate}
            onChange={setInterestRate}
            min={0}
            max={30}
            step={0.25}
            placeholder="e.g. 9.0"
            showSlider
            required
          />

          <DurationInput
            id="emi-duration"
            label="Loan Duration"
            years={loanYears}
            onYearsChange={setLoanYears}
            maxYears={30}
          />

          {/* Scenario Input Control */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-4 h-4" /> Scenario Modeling: Prepayment Strategy
            </span>
            <MoneyInput
              id="extra-payment"
              label="Extra Monthly Payment (Prepayment)"
              value={extraPayment}
              onChange={setExtraPayment}
              presets={[1000, 2000, 5000, 10000]}
              tooltip="Enter an optional extra amount added to your monthly EMI to see how fast your loan finishes and how much interest you save."
            />
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-6 space-y-6">
          <ResultCard
            title="Standard Monthly EMI"
            primaryValue={formatBDT(result.monthlyEMI, true)}
            periodLabel="month"
            secondaryStats={[
              { label: "Loan Amount", value: formatBDT(result.loanAmount, true) },
              { label: "Total Interest", value: formatBDT(result.totalInterest, true), highlight: true },
              { label: "Total Payable", value: formatBDT(result.totalPayment, true) },
              { label: "Interest Ratio", value: `${result.interestPercentage.toFixed(1)}%` },
            ]}
            badge="MONTHLY EMI"
            onOpenQR={() => setIsQROpen(true)}
            onDownloadPDF={() =>
              downloadAsPDF({
                title: "My Calculation - Loan EMI Prepayment",
                filename: "My-Calculation-EMI.pdf",
                elementId: "result-card-container",
                details: {
                  "Principal Borrowed": formatBDT(result.loanAmount, true),
                  "Annual Interest Rate": `${result.annualInterestRate}%`,
                  "Monthly EMI": formatBDT(result.monthlyEMI, true),
                  "Total Interest": formatBDT(result.totalInterest, true),
                  "Total Payable": formatBDT(result.totalPayment, true),
                  "Interest Saved (Prepayment)": result.scenario ? formatBDT(result.scenario.interestSaved, true) : "৳0",
                },
              })
            }
            onDownloadPNG={() => downloadAsPNG("result-card-container", "emi-calculation.png")}
            onPrint={() => window.print()}
          />

          {/* Scenario Results Banner */}
          {result.scenario && result.scenario.monthsSaved > 0 && (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
                <TrendingDown className="w-5 h-5 text-emerald-600" />
                Prepayment Impact: Reduce Loan Term
              </div>
              <div className="grid grid-cols-2 gap-4 pt-1 text-xs">
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block">New Loan Tenure</span>
                  <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
                    {(result.scenario.newTotalTermMonths / 12).toFixed(1)} Yrs
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold block">
                    Save {result.scenario.monthsSaved} months!
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block">Total Interest Saved</span>
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-400 font-mono">
                    {formatBDT(result.scenario.interestSaved, true)}
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold block">
                    Prepaying +{formatBDT(extraPayment, true)}/mo
                  </span>
                </div>
              </div>
            </div>
          )}

          <RadialEMIChart
            principal={result.loanAmount}
            totalInterest={result.totalInterest}
            totalPayment={result.totalPayment}
            principalPercentage={result.principalPercentage}
            interestPercentage={result.interestPercentage}
          />
        </div>
      </div>

      <DisclaimerBox type="financial" assumptions={result.assumptions} />

      <QRCodeGeneratorModal
        isOpen={isQROpen}
        onClose={() => setIsQROpen(false)}
        title="Share EMI Calculation"
        type="EMI"
        params={{ loanAmount, interestRate, loanYears, extraPayment }}
      />
    </div>
  );
};
