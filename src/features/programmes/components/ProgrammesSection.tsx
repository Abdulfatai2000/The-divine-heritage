'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProgrammeEvent } from '@/features/programmes/types';
import { getUpcomingProgrammes, getPastProgrammes } from '@/data/programmes';
import { ProgramDetailModal } from './ProgramDetailModal';
import { ProgramApplicationModal } from './ProgramApplicationModal';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { cn } from '@/lib/utils';

interface ProgrammesSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  showAllTabs?: boolean;
  limitUpcoming?: number;
  featuredOnly?: boolean;
  className?: string;
}

const FORMAT_LABEL: Record<string, string> = {
  HYBRID: 'Hybrid',
  VIRTUAL: 'Online',
  IN_PERSON: 'In person',
};

export function ProgrammesSection({
  eyebrow = 'Formation & mentorship',
  title = 'Programmes in preparation',
  subtitle = 'Cohorts and masterclasses are being finalised with Mr Emmanuel. The outlines below show the shape of what is coming; dates, fees and registration will be confirmed before enrolment opens.',
  showAllTabs = true,
  limitUpcoming,
  featuredOnly = false,
  className = '',
}: ProgrammesSectionProps) {
  const [activeTab, setActiveTab] = useState<'UPCOMING' | 'PAST'>('UPCOMING');
  const [selectedProgram, setSelectedProgram] = useState<ProgrammeEvent | null>(null);
  const [applyingProgram, setApplyingProgram] = useState<ProgrammeEvent | null>(null);

  const rawUpcoming = getUpcomingProgrammes();
  const pastProgrammes = getPastProgrammes();
  const upcomingProgrammes = limitUpcoming ? rawUpcoming.slice(0, limitUpcoming) : rawUpcoming;
  const shown = featuredOnly ? upcomingProgrammes.slice(0, 1) : upcomingProgrammes;

  return (
    <div className={className}>
      <div className="flex flex-col gap-8 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-5 text-h2">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
        </div>

        {showAllTabs && (
          <div className="flex shrink-0 flex-wrap gap-2" role="group" aria-label="Programme archive">
            <button
              type="button"
              onClick={() => setActiveTab('UPCOMING')}
              aria-pressed={activeTab === 'UPCOMING'}
              className={cn(
                'filter-tab',
                activeTab === 'UPCOMING'
                  ? 'border-transparent bg-gradient-to-r from-primary to-gold text-primary-foreground shadow-glow'
                  : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground'
              )}
            >
              In preparation
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('PAST')}
              aria-pressed={activeTab === 'PAST'}
              className={cn(
                'filter-tab',
                activeTab === 'PAST'
                  ? 'border-transparent bg-gradient-to-r from-primary to-gold text-primary-foreground shadow-glow'
                  : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground'
              )}
            >
              Archive
            </button>
          </div>
        )}
      </div>

      {activeTab === 'UPCOMING' && (
        <div className="space-y-6">
          {shown.map((prog, i) => (
            <div key={prog.id} className="sticky" style={{ top: `${6.5 + i * 1.4}rem` }}>
             <ScrollReveal delayMs={i * 100} distance={20}>
              <article className="aurora rounded-[44px] group relative grid gap-6 overflow-hidden p-8 text-ink-foreground shadow-cinematic transition duration-300 hover:shadow-glow lg:grid-cols-12 lg:gap-8 lg:p-12">
                <span className="relative font-display text-5xl font-bold text-gold-soft lg:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="relative lg:col-span-6">
                  <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-gold-soft">
                    {prog.categoryLabel}
                    {prog.featured ? ' · Flagship outline' : ''}
                  </p>
                  <h3 className="mt-3 font-display text-3xl  leading-tight tracking-tight sm:text-4xl">
                    {prog.title}
                  </h3>
                  <p className="mt-3 text-lg font-medium leading-relaxed text-gold-soft">
                    {prog.theme}
                  </p>
                  <p className="mt-4 max-w-xl leading-relaxed text-ink-foreground/75">
                    {prog.summary}
                  </p>
                </div>
                <div className="relative lg:col-span-2">
                  <dl className="space-y-5">
                    <div>
                      <dt className="font-sans text-[0.62rem] font-bold uppercase tracking-[0.26em] text-gold-soft">
                        Format
                      </dt>
                      <dd className="mt-1.5 font-display text-lg ">
                        {FORMAT_LABEL[prog.format] ?? prog.format}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans text-[0.62rem] font-bold uppercase tracking-[0.26em] text-gold-soft">
                        Status
                      </dt>
                      <dd className="mt-1.5 font-display text-lg ">Being finalised</dd>
                    </div>
                  </dl>
                </div>
                <div className="relative flex flex-wrap items-start gap-3 lg:col-span-3 lg:flex-col lg:items-stretch">
                  <button
                    type="button"
                    onClick={() => setApplyingProgram(prog)}
                    className="btn btn-gold"
                  >
                    Register interest
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(prog)}
                    className="btn btn-line text-ink-foreground"
                  >
                    View outline
                  </button>
                </div>
              </article>
             </ScrollReveal>
            </div>
          ))}
          {shown.length === 0 && (
            <p className="rounded-[36px] border border-border/70 bg-card py-14 text-center text-lg text-muted-foreground">
              Programme outlines will be published here once confirmed.
            </p>
          )}
        </div>
      )}

      {activeTab === 'PAST' && (
        <div className="space-y-6">
          {pastProgrammes.length === 0 ? (
            <p className="rounded-[36px] border border-border/70 bg-card px-6 py-14 text-center text-lg text-muted-foreground">
              The archive is empty for now. Completed programmes will be recorded
              here, with their outcomes, once they have taken place.
            </p>
          ) : (
            pastProgrammes.map((prog, i) => (
              <article
                key={prog.id}
                className="lift rounded-[44px] grid gap-5 border border-primary/15 bg-card p-8 shadow-card lg:grid-cols-12 lg:gap-8 lg:p-10"
              >
                <span className="relative font-display text-5xl font-bold text-gold-soft lg:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="lg:col-span-7">
                  <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-gold-soft">
                    {prog.categoryLabel}
                  </p>
                  <h3 className="mt-3 font-display text-3xl  leading-tight tracking-tight">{prog.title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                    {prog.summary}
                  </p>
                </div>
                <div className="flex flex-wrap items-start gap-3 lg:col-span-4 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(prog)}
                    className="btn btn-line text-ink-foreground"
                  >
                    View outline
                  </button>
                  <Link href="/contact" className="btn btn-primary">
                    Enquire
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>
      )}

      <ProgramDetailModal
        programme={selectedProgram}
        isOpen={Boolean(selectedProgram)}
        onClose={() => setSelectedProgram(null)}
        onApply={(prog) => {
          setSelectedProgram(null);
          setApplyingProgram(prog);
        }}
      />
      <ProgramApplicationModal
        programme={applyingProgram}
        isOpen={Boolean(applyingProgram)}
        onClose={() => setApplyingProgram(null)}
      />
    </div>
  );
}
