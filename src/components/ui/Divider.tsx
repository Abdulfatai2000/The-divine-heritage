import React from 'react';
import { cn } from '@/lib/utils';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'subtle' | 'gold' | 'bold';
  orientation?: 'horizontal' | 'vertical';
  label?: string;
}

export function Divider({
  variant = 'subtle',
  orientation = 'horizontal',
  label,
  className,
  ...props
}: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div
        className={cn(
          'inline-block h-full min-h-[1em] w-[1px] self-stretch',
          variant === 'subtle' && 'bg-border',
          variant === 'gold' && 'bg-primary/40',
          variant === 'bold' && 'bg-foreground/20',
          className
        )}
        role="separator"
        aria-orientation="vertical"
        {...props}
      />
    );
  }

  if (label) {
    return (
      <div
        className={cn('relative flex items-center py-4', className)}
        role="separator"
        aria-label={label}
        {...props}
      >
        <div className="flex-grow border-t border-border" />
        <span className="mx-4 flex-shrink text-xs font-serif tracking-widest text-muted-foreground uppercase">
          {label}
        </span>
        <div className="flex-grow border-t border-border" />
      </div>
    );
  }

  return (
    <hr
      className={cn(
        'w-full border-0 border-t my-6',
        variant === 'subtle' && 'border-border',
        variant === 'gold' && 'border-primary/40',
        variant === 'bold' && 'border-foreground/20',
        className
      )}
      {...props}
    />
  );
}

