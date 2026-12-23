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
        'grain grain-light relative flex flex-col items-center justify-center overflow-hidden border border-border bg-card p-10 text-center sm:p-16 font-sans',
        className
      )}
      {...props}
    >
      {icon && (
        <div className="relative z-[2] mb-6 flex h-14 w-14 items-center justify-center border border-gold/50 text-brass">
          {icon}
        </div>
      )}
      <h3 className="relative z-[2] font-serif text-h3 font-medium text-foreground">
        {title}
      </h3>
      {description && (
        <p className="relative z-[2] mt-3 max-w-sm font-reading italic text-muted-foreground">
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

