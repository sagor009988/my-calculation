export interface InvestmentInput {
  initialInvestment: number;
  monthlyInvestment: number;
  expectedAnnualReturn: number; // e.g. 10 for 10%
  investmentDurationYears: number;
}

export interface InvestmentYearlyRow {
  year: number;
  principalInvested: number;
  returnsEarned: number;
  totalPortfolioValue: number;
}

export interface InvestmentResult {
  initialInvestment: number;
  monthlyInvestment: number;
  expectedAnnualReturn: number;
  investmentDurationYears: number;
  principalInvested: number;
  estimatedReturns: number;
  estimatedFinalAmount: number;
  yearlyProjections: InvestmentYearlyRow[];
  assumptions: string[];
}

export function calculateInvestment(input: InvestmentInput): InvestmentResult {
  const initial = Math.max(0, input.initialInvestment);
  const monthly = Math.max(0, input.monthlyInvestment);
  const rateAnnual = Math.max(0, input.expectedAnnualReturn);
  const years = Math.max(1, input.investmentDurationYears);

  const monthlyRate = (rateAnnual / 100) / 12;
  const totalMonths = years * 12;

  let balance = initial;
  let principalInvested = initial;
  const yearlyProjections: InvestmentYearlyRow[] = [];

  for (let month = 1; month <= totalMonths; month++) {
    balance += monthly;
    principalInvested += monthly;
    const monthlyReturn = balance * monthlyRate;
    balance += monthlyReturn;

    if (month % 12 === 0) {
      const year = month / 12;
      yearlyProjections.push({
        year,
        principalInvested,
        returnsEarned: Math.max(0, balance - principalInvested),
        totalPortfolioValue: balance,
      });
    }
  }

  const estimatedReturns = Math.max(0, balance - principalInvested);

  return {
    initialInvestment: initial,
    monthlyInvestment: monthly,
    expectedAnnualReturn: rateAnnual,
    investmentDurationYears: years,
    principalInvested,
    estimatedReturns,
    estimatedFinalAmount: balance,
    yearlyProjections,
    assumptions: [
      `Assumes constant expected annual return of ${rateAnnual}%.`,
      `Past market performance is not indicative of future results.`,
      `Projections are estimates for informational purposes only.`,
    ],
  };
}
