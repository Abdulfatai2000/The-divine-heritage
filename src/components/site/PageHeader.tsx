import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  description?: string;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  intro,
  description,
  className,
}: PageHeaderProps) {
  const text = intro || description;
  return (
    <section className={cn('border-b border-border', className)}>
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 rise">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.05] text-primary md:text-7xl font-serif">
          {title}
        </h1>
        {text && (
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            {text}
          </p>
        )}
      </div>
    </section>
  );
}
