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
    info: 'border-border bg-muted/30 text-foreground',
    success:
      'border-emerald-500/20 bg-emerald-500/10 text-emerald-950 dark:text-emerald-200',
    warning:
      'border-amber-500/20 bg-amber-500/10 text-amber-950 dark:text-amber-200',
    destructive:
      'border-destructive/20 bg-destructive/10 text-destructive dark:text-destructive-foreground',
  };

  return (
    <div
      role="alert"
      className={cn('relative w-full rounded border p-4 text-sm font-sans', variants[variant], className)}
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
