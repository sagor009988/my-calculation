import { calculateBangladeshTax, TaxPayerCategory } from "../../tax/bangladesh/taxCalculator";

export type SalaryPeriod = "monthly" | "annual";
export type SalaryCalculationMode = "simple" | "detailed";

export interface SalaryInput {
  period: SalaryPeriod;
  mode: SalaryCalculationMode;
  grossSalary: number; // Monthly or Annual depending on period
  basicSalary?: number;
  housingAllowance?: number;
  medicalAllowance?: number;
  transportAllowance?: number;
  otherAllowances?: number;
  bonus?: number; // Annual bonus
  providentFundPercent?: number; // e.g. 10 for 10%
  providentFundAmount?: number;
  otherDeductions?: number;
  taxPayerCategory?: TaxPayerCategory;
  includeTaxCalculation?: boolean;
}

export interface SalaryBreakdownItem {
  label: string;
  monthlyAmount: number;
  annualAmount: number;
  percentageOfGross: number;
  type: "earning" | "deduction" | "net";
}

export interface SalaryResult {
  grossMonthly: number;
  grossAnnual: number;
  totalAllowancesMonthly: number;
  totalAllowancesAnnual: number;
  basicSalaryMonthly: number;
  basicSalaryAnnual: number;
  providentFundMonthly: number;
  providentFundAnnual: number;
  estimatedTaxMonthly: number;
  estimatedTaxAnnual: number;
  otherDeductionsMonthly: number;
  otherDeductionsAnnual: number;
  totalDeductionsMonthly: number;
  totalDeductionsAnnual: number;
  netSalaryMonthly: number;
  netSalaryAnnual: number;
  breakdown: SalaryBreakdownItem[];
  assumptions: string[];
}

