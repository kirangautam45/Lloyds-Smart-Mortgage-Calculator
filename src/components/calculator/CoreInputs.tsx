import { useMemo } from 'react';
import { CurrencyInput } from './CurrencyInput';
import { PercentageInput } from './PercentageInput';
import { TooltipLabel } from './TooltipLabel';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { TOOLTIPS, LOAN_TERMS } from '@/lib/constants';
import { calculateMonthlyPrincipalAndInterest, formatCurrency } from '@/lib/calculations';
import type { MortgageInputs } from '@/types/mortgage';
import { Home, Wallet, Percent, Clock, Check } from 'lucide-react';

interface CoreInputsProps {
  inputs: MortgageInputs;
  onUpdate: (field: keyof MortgageInputs, value: number) => void;
}

export function CoreInputs({ inputs, onUpdate }: CoreInputsProps) {
  const loanAmount = inputs.homePrice - inputs.downPayment;

  // Calculate monthly payment for each term option
  const termOptions = useMemo(() => {
    return LOAN_TERMS.map((term) => {
      const monthlyPayment = calculateMonthlyPrincipalAndInterest(
        loanAmount,
        inputs.interestRate,
        term
      );
      const totalPayment = monthlyPayment * term * 12;
      const totalInterest = totalPayment - loanAmount;

      return {
        term,
        monthlyPayment,
        totalInterest,
      };
    });
  }, [loanAmount, inputs.interestRate]);

  return (
    <div className="space-y-8">
      {/* Home Price */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Home className="w-4 h-4 text-primary" />
          </div>
          <TooltipLabel
            label="Home Price"
            tooltip={TOOLTIPS.homePrice}
            htmlFor="home-price"
          />
        </div>
        <CurrencyInput
          id="home-price"
          value={inputs.homePrice}
          onChange={(value) => onUpdate('homePrice', value)}
          min={0}
          max={10000000}
          aria-describedby="home-price-description"
        />
        <Slider
          value={[inputs.homePrice]}
          onValueChange={([value]) => onUpdate('homePrice', value)}
          min={50000}
          max={2000000}
          step={5000}
          className="mt-3 slider-enhanced"
          aria-label="Adjust home price"
        />
        <div className="flex justify-between text-xs text-muted-foreground font-medium">
          <span>£50,000</span>
          <span>£2,000,000</span>
        </div>
      </div>

      {/* Down Payment */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Wallet className="w-4 h-4 text-primary" />
          </div>
          <TooltipLabel
            label="Down Payment"
            tooltip={TOOLTIPS.downPayment}
            htmlFor="down-payment"
          />
        </div>
        <div className="flex gap-3">
          <div className="flex-1">
            <CurrencyInput
              id="down-payment"
              value={inputs.downPayment}
              onChange={(value) => onUpdate('downPayment', value)}
              min={0}
              max={inputs.homePrice}
            />
          </div>
          <div className="w-28">
            <PercentageInput
              value={inputs.downPaymentPercent}
              onChange={(percent) => onUpdate('downPaymentPercent', percent)}
              min={0}
              max={100}
            />
          </div>
        </div>
        {inputs.downPaymentPercent < 20 && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <p className="text-sm text-amber-700 dark:text-amber-400" role="alert">
              Down payment below 20% typically requires PMI
            </p>
          </div>
        )}
      </div>

      {/* Interest Rate */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Percent className="w-4 h-4 text-primary" />
          </div>
          <TooltipLabel
            label="Interest Rate"
            tooltip={TOOLTIPS.interestRate}
            htmlFor="interest-rate"
          />
        </div>
        <PercentageInput
          id="interest-rate"
          value={inputs.interestRate}
          onChange={(value) => onUpdate('interestRate', value)}
          min={0}
          max={20}
        />
        <Slider
          value={[inputs.interestRate]}
          onValueChange={([value]) => onUpdate('interestRate', value)}
          min={0}
          max={15}
          step={0.125}
          className="mt-3 slider-enhanced"
          aria-label="Adjust interest rate"
        />
        <div className="flex justify-between text-xs text-muted-foreground font-medium">
          <span>0%</span>
          <span>15%</span>
        </div>
      </div>

      {/* Loan Term */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Clock className="w-4 h-4 text-primary" />
          </div>
          <TooltipLabel
            label="Loan Term"
            tooltip={TOOLTIPS.loanTerm}
            htmlFor="loan-term"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" role="radiogroup" aria-label="Loan term options">
          {termOptions.map(({ term, monthlyPayment, totalInterest }) => (
            <button
              key={term}
              type="button"
              role="radio"
              aria-checked={inputs.loanTermYears === term}
              onClick={() => onUpdate('loanTermYears', term)}
              className={cn(
                "term-button-enhanced relative py-4 px-3 rounded-xl border text-left transition-all group",
                inputs.loanTermYears === term
                  ? "active border-primary bg-primary text-primary-foreground shadow-lg"
                  : "bg-background hover:bg-muted border-input hover:border-primary/50"
              )}
            >
              {inputs.loanTermYears === term && (
                <div className="absolute top-2 right-2">
                  <Check className="w-4 h-4" />
                </div>
              )}
              <div className="space-y-1">
                <div className="text-lg font-bold">{term} yr</div>
                <div className={cn(
                  "text-xs font-medium",
                  inputs.loanTermYears === term ? "text-primary-foreground/80" : "text-muted-foreground"
                )}>
                  {formatCurrency(Math.round(monthlyPayment))}/mo
                </div>
                <div className={cn(
                  "text-[10px]",
                  inputs.loanTermYears === term ? "text-primary-foreground/60" : "text-muted-foreground/70"
                )}>
                  {formatCurrency(Math.round(totalInterest))} interest
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
