export type PaymentFrequency = "monthly" | "quarterly" | "yearly";

export interface LoanInput {
  loanAmount: number;
  annualInterestRate: number; // e.g. 8.5 for 8.5%
  loanTermYears: number;
  loanTermMonths?: number;
  paymentFrequency?: PaymentFrequency;
}

export interface AmortizationScheduleRow {
  period: number; // 1, 2, 3...
  payment: number;
  principalPaid: number;
  interestPaid: number;
  totalInterestPaidToDate: number;
  remainingBalance: number;
}

export interface LoanResult {
  principal: number;
  annualInterestRate: number;
  totalTermMonths: number;
  paymentFrequency: PaymentFrequency;
  periodicPayment: number;
  monthlyPaymentEquivalent: number;
  totalPayment: number;
  totalInterest: number;
  interestPercentage: number;
  principalPercentage: number;
  amortizationSchedule: AmortizationScheduleRow[];
  assumptions: string[];
}

export function calculateLoan(input: LoanInput): LoanResult {
  const principal = Math.max(0, input.loanAmount);
  const rateAnnual = Math.max(0, input.annualInterestRate);
  
  const years = Math.max(0, input.loanTermYears || 0);
  const extraMonths = Math.max(0, input.loanTermMonths || 0);
  const totalMonths = Math.max(1, years * 12 + extraMonths);

  const frequency = input.paymentFrequency || "monthly";

  let periodsPerYear = 12;
  if (frequency === "quarterly") periodsPerYear = 4;
  if (frequency === "yearly") periodsPerYear = 1;

  const totalPeriods = Math.ceil((totalMonths / 12) * periodsPerYear);
  const periodRate = rateAnnual > 0 ? (rateAnnual / 100) / periodsPerYear : 0;

  let periodicPayment = 0;
  if (principal > 0 && totalPeriods > 0) {
    if (periodRate > 0) {
      periodicPayment = (principal * periodRate * Math.pow(1 + periodRate, totalPeriods)) / (Math.pow(1 + periodRate, totalPeriods) - 1);
    } else {
      periodicPayment = principal / totalPeriods;
    }
  }

  const monthlyPaymentEquivalent = frequency === "monthly" 
    ? periodicPayment 
    : frequency === "quarterly" 
    ? periodicPayment / 3 
    : periodicPayment / 12;

  const totalPayment = periodicPayment * totalPeriods;
  const totalInterest = Math.max(0, totalPayment - principal);

  const interestPercentage = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;
  const principalPercentage = totalPayment > 0 ? (principal / totalPayment) * 100 : 0;

  // Build Amortization Schedule
  const schedule: AmortizationScheduleRow[] = [];
  let balance = principal;
  let accumulatedInterest = 0;

  for (let i = 1; i <= totalPeriods; i++) {
    const interestForPeriod = balance * periodRate;
    const principalForPeriod = Math.min(balance, periodicPayment - interestForPeriod);
    balance = Math.max(0, balance - principalForPeriod);
    accumulatedInterest += interestForPeriod;

    schedule.push({
      period: i,
      payment: periodicPayment,
      principalPaid: principalForPeriod,
      interestPaid: interestForPeriod,
      totalInterestPaidToDate: accumulatedInterest,
      remainingBalance: balance,
    });
  }

  return {
    principal,
    annualInterestRate: rateAnnual,
    totalTermMonths: totalMonths,
    paymentFrequency: frequency,
    periodicPayment,
    monthlyPaymentEquivalent,
    totalPayment,
    totalInterest,
    interestPercentage,
    principalPercentage,
    amortizationSchedule: schedule,
    assumptions: [
      `Loan Principal: ৳${principal.toLocaleString("en-IN")}`,
      `Annual Interest Rate: ${rateAnnual}%`,
      `Loan Duration: ${years} years ${extraMonths > 0 ? extraMonths + ' months' : ''}`,
      `Payment Schedule: ${frequency.toUpperCase()}`,
      `Assumes fixed rate with compounding per payment frequency.`,
    ],
  };
}
