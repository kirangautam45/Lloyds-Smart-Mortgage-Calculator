import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatCurrency, formatCurrencyPrecise } from '@/lib/calculations';
import type { MonthlyPayment, MortgageSummary } from '@/types/mortgage';
import { format } from 'date-fns';

interface PaymentSummaryProps {
  monthlyPayment: MonthlyPayment;
  summary: MortgageSummary;
  loanAmount: number;
}

export function PaymentSummary({ monthlyPayment, summary, loanAmount }: PaymentSummaryProps) {
  return (
    <Card className="bg-primary text-primary-foreground">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-normal opacity-90">
          Monthly Payment
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold mb-6" aria-live="polite">
          {formatCurrencyPrecise(monthlyPayment.total)}
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="opacity-80">Principal & Interest</span>
            <span>{formatCurrencyPrecise(monthlyPayment.principal + monthlyPayment.interest)}</span>
          </div>
          {monthlyPayment.propertyTax > 0 && (
            <div className="flex justify-between">
              <span className="opacity-80">Property Tax</span>
              <span>{formatCurrencyPrecise(monthlyPayment.propertyTax)}</span>
            </div>
          )}
          {monthlyPayment.homeInsurance > 0 && (
            <div className="flex justify-between">
              <span className="opacity-80">Home Insurance</span>
              <span>{formatCurrencyPrecise(monthlyPayment.homeInsurance)}</span>
            </div>
          )}
          {monthlyPayment.pmi > 0 && (
            <div className="flex justify-between">
              <span className="opacity-80">PMI</span>
              <span>{formatCurrencyPrecise(monthlyPayment.pmi)}</span>
            </div>
          )}
          {monthlyPayment.hoaFees > 0 && (
            <div className="flex justify-between">
              <span className="opacity-80">HOA Fees</span>
              <span>{formatCurrencyPrecise(monthlyPayment.hoaFees)}</span>
            </div>
          )}
        </div>

        <Separator className="my-4 bg-primary-foreground/20" />

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="opacity-80">Loan Amount</span>
            <span>{formatCurrency(loanAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-80">Total Interest</span>
            <span>{formatCurrency(summary.totalInterest)}</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-80">Total Cost</span>
            <span>{formatCurrency(summary.totalPayment)}</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-80">Payoff Date</span>
            <span>{format(summary.payoffDate, 'MMM yyyy')}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
