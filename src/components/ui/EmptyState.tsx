import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from './Button';
import Link from 'next/link';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'aurora-light grid-overlay grid-overlay-light rounded-[44px] relative flex flex-col items-center justify-center overflow-hidden border border-primary/20 p-10 text-center sm:p-16 font-sans',
        className
      )}
      {...props}
    >
      {icon && (
        <div className="medallion relative z-[2] mb-6 h-14 w-14 items-center justify-center bg-gradient-to-br from-primary to-gold text-primary-foreground shadow-glow">
          {icon}
        </div>
      )}
      <h3 className="relative z-[2] font-display text-h3 text-foreground">
        {title}
      </h3>
      {description && (
        <p className="relative z-[2] mt-3 max-w-sm text-muted-foreground">
          {description}
        </p>
      )}
      {(actionLabel && (actionHref || onAction)) && (
        <div className="relative z-[2] mt-8">
          {actionHref ? (
            <Link href={actionHref}>
              <Button size="sm">{actionLabel}</Button>
            </Link>
          ) : (
            <Button size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

