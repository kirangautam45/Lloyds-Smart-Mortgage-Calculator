import { CurrencyInput } from './CurrencyInput';
import { PercentageInput } from './PercentageInput';
import { TooltipLabel } from './TooltipLabel';
import { TOOLTIPS } from '@/lib/constants';
import type { MortgageInputs } from '@/types/mortgage';

interface AdditionalCostsProps {
  inputs: MortgageInputs;
  onUpdate: (field: keyof MortgageInputs, value: number) => void;
}

export function AdditionalCosts({ inputs, onUpdate }: AdditionalCostsProps) {
  return (
    <div className="space-y-6 pt-4 border-t">
      {/* Property Tax */}
      <div className="space-y-2">
        <TooltipLabel
          label="Annual Property Tax"
          tooltip={TOOLTIPS.propertyTax}
          htmlFor="property-tax"
        />
        <CurrencyInput
          id="property-tax"
          value={inputs.propertyTax}
          onChange={(value) => onUpdate('propertyTax', value)}
          min={0}
          max={100000}
        />
        <p className="text-xs text-muted-foreground">
          Monthly: £{(inputs.propertyTax / 12).toFixed(0)}
        </p>
      </div>

      {/* Home Insurance */}
      <div className="space-y-2">
        <TooltipLabel
          label="Annual Home Insurance"
          tooltip={TOOLTIPS.homeInsurance}
          htmlFor="home-insurance"
        />
        <CurrencyInput
          id="home-insurance"
          value={inputs.homeInsurance}
          onChange={(value) => onUpdate('homeInsurance', value)}
          min={0}
          max={50000}
        />
        <p className="text-xs text-muted-foreground">
          Monthly: £{(inputs.homeInsurance / 12).toFixed(0)}
        </p>
      </div>

      {/* PMI Rate */}
      <div className="space-y-2">
        <TooltipLabel
          label="PMI Rate"
          tooltip={TOOLTIPS.pmi}
          htmlFor="pmi-rate"
        />
        <PercentageInput
          id="pmi-rate"
          value={inputs.pmiRate}
          onChange={(value) => onUpdate('pmiRate', value)}
          min={0}
          max={5}
        />
        {inputs.downPaymentPercent >= 20 && (
          <p className="text-sm text-green-600">
            PMI not required (20%+ down payment)
          </p>
        )}
      </div>

      {/* HOA Fees */}
      <div className="space-y-2">
        <TooltipLabel
          label="Annual HOA Fees"
          tooltip={TOOLTIPS.hoaFees}
          htmlFor="hoa-fees"
        />
        <CurrencyInput
          id="hoa-fees"
          value={inputs.hoaFees}
          onChange={(value) => onUpdate('hoaFees', value)}
          min={0}
          max={50000}
        />
        <p className="text-xs text-muted-foreground">
          Monthly: £{(inputs.hoaFees / 12).toFixed(0)}
        </p>
      </div>
    </div>
  );
}
