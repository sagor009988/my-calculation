"use client";

import React, { useState, useEffect } from "react";
import { calculateLoan, LoanInput, LoanResult, PaymentFrequency } from "@/lib/calculators/loan/loanCalculator";
import { MoneyInput } from "@/components/ui/MoneyInput";
import { PercentageInput } from "@/components/ui/PercentageInput";
import { DurationInput } from "@/components/ui/DurationInput";
import { ResultCard } from "@/components/ui/ResultCard";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { RadialEMIChart } from "@/components/charts/RadialEMIChart";
import { AmortizationTable } from "@/components/charts/AmortizationTable";
import { formatBDT } from "@/lib/formatting/currency";
import { saveRecentCalculation } from "@/lib/storage/recentCalculations";

import { QRCodeGeneratorModal } from "@/components/modals/QRCodeGeneratorModal";
import { downloadAsPDF, downloadAsPNG } from "@/lib/export/pdfExport";

export const LoanCalculator: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState<number>(0);
  const [interestRate, setInterestRate] = useState<number>(0);
  const [loanYears, setLoanYears] = useState<number>(0);
  const [loanMonths, setLoanMonths] = useState<number>(0);
  const [frequency, setFrequency] = useState<PaymentFrequency>("monthly");

  const [result, setResult] = useState<LoanResult | null>(null);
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
    const input: LoanInput = {
      loanAmount,
      annualInterestRate: interestRate,
      loanTermYears: loanYears,
      loanTermMonths: loanMonths,
      paymentFrequency: frequency,
    };
    const res = calculateLoan(input);
    setResult(res);

    if (loanAmount > 0) {
      saveRecentCalculation({
        type: "Loan",
        title: "Bangladesh Loan Calculation",
        keyMetricLabel: "Payment",
        keyMetricValue: formatBDT(res.periodicPayment, true),
        url: "/bd/loan-calculator",
      });
    }
  }, [loanAmount, interestRate, loanYears, loanMonths, frequency]);

  if (!result) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Column */}
        <div className="lg:col-span-6 space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm">
          <MoneyInput
            id="loan-amount"
            label="Loan Amount"
            value={loanAmount}
            onChange={setLoanAmount}
            presets={[100000, 500000, 1000000, 5000000]}
            showSlider
            max={20000000}
            step={50000}
            required
            tooltip="Enter total loan amount you wish to borrow."
          />

          <PercentageInput
            id="interest-rate"
            label="Annual Interest Rate (%)"
            value={interestRate}
            onChange={setInterestRate}
            min={0}
            max={30}
            step={0.25}
            placeholder="e.g. 8.5"
            showSlider
            required
          />

          <DurationInput
            id="loan-term"
            label="Loan Duration"
            years={loanYears}
            months={loanMonths}
            onYearsChange={setLoanYears}
            onMonthsChange={setLoanMonths}
            maxYears={30}
          />

          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Payment Frequency
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["monthly", "quarterly", "yearly"] as PaymentFrequency[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFrequency(f)}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border capitalize transition ${
                    frequency === f
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-6 space-y-6">
          <ResultCard
            title={`Estimated ${frequency.toUpperCase()} Payment`}
            primaryValue={formatBDT(result.periodicPayment, true)}
            periodLabel={frequency === "monthly" ? "month" : frequency === "quarterly" ? "quarter" : "year"}
            secondaryStats={[
              { label: "Principal Amount", value: formatBDT(result.principal, true) },
              { label: "Total Interest Payable", value: formatBDT(result.totalInterest, true), highlight: true },
              { label: "Total Payment", value: formatBDT(result.totalPayment, true) },
              { label: "Interest Ratio", value: `${result.interestPercentage.toFixed(1)}%` },
              { label: "Principal Ratio", value: `${result.principalPercentage.toFixed(1)}%` },
              { label: "Loan Duration", value: `${result.totalTermMonths} months` },
            ]}
            badge="LOAN ESTIMATE"
            onOpenQR={() => setIsQROpen(true)}
            onDownloadPDF={() =>
              downloadAsPDF({
                title: "My Calculation - Loan Amortization",
                filename: "My-Calculation-Loan.pdf",
                elementId: "result-card-container",
                details: {
                  "Principal Borrowed": formatBDT(result.principal, true),
                  "Annual Interest Rate": `${result.annualInterestRate}%`,
                  "Loan Duration": `${result.totalTermMonths} Months`,
                  "Periodic Payment": formatBDT(result.periodicPayment, true),
                  "Total Interest Payable": formatBDT(result.totalInterest, true),
                  "Total Payable Amount": formatBDT(result.totalPayment, true),
                },
              })
            }
            onDownloadPNG={() => downloadAsPNG("result-card-container", "loan-calculation.png")}
            onPrint={() => window.print()}
          />

          <RadialEMIChart
            principal={result.principal}
            totalInterest={result.totalInterest}
            totalPayment={result.totalPayment}
            principalPercentage={result.principalPercentage}
            interestPercentage={result.interestPercentage}
          />
        </div>
      </div>

      {/* Full Amortization Table */}
      <AmortizationTable schedule={result.amortizationSchedule} frequencyLabel={frequency} />

      <DisclaimerBox type="financial" assumptions={result.assumptions} />

      <QRCodeGeneratorModal
        isOpen={isQROpen}
        onClose={() => setIsQROpen(false)}
        title="Share Loan Calculation"
        type="Loan"
        params={{ loanAmount, interestRate, loanYears, frequency }}
      />
    </div>
  );
};
