import { useState, useMemo, useCallback } from 'react';
import {
  calculateMonthlyPrincipalAndInterest,
  calculatePMI,
  generateAmortizationSchedule,
} from '@/lib/calculations';
import type { MortgageInputs, MonthlyPayment, MortgageSummary, AmortizationEntry } from '@/types/mortgage';

export function useMortgageCalculator(initialInputs: MortgageInputs) {
  const [inputs, setInputs] = useState<MortgageInputs>(initialInputs);

  const updateInput = useCallback((
    field: keyof MortgageInputs,
    value: number
  ) => {
    setInputs(prev => {
      const updated = { ...prev, [field]: value };

      // Sync down payment amount/percentage
      if (field === 'homePrice') {
        updated.downPayment = updated.homePrice * (prev.downPaymentPercent / 100);
        updated.loanAmount = updated.homePrice - updated.downPayment;
      }
      if (field === 'downPayment') {
        updated.downPaymentPercent = prev.homePrice > 0 ? (value / prev.homePrice) * 100 : 0;
        updated.loanAmount = prev.homePrice - value;
      }
      if (field === 'downPaymentPercent') {
        updated.downPayment = prev.homePrice * (value / 100);
        updated.loanAmount = prev.homePrice - updated.downPayment;
      }

      return updated;
    });
  }, []);

  const loanAmount = useMemo(() => {
    return inputs.homePrice - inputs.downPayment;
  }, [inputs.homePrice, inputs.downPayment]);

  const monthlyPayment = useMemo<MonthlyPayment>(() => {
    const pi = calculateMonthlyPrincipalAndInterest(
      loanAmount,
      inputs.interestRate,
      inputs.loanTermYears
    );

    // Split P&I for display (approximation for first payment)
    const monthlyRate = inputs.interestRate / 100 / 12;
    const interest = loanAmount * monthlyRate;
    const principal = pi - interest;

    const propertyTax = inputs.propertyTax / 12;
    const homeInsurance = inputs.homeInsurance / 12;
    const pmi = calculatePMI(loanAmount, inputs.homePrice, inputs.pmiRate);
    const hoaFees = inputs.hoaFees / 12;

    return {
      principal: Math.max(0, principal),
      interest: Math.max(0, interest),
      propertyTax,
      homeInsurance,
      pmi,
      hoaFees,
      total: pi + propertyTax + homeInsurance + pmi + hoaFees,
    };
  }, [inputs, loanAmount]);

  const amortizationSchedule = useMemo<AmortizationEntry[]>(() => {
    return generateAmortizationSchedule(
      loanAmount,
      inputs.interestRate,
      inputs.loanTermYears
    );
  }, [loanAmount, inputs.interestRate, inputs.loanTermYears]);

  const summary = useMemo<MortgageSummary>(() => {
    const lastEntry = amortizationSchedule[amortizationSchedule.length - 1];

    return {
      monthlyPayment,
      totalPayment: monthlyPayment.total * inputs.loanTermYears * 12,
      totalInterest: lastEntry?.totalInterestPaid ?? 0,
      totalPrincipal: lastEntry?.totalPrincipalPaid ?? 0,
      payoffDate: lastEntry?.date ?? new Date(),
      loanToValueRatio: inputs.homePrice > 0 ? loanAmount / inputs.homePrice : 0,
    };
  }, [amortizationSchedule, monthlyPayment, inputs.loanTermYears, inputs.homePrice, loanAmount]);

  return {
    inputs,
    updateInput,
    loanAmount,
    monthlyPayment,
    summary,
    amortizationSchedule,
  };
}
