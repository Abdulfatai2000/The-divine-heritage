import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'text' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'btn-component rounded-full inline-flex items-center justify-center gap-2.5 font-sans font-bold uppercase tracking-[0.1em] transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer';

    const variants = {
      primary:
        'bg-gradient-to-r from-primary to-gold text-primary-foreground shadow-glow hover:brightness-110 active:opacity-95',
      secondary:
        'bg-secondary text-secondary-foreground hover:bg-muted active:opacity-90 border border-primary/20',
      outline:
        'border border-primary/40 bg-transparent hover:bg-primary hover:text-white text-foreground',
      ghost: 'bg-transparent hover:bg-secondary text-foreground',
      text: 'bg-transparent hover:text-primary text-foreground underline-offset-4 hover:underline p-0 h-auto min-h-0 lowercase tracking-normal font-normal',
      destructive:
        'bg-destructive text-destructive-foreground hover:bg-destructive/90',
    };

    const sizes = {
      sm: 'min-h-[44px] h-11 px-4 text-[0.8125rem]',
      md: 'min-h-[44px] h-11 px-6 py-2.5 text-[0.8125rem]',
      lg: 'min-h-[48px] h-12 px-8 py-3 text-[0.875rem]',
    };

    const sizeClass = variant === 'text' ? '' : sizes[size];

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        className={cn(baseStyles, variants[variant], sizeClass, className)}
        {...props}
      >
        {isLoading ? (
          <span
            className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            aria-hidden="true"
          />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
