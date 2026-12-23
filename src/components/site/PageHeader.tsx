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
    <section className={cn('aurora grid-overlay relative overflow-hidden text-ink-foreground', className)}>
      <div aria-hidden="true" className="aurora-orb pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-gold/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-[22rem] w-[22rem] rounded-full bg-primary/40 blur-3xl" />
      <span aria-hidden="true" className="watermark absolute -right-4 bottom-0 hidden select-none text-[11rem] uppercase lg:block">
        DH
      </span>
      <Container size="wide" className="rise relative z-[2] py-20 md:py-28">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-7 max-w-4xl font-display text-h1 font-bold uppercase text-ink-foreground">{title}</h1>
        {text && <p className="mt-7 max-w-2xl text-lead leading-relaxed text-ink-foreground/80">{text}</p>}
        <div aria-hidden="true" className="mt-10 h-1 w-40 bg-gradient-to-r from-gold-soft via-gold to-primary" />
      </Container>
    </section>
  );
}
