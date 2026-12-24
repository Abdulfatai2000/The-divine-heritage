import React from 'react';
import { cn } from '@/lib/utils';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'destructive';
}

export function Alert({
  variant = 'info',
  className,
  children,
  ...props
}: AlertProps) {
  const variants = {
    info: 'border-primary/40 bg-secondary/50 text-foreground',
    success:
      'border-gold/60 bg-gold/10 text-foreground',
    warning:
      'border-gold/60 bg-secondary/60 text-foreground',
    destructive:
      'border-destructive/20 bg-destructive/10 text-destructive dark:text-destructive-foreground',
  };

  return (
    <div
      role="alert"
      className={cn('rounded-[28px] relative w-full border p-5 text-sm font-sans shadow-card', variants[variant], className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function AlertTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h5
      className={cn('font-sans font-semibold text-sm tracking-tight mb-1 text-foreground', className)}
      {...props}
    >
      {children}
    </h5>
  );
}

export function AlertDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <div
      className={cn('text-sm leading-relaxed text-muted-foreground', className)}
      {...props}
    >
      {children}
    </div>
  );
}
