"use client";

import React, { useState, useEffect } from "react";
import { calculateSalary, SalaryInput, SalaryResult } from "@/lib/calculators/salary/salaryCalculator";
import { MoneyInput } from "@/components/ui/MoneyInput";
import { PercentageInput } from "@/components/ui/PercentageInput";
import { ResultCard } from "@/components/ui/ResultCard";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { SalaryBreakdownChart } from "@/components/charts/SalaryBreakdownChart";
import { formatBDT } from "@/lib/formatting/currency";
import { saveRecentCalculation } from "@/lib/storage/recentCalculations";
import { TaxPayerCategory } from "@/lib/tax/bangladesh/taxCalculator";
import { SlidersHorizontal, RefreshCw, CheckCircle, HelpCircle } from "lucide-react";
import { QRCodeGeneratorModal } from "@/components/modals/QRCodeGeneratorModal";
import { downloadAsPDF, downloadAsPNG } from "@/lib/export/pdfExport";

export const SalaryCalculator: React.FC = () => {
  const [period, setPeriod] = useState<"monthly" | "annual">("monthly");
  const [mode, setMode] = useState<"simple" | "detailed">("simple");
  const [grossSalary, setGrossSalary] = useState<number>(50000);
  
  // Detailed fields
  const [basicSalary, setBasicSalary] = useState<number>(0);
  const [housingAllowance, setHousingAllowance] = useState<number>(0);
  const [medicalAllowance, setMedicalAllowance] = useState<number>(0);
  const [transportAllowance, setTransportAllowance] = useState<number>(0);
  const [bonus, setBonus] = useState<number>(0);
  const [pfPercent, setPfPercent] = useState<number>(0);
  const [otherDeductions, setOtherDeductions] = useState<number>(0);
  const [taxCategory, setTaxCategory] = useState<TaxPayerCategory>("general");

  const [result, setResult] = useState<SalaryResult | null>(null);
  const [isQROpen, setIsQROpen] = useState(false);

  // Sync URL search params on mount if redirected from QR scanner
  useEffect(() => {
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const urlGross = searchParams.get("grossSalary") || searchParams.get("gross");
      const urlBasic = searchParams.get("basicSalary") || searchParams.get("basic");
      if (urlGross) setGrossSalary(Number(urlGross));
      if (urlBasic) {
        setBasicSalary(Number(urlBasic));
        setMode("detailed");
      }
    }
  }, []);

  useEffect(() => {
    const input: SalaryInput = {
      period,
      mode,
      grossSalary,
      basicSalary,
      housingAllowance,
      medicalAllowance,
      transportAllowance,
      bonus,
      providentFundPercent: pfPercent,
      otherDeductions,
      taxPayerCategory: taxCategory,
    };
    const res = calculateSalary(input);
    setResult(res);

    if (grossSalary > 0) {
      saveRecentCalculation({
        type: "Salary",
        title: "Bangladesh Salary Calculation",
        keyMetricLabel: "Net Salary",
        keyMetricValue: formatBDT(res.netSalaryMonthly, true),
        url: "/bd/salary-calculator",
      });
    }
  }, [period, mode, grossSalary, basicSalary, housingAllowance, medicalAllowance, transportAllowance, bonus, pfPercent, otherDeductions, taxCategory]);

  const handleReset = () => {
    setGrossSalary(50000);
    setBasicSalary(0);
    setHousingAllowance(0);
    setMedicalAllowance(0);
    setTransportAllowance(0);
    setBonus(0);
    setPfPercent(0);
    setOtherDeductions(0);
    setTaxCategory("general");
    setMode("simple");
    setPeriod("monthly");
  };

  if (!result) return null;

  return (
    <div className="space-y-8">
      {/* Controls Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Card Column */}
        <div className="lg:col-span-6 space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm">
          {/* Header Controls */}
          <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            {/* Monthly / Annual Toggle */}
            <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setPeriod("monthly")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  period === "monthly"
                    ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setPeriod("annual")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  period === "annual"
                    ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                Annual
              </button>
            </div>

            {/* Simple / Detailed Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMode(mode === "simple" ? "detailed" : "simple")}
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
              >
                <SlidersHorizontal className="w-4 h-4" />
                {mode === "simple" ? "Switch to Detailed Mode" : "Switch to Simple Mode"}
              </button>
              <button
                onClick={handleReset}
                title="Reset Inputs"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Primary Money Input */}
          <MoneyInput
            id="gross-salary"
            label={`Gross ${period === "monthly" ? "Monthly" : "Annual"} Salary`}
            value={grossSalary}
            onChange={setGrossSalary}
            presets={[30000, 50000, 100000, 200000]}
            showSlider
            max={1000000}
            step={5000}
            required
            tooltip="Enter your total salary package before any deductions."
          />

          {/* Taxpayer Category Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Taxpayer Exemption Category (Bangladesh)
            </label>
            <select
              value={taxCategory}
              onChange={(e) => setTaxCategory(e.target.value as TaxPayerCategory)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 px-3 text-slate-900 dark:text-white text-xs font-semibold focus:border-emerald-500 focus:outline-none"
            >
              <option value="general">General Individual (৳3,50,000 Free Limit)</option>
              <option value="womenAndSeniors">Women & Senior Citizens 65+ (৳4,00,000 Free Limit)</option>
              <option value="disabledAndThirdGender">Physically Disabled & Third Gender (৳4,75,000 Free Limit)</option>
              <option value="gazettedFreedomFighters">Gazetted Freedom Fighters (৳5,00,000 Free Limit)</option>
            </select>
          </div>

          {/* Detailed Mode Advanced Fields */}
          {mode === "detailed" && (
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 animate-fade-in">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                Advanced Salary Components
              </span>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <MoneyInput
                  id="basic-salary"
                  label="Basic Salary"
                  value={basicSalary}
                  onChange={setBasicSalary}
                  placeholder="e.g. 25,000"
                />
                <MoneyInput
                  id="housing-allowance"
                  label="Housing Allowance"
                  value={housingAllowance}
                  onChange={setHousingAllowance}
                  placeholder="e.g. 15,000"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <MoneyInput
                  id="medical-allowance"
                  label="Medical Allowance"
                  value={medicalAllowance}
                  onChange={setMedicalAllowance}
                  placeholder="e.g. 5,000"
                />
                <MoneyInput
                  id="transport-allowance"
                  label="Transport Allowance"
                  value={transportAllowance}
                  onChange={setTransportAllowance}
                  placeholder="e.g. 5,000"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <PercentageInput
                  id="pf-percent"
                  label="Provident Fund (PF %)"
                  value={pfPercent}
                  onChange={setPfPercent}
                  max={25}
                  step={1}
                />
                <MoneyInput
                  id="annual-bonus"
                  label="Annual Bonus / Festival"
                  value={bonus}
                  onChange={setBonus}
                  placeholder="e.g. 50,000"
                />
              </div>

              <MoneyInput
                id="other-deductions"
                label="Other Monthly Deductions"
                value={otherDeductions}
                onChange={setOtherDeductions}
                placeholder="e.g. Loan repayment, insurance"
              />
            </div>
          )}
        </div>

        {/* Output Column */}
        <div className="lg:col-span-6 space-y-6">
          <ResultCard
            title="Estimated Net Take-Home Salary"
            primaryValue={formatBDT(result.netSalaryMonthly, true)}
            periodLabel="month"
            secondaryStats={[
              { label: "Gross Salary", value: formatBDT(result.grossMonthly, true) },
              { label: "Total Deductions", value: formatBDT(result.totalDeductionsMonthly, true), subtext: "Tax + PF + Others" },
              { label: "Estimated Tax", value: formatBDT(result.estimatedTaxMonthly, true), highlight: true },
              { label: "Annual Net Salary", value: formatBDT(result.netSalaryAnnual, true) },
              { label: "Basic Salary", value: formatBDT(result.basicSalaryMonthly, true) },
              { label: "Provident Fund", value: formatBDT(result.providentFundMonthly, true) },
            ]}
            badge="NET SALARY"
            onOpenQR={() => setIsQROpen(true)}
            onDownloadPDF={() =>
              downloadAsPDF({
                title: "My Calculation - Net Take-Home Salary",
                filename: "My-Calculation-Salary.pdf",
                elementId: "result-card-container",
                details: {
                  "Gross Monthly Salary": formatBDT(result.grossMonthly, true),
                  "Estimated Monthly Tax": formatBDT(result.estimatedTaxMonthly, true),
                  "Total Monthly Deductions": formatBDT(result.totalDeductionsMonthly, true),
                  "Net Monthly Take-Home Salary": formatBDT(result.netSalaryMonthly, true),
                  "Annual Net Salary": formatBDT(result.netSalaryAnnual, true),
                },
              })
            }
            onDownloadPNG={() => downloadAsPNG("result-card-container", "salary-calculation.png")}
            onPrint={() => window.print()}
            onShare={() => {
              if (navigator.share) {
                navigator.share({
                  title: "Bangladesh Salary Calculation",
                  text: `Gross: ${formatBDT(result.grossMonthly)} | Net: ${formatBDT(result.netSalaryMonthly)}`,
                  url: window.location.href,
                });
              }
            }}
          />

          <SalaryBreakdownChart items={result.breakdown} />

          <DisclaimerBox
            type="tax"
            taxYear="2024–2025"
            lastUpdated="July 2024"
            assumptions={result.assumptions}
          />
        </div>
      </div>

      <QRCodeGeneratorModal
        isOpen={isQROpen}
        onClose={() => setIsQROpen(false)}
        title="Share Salary Calculation"
        type="Salary"
        params={{ grossSalary, basicSalary, taxCategory }}
      />
    </div>
  );
};
