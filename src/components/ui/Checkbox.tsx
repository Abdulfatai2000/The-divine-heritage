import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  helperText?: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, helperText, error, id, ...props }, ref) => {
    const inputId = id || props.name;

    return (
      <div className="flex items-start space-x-3">
        <div className="flex h-5 items-center">
          <input
            id={inputId}
            ref={ref}
            type="checkbox"
            className={cn(
              'h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors accent-primary',
              error && 'border-destructive',
              className
            )}
            aria-invalid={Boolean(error)}
            {...props}
          />
        </div>
        {(label || helperText || error) && (
          <div className="text-sm">
            {label && (
              <label
                htmlFor={inputId}
                className="font-medium text-foreground cursor-pointer select-none"
              >
                {label}
              </label>
            )}
            {helperText && !error && (
              <p className="text-xs text-muted-foreground">{helperText}</p>
            )}
            {error && <p className="text-xs text-destructive">{error}</p>}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

