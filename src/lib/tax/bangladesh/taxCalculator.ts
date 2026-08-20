import { CURRENT_BD_TAX_RULES, TaxRuleSet } from "./taxRules";

export type TaxPayerCategory = 
  | "general" 
  | "womenAndSeniors" 
  | "disabledAndThirdGender" 
  | "gazettedFreedomFighters";

export type LocationZone = 
  | "dhakaChittagongCityCorporation" 
  | "otherCityCorporations" 
  | "otherAreas";

export interface BDTaxInput {
  annualIncome: number;
  salaryIncome?: number;
  otherIncome?: number;
  bonus?: number;
  taxPayerCategory?: TaxPayerCategory;
  locationZone?: LocationZone;
  eligibleInvestment?: number;
  allowableDeductions?: number;
  taxYear?: string;
}

export interface TaxBracketResult {
  label: string;
  rate: number;
  taxableInBracket: number;
  taxAmount: number;
}

export interface BDTaxResult {
  grossAnnualIncome: number;
  allowableDeductions: number;
  taxableIncome: number;
  taxPayerCategory: TaxPayerCategory;
  taxFreeThreshold: number;
  bracketBreakdown: TaxBracketResult[];
  grossTaxLiability: number;
  eligibleInvestment: number;
  investmentRebate: number;
  minimumTaxApplicable: number;
  netTaxLiability: number;
  monthlyTax: number;
  effectiveTaxRate: number;
  netAnnualIncome: number;
  netMonthlyIncome: number;
  ruleSet: {
    taxYear: string;
    updatedAt: string;
    source: string;
    isPlaceholder: boolean;
  };
  calculationDate: string;
  assumptions: string[];
}

export function calculateBangladeshTax(input: BDTaxInput): BDTaxResult {
  const rules: TaxRuleSet = CURRENT_BD_TAX_RULES;
  
  const salary = Math.max(0, input.salaryIncome ?? 0);
  const other = Math.max(0, input.otherIncome ?? 0);
  const bonus = Math.max(0, input.bonus ?? 0);
  const rawIncome = input.annualIncome > 0 ? input.annualIncome : (salary + other + bonus);
  
  const deductions = Math.max(0, input.allowableDeductions ?? 0);
  const taxableIncome = Math.max(0, rawIncome - deductions);
  
  const category: TaxPayerCategory = input.taxPayerCategory || "general";
  const taxFreeThreshold = rules.thresholds[category] || rules.thresholds.general;

  let remainingTaxable = Math.max(0, taxableIncome - taxFreeThreshold);
  let grossTax = 0;
  const bracketBreakdown: TaxBracketResult[] = [];

  for (const bracket of rules.brackets) {
    if (remainingTaxable <= 0) {
      bracketBreakdown.push({
        label: bracket.label,
        rate: bracket.rate,
        taxableInBracket: 0,
        taxAmount: 0,
      });
      continue;
    }

    const currentChunk = Math.min(remainingTaxable, bracket.limit);
    const taxInChunk = (currentChunk * bracket.rate) / 100;
    
    bracketBreakdown.push({
      label: bracket.label,
      rate: bracket.rate,
      taxableInBracket: currentChunk,
      taxAmount: taxInChunk,
    });

    grossTax += taxInChunk;
    remainingTaxable -= currentChunk;
  }

  // Investment Rebate calculation
  const investment = Math.max(0, input.eligibleInvestment ?? 0);
  let investmentRebate = 0;

  if (investment > 0 && taxableIncome > 0) {
    const maxInvestmentAllowed = Math.min(
      taxableIncome * rules.investmentRebate.maxAllowableInvestmentPercent,
      rules.investmentRebate.maxAllowableInvestmentCap
    );
    const actualInvestment = Math.min(investment, maxInvestmentAllowed);
    
    // Rebate is lesser of 15% of actual investment or 3% of total taxable income
    const rebate1 = actualInvestment * rules.investmentRebate.rebatePercentageOfInvestment;
    const rebate2 = taxableIncome * rules.investmentRebate.maxRebateCapPercentageOfIncome;
    investmentRebate = Math.min(rebate1, rebate2);
  }

  const taxAfterRebate = Math.max(0, grossTax - investmentRebate);

  // Minimum tax rule check if income exceeds threshold
  const locationZone: LocationZone = input.locationZone || "dhakaChittagongCityCorporation";
  const minTaxValue = rules.minimumTax[locationZone] || rules.minimumTax.dhakaChittagongCityCorporation;
  
  let netTaxLiability = 0;
  if (taxableIncome > taxFreeThreshold) {
    netTaxLiability = Math.max(taxAfterRebate, minTaxValue);
  }

  const monthlyTax = netTaxLiability / 12;
  const effectiveTaxRate = rawIncome > 0 ? (netTaxLiability / rawIncome) * 100 : 0;
  const netAnnualIncome = rawIncome - netTaxLiability;
  const netMonthlyIncome = netAnnualIncome / 12;

  const categoryNames: Record<TaxPayerCategory, string> = {
    general: "General Taxpayer (৳3,50,000 threshold)",
    womenAndSeniors: "Women & Senior Citizens 65+ (৳4,00,000 threshold)",
    disabledAndThirdGender: "Physically Disabled & Third Gender (৳4,75,000 threshold)",
    gazettedFreedomFighters: "Gazetted Freedom Fighters (৳5,00,000 threshold)",
  };

  return {
    grossAnnualIncome: rawIncome,
    allowableDeductions: deductions,
    taxableIncome,
    taxPayerCategory: category,
    taxFreeThreshold,
    bracketBreakdown,
    grossTaxLiability: grossTax,
    eligibleInvestment: investment,
    investmentRebate,
    minimumTaxApplicable: minTaxValue,
    netTaxLiability,
    monthlyTax,
    effectiveTaxRate,
    netAnnualIncome,
    netMonthlyIncome,
    ruleSet: {
      taxYear: rules.taxYear,
      updatedAt: rules.updatedAt,
      source: rules.source,
      isPlaceholder: rules.isPlaceholder,
    },
    calculationDate: new Date().toISOString().split("T")[0],
    assumptions: [
      `Tax Year: ${rules.taxYear} rules applied.`,
      `Taxpayer category: ${categoryNames[category]}.`,
      `Minimum tax applied based on zone: ${locationZone === "dhakaChittagongCityCorporation" ? "Dhaka/Chittagong City Corp (৳5,000)" : locationZone === "otherCityCorporations" ? "Other City Corp (৳4,000)" : "Other Areas (৳3,000)"}.`,
      "Calculation assumes standard income source with no surcharge or multi-source capital gains adjustments."
    ],
  };
}
