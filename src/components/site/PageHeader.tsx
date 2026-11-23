import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  description?: string;
  className?: string;
}

export function PageHeader({ eyebrow, title, intro, description, className }: PageHeaderProps) {
  const text = intro || description;
  return (
    <section className={cn('border-b border-border bg-secondary', className)}>
      <div className="rise mx-auto max-w-7xl px-6 py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-6 max-w-4xl text-primary">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{text}</p>}
      </div>
    </section>
  );
}
