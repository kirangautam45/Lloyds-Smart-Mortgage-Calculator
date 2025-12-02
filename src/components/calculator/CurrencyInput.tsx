import { NumericFormat } from 'react-number-format';
import { cn } from '@/lib/utils';

interface CurrencyInputProps {
  id?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
  'aria-describedby'?: string;
}

export function CurrencyInput({
  id,
  value,
  onChange,
  min = 0,
  max = 10000000,
  className,
  'aria-describedby': ariaDescribedBy,
}: CurrencyInputProps) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
        £
      </span>
      <NumericFormat
        id={id}
        value={value}
        onValueChange={(values) => {
          const newValue = values.floatValue ?? 0;
          if (newValue >= min && newValue <= max) {
            onChange(newValue);
          }
        }}
        thousandSeparator=","
        decimalScale={0}
        allowNegative={false}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background pl-7 pr-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        aria-describedby={ariaDescribedBy}
        inputMode="numeric"
      />
    </div>
  );
}
