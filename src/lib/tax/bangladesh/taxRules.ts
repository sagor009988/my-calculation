export interface TaxBracket {
  limit: number; // Bracket slice size, Infinity for top tier
  rate: number;  // Percentage e.g. 5 for 5%
  label: string;
}

export interface TaxRuleSet {
  country: "BD";
  taxYear: string;
  updatedAt: string;
  isPlaceholder: boolean;
  source: string;
  thresholds: {
    general: number;
    womenAndSeniors: number; // Women & 65+ years
    disabledAndThirdGender: number;
    gazettedFreedomFighters: number;
  };
  brackets: TaxBracket[];
  minimumTax: {
    dhakaChittagongCityCorporation: number;
    otherCityCorporations: number;
    otherAreas: number;
  };
  investmentRebate: {
    maxAllowableInvestmentPercent: number; // 20%
    maxAllowableInvestmentCap: number;     // 10,000,000 BDT
    rebatePercentageOfInvestment: number;  // 15%
    maxRebateCapPercentageOfIncome: number; // 3%
  };
}

export const CURRENT_BD_TAX_RULES: TaxRuleSet = {
  country: "BD",
  taxYear: "2024–2025",
  updatedAt: "2024-07-01",
  isPlaceholder: false,
  source: "National Board of Revenue (NBR) - Finance Act 2024 & Income Tax Act 2023",
  thresholds: {
    general: 350000,
    womenAndSeniors: 400000,
    disabledAndThirdGender: 475000,
    gazettedFreedomFighters: 500000,
  },
  brackets: [
    { limit: 100000, rate: 5, label: "First ৳100,000 after tax-free limit" },
    { limit: 400000, rate: 10, label: "Next ৳400,000" },
    { limit: 500000, rate: 15, label: "Next ৳500,000" },
    { limit: 500000, rate: 20, label: "Next ৳500,000" },
    { limit: Infinity, rate: 25, label: "Remaining Balance" },
  ],
  minimumTax: {
    dhakaChittagongCityCorporation: 5000,
    otherCityCorporations: 4000,
    otherAreas: 3000,
  },
  investmentRebate: {
    maxAllowableInvestmentPercent: 0.20,
    maxAllowableInvestmentCap: 10000000,
    rebatePercentageOfInvestment: 0.15,
    maxRebateCapPercentageOfIncome: 0.03,
  },
};
