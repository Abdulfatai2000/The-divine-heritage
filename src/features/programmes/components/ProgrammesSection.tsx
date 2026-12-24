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
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((prog, i) => (
            <ScrollReveal key={prog.id} delayMs={(i % 3) * 110} distance={24}>
              <article className="group img-frame relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[44px] text-ink-foreground shadow-cinematic transition duration-500 hover:-translate-y-1.5 hover:shadow-glow">
                {prog.flyerImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={prog.flyerImage}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="img-fade absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                ) : null}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#041a13] via-[#06231b]/72 to-transparent" />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-6">
                  <span className="caption-chip">
                    {String(i + 1).padStart(2, '0')} · {prog.categoryLabel}
                  </span>
                  <span className="rounded-full bg-gradient-to-r from-gold-soft to-gold px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink">
                    {FORMAT_LABEL[prog.format] ?? prog.format}
                  </span>
                </div>
                <div className="relative p-7 sm:p-8">
                  {prog.featured ? (
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.26em] text-gold-soft">Flagship outline</p>
                  ) : null}
                  <h3 className="mt-2 font-display text-3xl leading-tight tracking-tight">{prog.title}</h3>
                  <p className="mt-2 text-base font-medium leading-relaxed text-gold-soft">{prog.theme}</p>
                  <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-ink-foreground/85">{prog.summary}</p>
                  <p className="mt-4 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-ink-foreground/70">
                    Status · Being finalised
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button type="button" onClick={() => setApplyingProgram(prog)} className="btn btn-gold">
                      Register interest
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(prog)}
                      className="btn border border-gold-soft/50 bg-white/10 text-ink-foreground backdrop-blur-md hover:bg-white/20"
                    >
                      View outline
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
          {shown.length === 0 && (
            <p className="rounded-[36px] border border-border/70 bg-card py-14 text-center text-lg text-muted-foreground sm:col-span-2 xl:col-span-3">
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
                <span className="relative font-display text-5xl font-bold text-brass lg:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="lg:col-span-7">
                  <p className="font-sans text-[0.68rem] font-bold uppercase tracking-[0.26em] text-brass">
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
