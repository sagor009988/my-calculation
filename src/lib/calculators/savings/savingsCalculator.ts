export interface SavingsInput {
  initialAmount: number;
  monthlyContribution: number;
  annualReturnRate: number; // e.g. 7.5 for 7.5%
  durationYears: number;
}

export interface SavingsYearlyRow {
  year: number;
  totalDeposit: number;
  interestEarned: number;
  balance: number;
}

export interface SavingsResult {
  initialAmount: number;
  monthlyContribution: number;
  annualReturnRate: number;
  durationYears: number;
  totalDeposit: number;
  estimatedGrowth: number;
  estimatedFinalValue: number;
  yearlyBreakdown: SavingsYearlyRow[];
  assumptions: string[];
}

export function calculateSavings(input: SavingsInput): SavingsResult {
  const initial = Math.max(0, input.initialAmount);
  const monthly = Math.max(0, input.monthlyContribution);
  const rateAnnual = Math.max(0, input.annualReturnRate);
  const years = Math.max(1, input.durationYears);

  const monthlyRate = (rateAnnual / 100) / 12;
  const totalMonths = years * 12;

  let balance = initial;
  let totalDeposit = initial;
  const yearlyBreakdown: SavingsYearlyRow[] = [];

  for (let month = 1; month <= totalMonths; month++) {
    balance += monthly;
    totalDeposit += monthly;
    const interest = balance * monthlyRate;
    balance += interest;

    if (month % 12 === 0) {
      const year = month / 12;
      yearlyBreakdown.push({
        year,
        totalDeposit,
        interestEarned: Math.max(0, balance - totalDeposit),
        balance,
      });
    }
  }

  const estimatedGrowth = Math.max(0, balance - totalDeposit);

  return {
    initialAmount: initial,
    monthlyContribution: monthly,
    annualReturnRate: rateAnnual,
    durationYears: years,
    totalDeposit,
    estimatedGrowth,
    estimatedFinalValue: balance,
    yearlyBreakdown,
    assumptions: [
      `Monthly contribution added at the beginning of each payment cycle.`,
      `Annual return of ${rateAnnual}% compounded monthly.`,
      `Returns are estimates for educational guidance and not guaranteed.`,
    ],
  };
}
