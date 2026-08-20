export interface EMIInput {
  loanAmount: number;
  annualInterestRate: number;
  loanTermMonths: number;
  extraMonthlyPayment?: number;
}

export interface EMIScenarioResult {
  extraMonthlyPayment: number;
  newMonthlyPayment: number;
  newTotalTermMonths: number;
  monthsSaved: number;
  newTotalInterest: number;
  interestSaved: number;
}

export interface EMIResult {
  loanAmount: number;
  annualInterestRate: number;
  loanTermMonths: number;
  monthlyEMI: number;
  totalInterest: number;
  totalPayment: number;
  interestPercentage: number;
  principalPercentage: number;
  scenario?: EMIScenarioResult;
  assumptions: string[];
}

export function calculateEMI(input: EMIInput): EMIResult {
  const principal = Math.max(0, input.loanAmount);
  const rateAnnual = Math.max(0, input.annualInterestRate);
  const termMonths = Math.max(1, input.loanTermMonths);
  const extraPayment = Math.max(0, input.extraMonthlyPayment ?? 0);

  const monthlyRate = rateAnnual > 0 ? (rateAnnual / 100) / 12 : 0;

  let monthlyEMI = 0;
  if (principal > 0) {
    if (monthlyRate > 0) {
      monthlyEMI = (principal * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1);
    } else {
      monthlyEMI = principal / termMonths;
    }
  }

  const totalPayment = monthlyEMI * termMonths;
  const totalInterest = Math.max(0, totalPayment - principal);

  const interestPercentage = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;
  const principalPercentage = totalPayment > 0 ? (principal / totalPayment) * 100 : 0;

  // Scenario modeling if extra payment provided
  let scenario: EMIScenarioResult | undefined = undefined;
  if (extraPayment > 0 && principal > 0) {
    const newMonthlyPayment = monthlyEMI + extraPayment;
    let balance = principal;
    let newMonths = 0;
    let newTotalInterest = 0;

    while (balance > 0 && newMonths < 1200) {
      newMonths++;
      const interestForMonth = balance * monthlyRate;
      const principalForMonth = Math.min(balance, newMonthlyPayment - interestForMonth);
      balance = Math.max(0, balance - principalForMonth);
      newTotalInterest += interestForMonth;
    }

    scenario = {
      extraMonthlyPayment: extraPayment,
      newMonthlyPayment,
      newTotalTermMonths: newMonths,
      monthsSaved: Math.max(0, termMonths - newMonths),
      newTotalInterest,
      interestSaved: Math.max(0, totalInterest - newTotalInterest),
    };
  }

  return {
    loanAmount: principal,
    annualInterestRate: rateAnnual,
    loanTermMonths: termMonths,
    monthlyEMI,
    totalInterest,
    totalPayment,
    interestPercentage,
    principalPercentage,
    scenario,
    assumptions: [
      `Monthly EMI calculated using standardreducing balance compound interest formula.`,
      `Loan Amount: ৳${principal.toLocaleString("en-IN")}`,
      `Duration: ${termMonths} months (${(termMonths / 12).toFixed(1)} years).`,
    ],
  };
}
