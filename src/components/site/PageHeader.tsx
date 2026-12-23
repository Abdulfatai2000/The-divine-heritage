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
    <section className={cn('grain relative overflow-hidden border-b border-gold/25 bg-ink text-ink-foreground', className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.16]"
        style={{ backgroundImage: "url('/images/general/heritage-study-bg.jpg')" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/55" />
      <Container size="wide" className="rise relative z-[2] py-20 md:py-28">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-7 max-w-4xl font-serif text-h1 text-ink-foreground text-balance">{title}</h1>
        {text && <p className="mt-7 max-w-2xl text-lead leading-relaxed text-ink-foreground/75">{text}</p>}
      </Container>
    </section>
  );
}
