import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency, formatCurrencyPrecise } from '@/lib/calculations';
import type { MonthlyPayment, MortgageSummary } from '@/types/mortgage';
import { format } from 'date-fns';
import { TrendingUp, Calendar, Banknote, Percent } from 'lucide-react';

interface PaymentSummaryProps {
  monthlyPayment: MonthlyPayment;
  summary: MortgageSummary;
  loanAmount: number;
}

export function PaymentSummary({ monthlyPayment, summary, loanAmount }: PaymentSummaryProps) {
  return (
    <Card className="summary-card text-white border-0 overflow-hidden">
      <CardContent className="p-6">
        {/* Header with monthly payment */}
        <div className="text-center mb-6">
          <p className="text-sm font-medium text-white/70 uppercase tracking-wider mb-2">
            Monthly Payment
          </p>
          <div
            className="text-5xl font-bold number-display tracking-tight"
            aria-live="polite"
          >
            {formatCurrencyPrecise(monthlyPayment.total)}
          </div>
        </div>

        {/* Payment breakdown */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/10 backdrop-blur-sm">
            <span className="text-white/80 text-sm">Principal & Interest</span>
            <span className="font-semibold">{formatCurrencyPrecise(monthlyPayment.principal + monthlyPayment.interest)}</span>
          </div>
          {monthlyPayment.propertyTax > 0 && (
            <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/10 backdrop-blur-sm">
              <span className="text-white/80 text-sm">Property Tax</span>
              <span className="font-semibold">{formatCurrencyPrecise(monthlyPayment.propertyTax)}</span>
            </div>
          )}
          {monthlyPayment.homeInsurance > 0 && (
            <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/10 backdrop-blur-sm">
              <span className="text-white/80 text-sm">Home Insurance</span>
              <span className="font-semibold">{formatCurrencyPrecise(monthlyPayment.homeInsurance)}</span>
            </div>
          )}
          {monthlyPayment.pmi > 0 && (
            <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/10 backdrop-blur-sm">
              <span className="text-white/80 text-sm">PMI</span>
              <span className="font-semibold">{formatCurrencyPrecise(monthlyPayment.pmi)}</span>
            </div>
          )}
          {monthlyPayment.hoaFees > 0 && (
            <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/10 backdrop-blur-sm">
              <span className="text-white/80 text-sm">HOA Fees</span>
              <span className="font-semibold">{formatCurrencyPrecise(monthlyPayment.hoaFees)}</span>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="divider-gradient my-5" />

        {/* Summary stats grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Banknote className="w-4 h-4 text-white/70" />
              <span className="text-xs text-white/70 uppercase tracking-wide">Loan</span>
            </div>
            <span className="font-bold text-lg">{formatCurrency(loanAmount)}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Percent className="w-4 h-4 text-white/70" />
              <span className="text-xs text-white/70 uppercase tracking-wide">Interest</span>
            </div>
            <span className="font-bold text-lg">{formatCurrency(summary.totalInterest)}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-white/70" />
              <span className="text-xs text-white/70 uppercase tracking-wide">Total Cost</span>
            </div>
            <span className="font-bold text-lg">{formatCurrency(summary.totalPayment)}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-white/70" />
              <span className="text-xs text-white/70 uppercase tracking-wide">Payoff</span>
            </div>
            <span className="font-bold text-lg">{format(summary.payoffDate, 'MMM yyyy')}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
