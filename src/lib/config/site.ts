export const SITE_CONFIG = {
  name: "Calculate",
  internalCodeName: "Calculate",
  tagline: "Understand Your Money in Seconds",
  subtitle: "Simple salary, tax, loan and financial calculators designed for everyday decisions.",
  domain: "https://calculate.app",
  primaryMarket: "BD",
  defaultCurrency: {
    code: "BDT",
    symbol: "৳",
    name: "Bangladeshi Taka",
  },
  disclaimers: {
    financial: "This calculator provides estimates for informational purposes only. Actual loan terms, interest rates, fees, taxes and investment returns may vary.",
    tax: "Tax calculations are estimates based on the selected tax rules and assumptions. Tax laws and individual circumstances may affect the actual amount. Verify important tax decisions with official sources or a qualified professional.",
    general: "Calculations are estimates and should not be considered financial or tax advice."
  },
  trustBadges: [
    "Free to use",
    "Fast calculations",
    "No account required",
    "Privacy-first",
    "Transparent formulas",
    "Updated tax rules"
  ]
};

export type SiteConfig = typeof SITE_CONFIG;
