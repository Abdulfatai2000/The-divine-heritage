import React from 'react';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { ProgrammesSection } from '@/features/programmes/components/ProgrammesSection';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { MessageCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Programmes, Cohorts & Masterclasses — The Divine Heritage',
  description:
    'Executive leadership masterclasses, theological intensives, and transition cohorts convened by Mr Emmanuel.',
};

export default function ProgrammesPage() {
  return (
    <div className="font-sans">
      <PageHeader
        eyebrow="Formation & Stewardship"
        title={
          <>
            Programmes & <em className="text-gold italic font-serif">Mentorship</em>
          </>
        }
        intro="Intensive cohorts, theological masterclasses, and executive formations convened by Mr. Emmanuel to equip emerging and seasoned leaders with generational clarity."
      />

      <div className="section bg-background">
        <Container size="wide" className="space-y-20">
          {/* Master Programmes Component */}
          <ScrollReveal direction="up" distance={24}>
            <ProgrammesSection />
          </ScrollReveal>

          {/* Corporate & Institutional Consultations Banner */}
          <ScrollReveal direction="up" distance={28} delayMs={100}>
            <section className="rounded border border-gold/40 bg-ink p-8 sm:p-12 text-ink-foreground shadow-card">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="space-y-3 max-w-2xl">
                  <span className="eyebrow">Institutional Partnerships</span>
                  <h3 className="font-serif text-h2 text-ink-foreground">
                    Inquire for Bespoke Corporate or Ministerial Formations
                  </h3>
                  <p className="text-sm text-ink-foreground/80 leading-relaxed font-sans">
                    Mr. Emmanuel facilitates customized leadership retreats, board governance sessions, and transition masterclasses for corporate boards, universities, and church presbyteries globally.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <a
                    href="https://wa.me/2348031234567?text=Hello%20Mr%20Emmanuel%20Secretariat,%20our%20institution%20wishes%20to%20inquire%20about%20a%20bespoke%20executive%20formation%20engagement."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded bg-emerald-600 px-6 py-2.5 text-btn font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm uppercase tracking-[0.08em]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded border border-gold/60 px-6 py-2.5 text-btn font-semibold text-gold hover:bg-gold/10 transition-colors uppercase tracking-[0.08em]"
                  >
                    <span>Submit Speaking Invitation</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </section>
          </ScrollReveal>
        </Container>
      </div>
    </div>
  );
}
