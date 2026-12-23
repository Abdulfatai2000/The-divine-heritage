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
      <div className="flex flex-col gap-8 border-b border-border pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-5 text-h2">{title}</h2>
          <p className="mt-5 font-reading text-lg italic leading-relaxed text-muted-foreground">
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
                  ? 'border-primary bg-primary text-primary-foreground'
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
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground'
              )}
            >
              Archive
            </button>
          </div>
        )}
      </div>

      {activeTab === 'UPCOMING' && (
        <div className="border-b border-border">
          {shown.map((prog, i) => (
            <ScrollReveal key={prog.id} delayMs={i * 100} distance={20}>
              <article className="group grid gap-6 border-t border-border py-11 transition-colors duration-700 hover:bg-card/60 lg:grid-cols-12 lg:gap-8 lg:px-5">
                <span className="font-serif text-xl italic text-brass lg:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="lg:col-span-6">
                  <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-brass">
                    {prog.categoryLabel}
                    {prog.featured ? ' · Flagship outline' : ''}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
                    {prog.title}
                  </h3>
                  <p className="mt-3 font-reading text-lg italic leading-relaxed text-foreground/80">
                    {prog.theme}
                  </p>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                    {prog.summary}
                  </p>
                </div>
                <div className="lg:col-span-2">
                  <dl className="space-y-5">
                    <div>
                      <dt className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-brass">
                        Format
                      </dt>
                      <dd className="mt-1.5 font-serif text-lg">
                        {FORMAT_LABEL[prog.format] ?? prog.format}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-brass">
                        Status
                      </dt>
                      <dd className="mt-1.5 font-serif text-lg italic">Being finalised</dd>
                    </div>
                  </dl>
                </div>
                <div className="flex flex-wrap items-start gap-3 lg:col-span-3 lg:flex-col lg:items-stretch">
                  <button
                    type="button"
                    onClick={() => setApplyingProgram(prog)}
                    className="btn btn-ink"
                  >
                    Register interest
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(prog)}
                    className="btn btn-line"
                  >
                    View outline
                  </button>
                </div>
              </article>
            </ScrollReveal>
          ))}
          {shown.length === 0 && (
            <p className="border-t border-border py-14 text-center font-reading text-lg italic text-muted-foreground">
              Programme outlines will be published here once confirmed.
            </p>
          )}
        </div>
      )}

      {activeTab === 'PAST' && (
        <div className="border-b border-border">
          {pastProgrammes.length === 0 ? (
            <p className="border-t border-border py-14 text-center font-reading text-lg italic text-muted-foreground">
              The archive is empty for now. Completed programmes will be recorded
              here, with their outcomes, once they have taken place.
            </p>
          ) : (
            pastProgrammes.map((prog, i) => (
              <article
                key={prog.id}
                className="grid gap-5 border-t border-border py-10 lg:grid-cols-12 lg:gap-8 lg:px-5"
              >
                <span className="font-serif text-xl italic text-brass lg:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="lg:col-span-7">
                  <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-brass">
                    {prog.categoryLabel}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl leading-tight">{prog.title}</h3>
                  <p className="mt-3 max-w-xl font-reading italic leading-relaxed text-muted-foreground">
                    {prog.summary}
                  </p>
                </div>
                <div className="flex flex-wrap items-start gap-3 lg:col-span-4 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(prog)}
                    className="btn btn-line"
                  >
                    View outline
                  </button>
                  <Link href="/contact" className="btn btn-ink">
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
