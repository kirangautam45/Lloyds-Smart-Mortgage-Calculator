import { CurrencyInput } from './CurrencyInput';
import { PercentageInput } from './PercentageInput';
import { TooltipLabel } from './TooltipLabel';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { TOOLTIPS, LOAN_TERMS } from '@/lib/constants';
import type { MortgageInputs } from '@/types/mortgage';

interface CoreInputsProps {
  inputs: MortgageInputs;
  onUpdate: (field: keyof MortgageInputs, value: number) => void;
}

export function CoreInputs({ inputs, onUpdate }: CoreInputsProps) {
  return (
    <div className="space-y-6">
      {/* Home Price */}
      <div className="space-y-2">
        <TooltipLabel
          label="Home Price"
          tooltip={TOOLTIPS.homePrice}
          htmlFor="home-price"
        />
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
          className="mt-2"
          aria-label="Adjust home price"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>£50,000</span>
          <span>£2,000,000</span>
        </div>
      </div>

      {/* Down Payment */}
      <div className="space-y-2">
        <TooltipLabel
          label="Down Payment"
          tooltip={TOOLTIPS.downPayment}
          htmlFor="down-payment"
        />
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
          <div className="w-24">
            <PercentageInput
              value={inputs.downPaymentPercent}
              onChange={(percent) => onUpdate('downPaymentPercent', percent)}
              min={0}
              max={100}
            />
          </div>
        </div>
        {inputs.downPaymentPercent < 20 && (
          <p className="text-sm text-amber-600" role="alert">
            Down payment below 20% typically requires PMI
          </p>
        )}
      </div>

      {/* Interest Rate */}
      <div className="space-y-2">
        <TooltipLabel
          label="Interest Rate"
          tooltip={TOOLTIPS.interestRate}
          htmlFor="interest-rate"
        />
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
          className="mt-2"
          aria-label="Adjust interest rate"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0%</span>
          <span>15%</span>
        </div>
      </div>

      {/* Loan Term */}
      <div className="space-y-2">
        <TooltipLabel
          label="Loan Term"
          tooltip={TOOLTIPS.loanTerm}
          htmlFor="loan-term"
        />
        <div className="flex gap-2" role="radiogroup" aria-label="Loan term options">
          {LOAN_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              role="radio"
              aria-checked={inputs.loanTermYears === term}
              onClick={() => onUpdate('loanTermYears', term)}
              className={cn(
                "flex-1 py-2 px-4 rounded-md border text-sm font-medium transition-colors",
                inputs.loanTermYears === term
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background hover:bg-muted border-input"
              )}
            >
              {term} years
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
