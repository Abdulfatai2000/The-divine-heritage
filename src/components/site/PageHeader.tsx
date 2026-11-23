import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/Container';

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
      <Container size="wide" className="rise py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-6 max-w-4xl font-serif text-h1 text-primary text-balance">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lead leading-relaxed text-muted-foreground">{text}</p>}
      </Container>
    </section>
  );
}
