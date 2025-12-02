import { NumericFormat } from 'react-number-format';
import { cn } from '@/lib/utils';

interface PercentageInputProps {
  id?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
  'aria-describedby'?: string;
}

export function PercentageInput({
  id,
  value,
  onChange,
  min = 0,
  max = 100,
  className,
  'aria-describedby': ariaDescribedBy,
}: PercentageInputProps) {
  return (
    <div className="relative">
      <NumericFormat
        id={id}
        value={value}
        onValueChange={(values) => {
          const newValue = values.floatValue ?? 0;
          if (newValue >= min && newValue <= max) {
            onChange(newValue);
          }
        }}
        decimalScale={3}
        allowNegative={false}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 pr-8 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        aria-describedby={ariaDescribedBy}
        inputMode="decimal"
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
        %
      </span>
    </div>
  );
}
