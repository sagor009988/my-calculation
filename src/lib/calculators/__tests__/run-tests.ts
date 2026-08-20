import { calculateBangladeshTax } from "../../tax/bangladesh/taxCalculator";
import { calculateSalary } from "../salary/salaryCalculator";
import { calculateLoan } from "../loan/loanCalculator";
import { calculateEMI } from "../emi/emiCalculator";
import { calculateSavings } from "../savings/savingsCalculator";
import { calculateInvestment } from "../investment/investmentCalculator";

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string) {
  if (condition) {
    console.log(`✓ PASS: ${testName}`);
    passCount++;
  } else {
    console.error(`✗ FAIL: ${testName}`);
    failCount++;
  }
}

console.log("--- RUNNING CALCULATION ENGINE UNIT TESTS ---\n");

// 1. Bangladesh Tax Tests
const taxResult1 = calculateBangladeshTax({ annualIncome: 300000 });
assert(taxResult1.taxableIncome === 300000, "Taxable income correct");
assert(taxResult1.netTaxLiability === 0, "Income below 350k threshold pays 0 tax");

const taxResult2 = calculateBangladeshTax({ annualIncome: 600000, taxPayerCategory: "general", locationZone: "dhakaChittagongCityCorporation" });
// Taxable = 600,000. Free = 350,000. Taxable in slab = 250,000. First 100k @ 5% = 5,000. Next 150k @ 10% = 15,000. Total = 20,000.
assert(taxResult2.grossTaxLiability === 20000, "BD Tax slab calculation for 600k income");
assert(taxResult2.netTaxLiability >= 5000, "BD Minimum tax applied");

// 2. Salary Calculator Tests
const salaryResult1 = calculateSalary({
  period: "monthly",
  mode: "simple",
  grossSalary: 50000,
});
assert(salaryResult1.grossMonthly === 50000, "Monthly gross salary matches");
assert(salaryResult1.grossAnnual === 600000, "Annual gross salary matches");
assert(salaryResult1.netSalaryMonthly < 50000, "Net salary less than gross after tax");

// 3. Loan Calculator Tests
const loanResult1 = calculateLoan({
  loanAmount: 500000,
  annualInterestRate: 8.5,
  loanTermYears: 5,
});
const emiRound = Math.round(loanResult1.periodicPayment);
assert(emiRound >= 10255 && emiRound <= 10259, `Monthly Loan EMI calculation correct (~৳10,257 - got ৳${emiRound})`);
assert(loanResult1.totalPayment > 500000, "Total loan payment exceeds principal");
assert(loanResult1.amortizationSchedule.length === 60, "60 periods for 5 year loan");

// 4. EMI Calculator Tests & Extra Payment Scenario
const emiResult1 = calculateEMI({
  loanAmount: 1000000,
  annualInterestRate: 9.0,
  loanTermMonths: 120,
  extraMonthlyPayment: 2000,
});
assert(emiResult1.monthlyEMI > 0, "EMI calculated");
assert(emiResult1.scenario !== undefined && emiResult1.scenario.monthsSaved > 0, "Scenario extra payment reduces loan duration");

// 5. Savings Calculator Tests
const savingsResult1 = calculateSavings({
  initialAmount: 10000,
  monthlyContribution: 5000,
  annualReturnRate: 8,
  durationYears: 5,
});
assert(savingsResult1.estimatedGrowth > 0, "Savings growth is positive");
assert(savingsResult1.yearlyBreakdown.length === 5, "5 year savings breakdown generated");

// 6. Investment Calculator Tests
const invResult1 = calculateInvestment({
  initialInvestment: 50000,
  monthlyInvestment: 10000,
  expectedAnnualReturn: 10,
  investmentDurationYears: 10,
});
assert(invResult1.estimatedFinalAmount > invResult1.principalInvested, "Investment return exceeds principal");

console.log(`\n--- TEST SUMMARY: ${passCount} PASSED, ${failCount} FAILED ---`);

if (failCount > 0) {
  process.exit(1);
}
