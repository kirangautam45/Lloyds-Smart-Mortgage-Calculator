import type { MortgageInputs } from '@/types/mortgage';

export const DEFAULT_INPUTS: MortgageInputs = {
  homePrice: 400000,
  downPayment: 80000,
  downPaymentPercent: 20,
  loanAmount: 320000,
  interestRate: 6.5,
  loanTermYears: 30,
  propertyTax: 4800,
  homeInsurance: 1800,
  pmiRate: 0.5,
  hoaFees: 0,
};

export const LOAN_TERMS = [10, 15, 20, 30] as const;

export const TOOLTIPS = {
  homePrice: 'The total purchase price of the property you want to buy.',
  downPayment: 'The amount you pay upfront. A higher down payment means a smaller loan and potentially no PMI.',
  interestRate: 'The annual interest rate on your mortgage. This affects your monthly payment significantly.',
  loanTerm: 'Shorter terms have higher monthly payments but less total interest paid.',
  propertyTax: 'Annual property taxes vary by location. Check with your local assessor for estimates.',
  homeInsurance: 'Annual homeowners insurance premium. Varies by coverage, location, and home value.',
  pmi: 'Private Mortgage Insurance is typically required when down payment is less than 20%.',
  hoaFees: 'Homeowners Association fees if applicable. Common in condos and planned communities.',
};

export const INPUT_LIMITS = {
  homePrice: { min: 0, max: 10000000 },
  downPayment: { min: 0, max: 10000000 },
  interestRate: { min: 0, max: 25 },
  propertyTax: { min: 0, max: 100000 },
  homeInsurance: { min: 0, max: 50000 },
  pmiRate: { min: 0, max: 5 },
  hoaFees: { min: 0, max: 50000 },
};

export const CHART_COLORS = {
  principalAndInterest: 'hsl(var(--chart-1))',
  propertyTax: 'hsl(var(--chart-2))',
  insurance: 'hsl(var(--chart-3))',
  pmi: 'hsl(var(--chart-4))',
  hoa: 'hsl(var(--chart-5))',
};
