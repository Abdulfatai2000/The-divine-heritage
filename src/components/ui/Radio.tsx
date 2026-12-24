import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface RadioOption {
  value: string;
  label: React.ReactNode;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  selectedValue?: string;
  onChange?: (value: string) => void;
  error?: string;
  label?: string;
  className?: string;
}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    { name, options, selectedValue, onChange, error, label, className },
    ref
  ) => {
    return (
      <div ref={ref} className={cn('space-y-2 font-sans', className)} role="radiogroup">
        {label && (
          <span className="block text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
            {label}
          </span>
        )}
        <div className="space-y-2">
          {options.map((option) => {
            const id = `${name}-${option.value}`;
            const isChecked = selectedValue === option.value;

            return (
              <label
                key={option.value}
                htmlFor={id}
                className={cn(
                  'flex min-h-[44px] items-center space-x-3 rounded-[28px] border border-border/70 bg-card p-4 cursor-pointer transition-colors duration-500 hover:border-gold/60',
                  isChecked && 'border-gold bg-gold/10',
                  option.disabled && 'cursor-not-allowed opacity-50'
                )}
              >
                <input
                  type="radio"
                  id={id}
                  name={name}
                  value={option.value}
                  checked={isChecked}
                  disabled={option.disabled}
                  onChange={() => onChange?.(option.value)}
                  className="h-4 w-4 border-input text-brass focus:ring-gold accent-[#0f5a43]"
                />
                <div className="text-sm">
                  <span className="font-medium text-foreground block">
                    {option.label}
                  </span>
                  {option.description && (
                    <span className="text-xs text-muted-foreground block mt-0.5">
                      {option.description}
                    </span>
                  )}
                </div>
              </label>
            );
          })}
        </div>
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';
