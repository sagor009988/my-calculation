"use client";

import React, { useState, useEffect } from "react";
import { calculateBangladeshTax, BDTaxInput, BDTaxResult, TaxPayerCategory, LocationZone } from "@/lib/tax/bangladesh/taxCalculator";
import { MoneyInput } from "@/components/ui/MoneyInput";
import { ResultCard } from "@/components/ui/ResultCard";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { formatBDT, formatPercentage } from "@/lib/formatting/currency";
import { saveRecentCalculation } from "@/lib/storage/recentCalculations";
import { QRCodeGeneratorModal } from "@/components/modals/QRCodeGeneratorModal";
import { downloadAsPDF, downloadAsPNG } from "@/lib/export/pdfExport";
import { Landmark, ShieldCheck, Info } from "lucide-react";

export const TaxCalculator: React.FC = () => {
  const [annualIncome, setAnnualIncome] = useState<number>(600000);
  const [salaryIncome, setSalaryIncome] = useState<number>(0);
  const [otherIncome, setOtherIncome] = useState<number>(0);
  const [bonus, setBonus] = useState<number>(0);
  const [eligibleInvestment, setEligibleInvestment] = useState<number>(100000);
  const [allowableDeductions, setAllowableDeductions] = useState<number>(0);
  const [taxCategory, setTaxCategory] = useState<TaxPayerCategory>("general");
  const [locationZone, setLocationZone] = useState<LocationZone>("dhakaChittagongCityCorporation");

  const [taxResult, setTaxResult] = useState<BDTaxResult | null>(null);
  const [isQROpen, setIsQROpen] = useState(false);

  // Sync URL search params on mount if redirected from QR scanner
  useEffect(() => {
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const urlIncome = searchParams.get("annualIncome") || searchParams.get("income");
      if (urlIncome) setAnnualIncome(Number(urlIncome));
    }
  }, []);

  useEffect(() => {
    const input: BDTaxInput = {
      annualIncome,
      salaryIncome,
      otherIncome,
      bonus,
      eligibleInvestment,
      allowableDeductions,
      taxPayerCategory: taxCategory,
      locationZone,
    };
    const res = calculateBangladeshTax(input);
    setTaxResult(res);

    if (annualIncome > 0) {
      saveRecentCalculation({
        type: "Tax",
        title: "Bangladesh Tax Calculation",
        keyMetricLabel: "Net Tax Liability",
        keyMetricValue: formatBDT(res.netTaxLiability, true),
        url: "/bd/tax-calculator",
      });
    }
  }, [annualIncome, salaryIncome, otherIncome, bonus, eligibleInvestment, allowableDeductions, taxCategory, locationZone]);

  if (!taxResult) return null;

  return (
    <div className="space-y-8">
      {/* Rules Metadata Banner */}
      <div className="rounded-2xl border border-emerald-500/20 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 md:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-600 text-white shadow-sm">
            <Landmark className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 dark:text-white text-sm">
                Tax Rules: {taxResult.ruleSet.taxYear}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 px-2 py-0.5 rounded">
                NBR VERSIONED
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Source: {taxResult.ruleSet.source}
            </p>
          </div>
        </div>
        <div className="text-right text-xs text-slate-500 dark:text-slate-400 font-mono">
          <span>Last updated: {taxResult.ruleSet.updatedAt}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Column */}
        <div className="lg:col-span-6 space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm">
          <MoneyInput
            id="annual-income"
            label="Total Annual Income"
            value={annualIncome}
            onChange={setAnnualIncome}
            presets={[400000, 600000, 1000000, 2000000]}
            showSlider
            max={5000000}
            step={50000}
            required
            tooltip="Enter total gross yearly income from all sources."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <MoneyInput
              id="eligible-investment"
              label="Eligible Tax Rebate Investment"
              value={eligibleInvestment}
              onChange={setEligibleInvestment}
              placeholder="e.g. DPS, Sanchayapatra, Stocks"
              tooltip="Investments in DPS, Govt Sanchayapatra, Life Insurance, Stocks yield tax rebates up to 15%."
            />
            <MoneyInput
              id="allowable-deductions"
              label="Allowable Deductions"
              value={allowableDeductions}
              onChange={setAllowableDeductions}
              placeholder="e.g. Approved donations"
            />
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Taxpayer Exemption Category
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

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Location Zone (Minimum Tax Jurisdiction)
              </label>
              <select
                value={locationZone}
                onChange={(e) => setLocationZone(e.target.value as LocationZone)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 px-3 text-slate-900 dark:text-white text-xs font-semibold focus:border-emerald-500 focus:outline-none"
              >
                <option value="dhakaChittagongCityCorporation">Dhaka & Chittagong City Corporations (৳5,000 Min Tax)</option>
                <option value="otherCityCorporations">Other City Corporations (৳4,000 Min Tax)</option>
                <option value="otherAreas">Other Areas (৳3,000 Min Tax)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-6 space-y-6">
          <ResultCard
            title="Estimated Net Annual Income Tax"
            primaryValue={formatBDT(taxResult.netTaxLiability, true)}
            periodLabel="year"
            secondaryStats={[
              { label: "Taxable Income", value: formatBDT(taxResult.taxableIncome, true) },
              { label: "Monthly Tax", value: formatBDT(taxResult.monthlyTax, true), highlight: true },
              { label: "Effective Tax Rate", value: formatPercentage(taxResult.effectiveTaxRate) },
              { label: "Investment Rebate", value: formatBDT(taxResult.investmentRebate, true) },
              { label: "Tax-Free Threshold", value: formatBDT(taxResult.taxFreeThreshold, true) },
              { label: "Net Monthly Income", value: formatBDT(taxResult.netMonthlyIncome, true) },
            ]}
            badge={`TAX YEAR ${taxResult.ruleSet.taxYear}`}
            onOpenQR={() => setIsQROpen(true)}
            onDownloadPDF={() =>
              downloadAsPDF({
                title: "My Calculation - Income Tax Assessment",
                filename: "My-Calculation-Tax.pdf",
                elementId: "result-card-container",
                details: {
                  "Total Annual Income": formatBDT(taxResult.grossAnnualIncome, true),
                  "Taxable Income": formatBDT(taxResult.taxableIncome, true),
                  "Gross Calculated Tax": formatBDT(taxResult.grossTaxLiability, true),
                  "Investment Tax Rebate": formatBDT(taxResult.investmentRebate, true),
                  "Net Annual Tax Liability": formatBDT(taxResult.netTaxLiability, true),
                  "Monthly Tax Deducted": formatBDT(taxResult.monthlyTax, true),
                },
              })
            }
            onDownloadPNG={() => downloadAsPNG("result-card-container", "tax-calculation.png")}
            onPrint={() => window.print()}
          />

          {/* Tax Slab Breakdown Table */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Tax Slab Calculation Breakdown
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="py-2.5 px-3">Tax Slab</th>
                    <th className="py-2.5 px-3">Rate</th>
                    <th className="py-2.5 px-3">Taxable Chunk</th>
                    <th className="py-2.5 px-3 text-right">Tax Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono">
                  <tr className="text-slate-500">
                    <td className="py-2.5 px-3 font-sans">First Tax-Free Chunk</td>
                    <td className="py-2.5 px-3">0%</td>
                    <td className="py-2.5 px-3">{formatBDT(taxResult.taxFreeThreshold, true)}</td>
                    <td className="py-2.5 px-3 text-right">৳0</td>
                  </tr>
                  {taxResult.bracketBreakdown.map((row, idx) => (
                    <tr key={idx} className="text-slate-800 dark:text-slate-200">
                      <td className="py-2.5 px-3 font-sans font-medium">{row.label}</td>
                      <td className="py-2.5 px-3 font-bold text-emerald-600 dark:text-emerald-400">{row.rate}%</td>
                      <td className="py-2.5 px-3">{formatBDT(row.taxableInBracket, true)}</td>
                      <td className="py-2.5 px-3 text-right font-bold">{formatBDT(row.taxAmount, true)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <DisclaimerBox
            type="tax"
            taxYear={taxResult.ruleSet.taxYear}
            lastUpdated={taxResult.ruleSet.updatedAt}
            assumptions={taxResult.assumptions}
          />
        </div>
      </div>

      <QRCodeGeneratorModal
        isOpen={isQROpen}
        onClose={() => setIsQROpen(false)}
        title="Share Income Tax Calculation"
        type="Tax"
        params={{ annualIncome, eligibleInvestment, taxCategory, locationZone }}
      />
    </div>
  );
};