export function calculateSalary(input: SalaryInput): SalaryResult {
  const periodMultiplier = input.period === "monthly" ? 12 : 1;
  const isMonthlyInput = input.period === "monthly";

  let grossMonthly = isMonthlyInput ? Math.max(0, input.grossSalary) : Math.max(0, input.grossSalary / 12);
  let grossAnnual = grossMonthly * 12;

  let basicMonthly = 0;
  let housingMonthly = 0;
  let medicalMonthly = 0;
  let transportMonthly = 0;
  let otherAllowancesMonthly = 0;
  let bonusAnnual = Math.max(0, input.bonus ?? 0);

  if (input.mode === "detailed") {
    basicMonthly = input.basicSalary ? (isMonthlyInput ? input.basicSalary : input.basicSalary / 12) : grossMonthly * 0.5;
    housingMonthly = input.housingAllowance ? (isMonthlyInput ? input.housingAllowance : input.housingAllowance / 12) : 0;
    medicalMonthly = input.medicalAllowance ? (isMonthlyInput ? input.medicalAllowance : input.medicalAllowance / 12) : 0;
    transportMonthly = input.transportAllowance ? (isMonthlyInput ? input.transportAllowance : input.transportAllowance / 12) : 0;
    otherAllowancesMonthly = input.otherAllowances ? (isMonthlyInput ? input.otherAllowances : input.otherAllowances / 12) : 0;

    // If components specified, update gross if total components > input gross
    const componentTotal = basicMonthly + housingMonthly + medicalMonthly + transportMonthly + otherAllowancesMonthly;
    if (componentTotal > grossMonthly) {
      grossMonthly = componentTotal;
      grossAnnual = grossMonthly * 12;
    }
  } else {
    // Simple Mode default breakdown estimates for BD standard practice
    basicMonthly = grossMonthly * 0.50;
    housingMonthly = grossMonthly * 0.30;
    medicalMonthly = grossMonthly * 0.10;
    transportMonthly = grossMonthly * 0.10;
  }

  const totalAllowancesMonthly = housingMonthly + medicalMonthly + transportMonthly + otherAllowancesMonthly;
  const totalAllowancesAnnual = totalAllowancesMonthly * 12;

  // Provident Fund
  let pfMonthly = 0;
  if (input.providentFundAmount && input.providentFundAmount > 0) {
    pfMonthly = isMonthlyInput ? input.providentFundAmount : input.providentFundAmount / 12;
  } else if (input.providentFundPercent && input.providentFundPercent > 0) {
    pfMonthly = (basicMonthly * input.providentFundPercent) / 100;
  }

  const pfAnnual = pfMonthly * 12;

  // Other Deductions
  const otherDeductionsMonthly = input.otherDeductions ? (isMonthlyInput ? input.otherDeductions : input.otherDeductions / 12) : 0;
  const otherDeductionsAnnual = otherDeductionsMonthly * 12;

  // Estimated Tax Calculation
  let estimatedTaxAnnual = 0;
  if (input.includeTaxCalculation !== false) {
    const taxResult = calculateBangladeshTax({
      annualIncome: grossAnnual + bonusAnnual,
      taxPayerCategory: input.taxPayerCategory || "general",
    });
    estimatedTaxAnnual = taxResult.netTaxLiability;
  }
  const estimatedTaxMonthly = estimatedTaxAnnual / 12;

  const totalDeductionsMonthly = pfMonthly + otherDeductionsMonthly + estimatedTaxMonthly;
  const totalDeductionsAnnual = totalDeductionsMonthly * 12;

  const netSalaryMonthly = Math.max(0, grossMonthly - totalDeductionsMonthly);
  const netSalaryAnnual = netSalaryMonthly * 12;

  const breakdown: SalaryBreakdownItem[] = [
    {
      label: "Basic Salary",
      monthlyAmount: basicMonthly,
      annualAmount: basicMonthly * 12,
      percentageOfGross: grossMonthly > 0 ? (basicMonthly / grossMonthly) * 100 : 0,
      type: "earning",
    },
    {
      label: "Housing & Allowances",
      monthlyAmount: totalAllowancesMonthly,
      annualAmount: totalAllowancesAnnual,
      percentageOfGross: grossMonthly > 0 ? (totalAllowancesMonthly / grossMonthly) * 100 : 0,
      type: "earning",
    },
    {
      label: "Provident Fund (PF)",
      monthlyAmount: pfMonthly,
      annualAmount: pfAnnual,
      percentageOfGross: grossMonthly > 0 ? (pfMonthly / grossMonthly) * 100 : 0,
      type: "deduction",
    },
    {
      label: "Estimated Income Tax",
      monthlyAmount: estimatedTaxMonthly,
      annualAmount: estimatedTaxAnnual,
      percentageOfGross: grossMonthly > 0 ? (estimatedTaxMonthly / grossMonthly) * 100 : 0,
      type: "deduction",
    },
    {
      label: "Other Deductions",
      monthlyAmount: otherDeductionsMonthly,
      annualAmount: otherDeductionsAnnual,
      percentageOfGross: grossMonthly > 0 ? (otherDeductionsMonthly / grossMonthly) * 100 : 0,
      type: "deduction",
    },
    {
      label: "Take-Home Net Salary",
      monthlyAmount: netSalaryMonthly,
      annualAmount: netSalaryAnnual,
      percentageOfGross: grossMonthly > 0 ? (netSalaryMonthly / grossMonthly) * 100 : 0,
      type: "net",
    },
  ];

  return {
    grossMonthly,
    grossAnnual,
    totalAllowancesMonthly,
    totalAllowancesAnnual,
    basicSalaryMonthly: basicMonthly,
    basicSalaryAnnual: basicMonthly * 12,
    providentFundMonthly: pfMonthly,
    providentFundAnnual: pfAnnual,
    estimatedTaxMonthly,
    estimatedTaxAnnual,
    otherDeductionsMonthly,
    otherDeductionsAnnual,
    totalDeductionsMonthly,
    totalDeductionsAnnual,
    netSalaryMonthly,
    netSalaryAnnual,
    breakdown,
    assumptions: [
      `Input entered in ${input.period} mode.`,
      `Tax estimate based on Bangladesh Finance Act 2024 tax slabs.`,
      input.mode === "simple"
        ? "Simple mode estimated basic salary as 50% of gross salary."
        : "Detailed component breakdowns provided by user.",
    ],
  };
}
