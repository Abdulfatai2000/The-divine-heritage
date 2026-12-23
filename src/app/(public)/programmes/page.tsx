import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { ProgrammesSection } from '@/features/programmes/components/ProgrammesSection';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata = {
  title: 'Programmes & Mentorship — The Divine Heritage',
  description:
    'Leadership masterclasses, intensives and mentorship cohorts being prepared by Mr Emmanuel.',
};

export default function ProgrammesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Formation & mentorship"
        title={
          <>
            Programmes &amp; <span className="text-gradient">mentorship</span>
          </>
        }
        intro="Cohorts and masterclasses in preparation — outlined here, and confirmed in their proper season."
      />

      <section className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
        <Container size="wide" className="relative z-[2] space-y-20 py-16 md:py-24">
          <ScrollReveal distance={24}>
            <ProgrammesSection />
          </ScrollReveal>

          <ScrollReveal distance={26}>
            <section className="aurora grid-overlay clip-corner relative overflow-hidden text-ink-foreground shadow-editorial">
              <div className="relative z-[2] grid lg:grid-cols-12">
                <div className="relative min-h-[14rem] lg:col-span-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/general/heritage-study-bg.jpg"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-50"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-primary/30 to-ink/85"
                  />
                </div>
                <div className="p-8 sm:p-12 lg:col-span-8">
                  <p className="eyebrow">Invitations</p>
                  <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl">
                    Invite Mr Emmanuel to teach or speak
                  </h2>
                  <p className="mt-4 max-w-xl leading-relaxed text-ink-foreground/75">
                    For a bespoke session for your church, school, organisation
                    or board, send an enquiry with a little about your audience
                    and the occasion. Availability and details will be confirmed
                    in reply.
                  </p>
                  <Link href="/contact" className="btn btn-gold mt-8">
                    Send an enquiry
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </section>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
