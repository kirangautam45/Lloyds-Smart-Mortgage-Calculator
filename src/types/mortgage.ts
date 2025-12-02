export interface MortgageInputs {
  homePrice: number;
  downPayment: number;
  downPaymentPercent: number;
  loanAmount: number;
  interestRate: number;
  loanTermYears: number;
  propertyTax: number;
  homeInsurance: number;
  pmiRate: number;
  hoaFees: number;
}

export interface MonthlyPayment {
  principal: number;
  interest: number;
  propertyTax: number;
  homeInsurance: number;
  pmi: number;
  hoaFees: number;
  total: number;
}

export interface AmortizationEntry {
  paymentNumber: number;
  date: Date;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
  totalInterestPaid: number;
  totalPrincipalPaid: number;
}

export interface MortgageSummary {
  monthlyPayment: MonthlyPayment;
  totalPayment: number;
  totalInterest: number;
  totalPrincipal: number;
  payoffDate: Date;
  loanToValueRatio: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  fill: string;
}
