import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  description?: string;
  className?: string;
}

export function PageHeader({ eyebrow, title, intro, description, className }: PageHeaderProps) {
  const text = intro ?? description;
  return (
    <section className={cn('aurora inset-panel relative mt-3 text-ink-foreground shadow-cinematic', className)}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-[24rem] w-[24rem] rounded-full bg-gold/15 blur-3xl" />
      <Container size="wide" className="rise relative z-[2] py-20 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-7 max-w-4xl font-display text-h1 text-ink-foreground">{title}</h1>
        {text && <p className="mt-7 max-w-2xl text-lead leading-relaxed text-ink-foreground/80">{text}</p>}
        <div aria-hidden="true" className="mt-10 h-px w-56 bg-gradient-to-r from-gold-soft via-gold/60 to-transparent" />
      </Container>
    </section>
  );
}
