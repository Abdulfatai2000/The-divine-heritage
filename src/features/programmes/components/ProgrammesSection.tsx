'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ProgrammeEvent } from '@/features/programmes/types';
import { PROGRAMMES, getUpcomingProgrammes, getPastProgrammes, getFlagshipProgramme } from '@/data/programmes';
import { EventCountdown } from './EventCountdown';
import { ProgramDetailModal } from './ProgramDetailModal';
import { ProgramApplicationModal } from './ProgramApplicationModal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ArrowRight,
  BookOpen,
  MessageCircle,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react';

interface ProgrammesSectionProps {
  title?: string;
  subtitle?: string;
  showAllTabs?: boolean;
  limitUpcoming?: number;
  featuredOnly?: boolean;
  className?: string;
}

export function ProgrammesSection({
  title = 'Programmes & Executive Cohorts',
  subtitle = 'Rigorous formation masterclasses, theological intensives, and leadership summits convened by Mr. Emmanuel.',
  showAllTabs = true,
  limitUpcoming,
  featuredOnly = false,
  className = '',
}: ProgrammesSectionProps) {
  const [activeTab, setActiveTab] = useState<'UPCOMING' | 'PAST'>('UPCOMING');
  const [selectedProgram, setSelectedProgram] = useState<ProgrammeEvent | null>(null);
  const [applyingProgram, setApplyingProgram] = useState<ProgrammeEvent | null>(null);

  const flagship = getFlagshipProgramme();
  const rawUpcoming = getUpcomingProgrammes();
  const rawPast = getPastProgrammes();

  const upcomingProgrammes = limitUpcoming ? rawUpcoming.slice(0, limitUpcoming) : rawUpcoming;
  const pastProgrammes = rawPast;

  return (
    <div className={`space-y-12 ${className}`}>
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-border pb-8">
        <div>
          <p className="eyebrow">Formation & Mentorship</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-primary">
            {title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </div>

        {showAllTabs && (
          <div className="flex items-center gap-2 border border-border p-1 bg-card rounded-md self-start md:self-auto shrink-0">
            <button
              onClick={() => setActiveTab('UPCOMING')}
              className={`px-4 py-2 text-xs font-semibold rounded transition-all cursor-pointer ${
                activeTab === 'UPCOMING'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Upcoming & Active ({upcomingProgrammes.length})
            </button>
            <button
              onClick={() => setActiveTab('PAST')}
              className={`px-4 py-2 text-xs font-semibold rounded transition-all cursor-pointer ${
                activeTab === 'PAST'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Past Programs Archive ({pastProgrammes.length})
            </button>
          </div>
        )}
      </div>

      {/* UPCOMING & ACTIVE TAB */}
      {activeTab === 'UPCOMING' && (
        <div className="space-y-10">
          {/* Flagship Featured Masterclass Showcase Card */}
          {flagship && (
            <div className="relative overflow-hidden rounded-xl border-2 border-gold/40 bg-gradient-to-br from-card via-card to-secondary/30 p-6 sm:p-10 shadow-card">
              <div className="absolute top-0 right-0 bg-gold px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-ink font-mono rounded-bl-lg shadow-sm">
                Flagship Masterclass
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <Badge variant="default" className="font-mono text-[10px]">
                      {flagship.categoryLabel}
                    </Badge>
                    <span className="text-muted-foreground font-mono text-xs">
                      {flagship.duration}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-4xl font-bold text-primary leading-tight">
                    {flagship.title}
                  </h3>

                  <p className="font-serif text-lg italic text-gold leading-snug">
                    &ldquo;{flagship.theme}&rdquo;
                  </p>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                    {flagship.summary}
                  </p>

                  {/* Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs">
                    <div className="flex items-center gap-2 text-foreground/80">
                      <MapPin className="h-4 w-4 text-gold shrink-0" />
                      <span>{flagship.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/80">
                      <Users className="h-4 w-4 text-gold shrink-0" />
                      <span>{flagship.cohortCapacity} Reserved Delegate Seats</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-4">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setApplyingProgram(flagship)}
                      className="gap-2 px-5 py-2.5"
                    >
                      <span>Apply for Cohort</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedProgram(flagship)}
                      className="gap-2"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>Read Curriculum Syllabus</span>
                    </Button>

                    <a
                      href={flagship.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Ask Secretariat</span>
                    </a>
                  </div>
                </div>

                {/* Countdown Panel */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <EventCountdown
                    targetDate={flagship.countdownTarget}
                    label="Cohort Intake Countdown"
                    className="shadow-md"
                  />
                  <div className="mt-4 rounded-lg border border-border bg-background/80 p-3 text-center text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Tuition Investment: </span>
                    <span className="font-serif font-bold text-gold text-sm">{flagship.fee.formattedPrice}</span>
                    <span className="block text-[11px] text-muted-foreground mt-0.5">
                      {flagship.registrationDeadline}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Additional Upcoming & Current Events Grid */}
          {!featuredOnly && upcomingProgrammes.length > 1 && (
            <div className="space-y-4">
              <h4 className="font-serif text-xl font-bold text-primary">All Scheduled Formations</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcomingProgrammes
                  .filter((p) => p.id !== flagship?.id)
                  .map((prog) => (
                    <div
                      key={prog.id}
                      className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 space-y-4 hover:border-gold/50 transition-all shadow-sm"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="font-mono text-[10px]">
                            {prog.categoryLabel}
                          </Badge>
                          <Badge
                            variant={prog.status === 'CURRENT' ? 'default' : 'secondary'}
                            className="font-mono text-[10px]"
                          >
                            {prog.status === 'CURRENT' ? 'In Session' : 'Intake Open'}
                          </Badge>
                        </div>

                        <h4 className="font-serif text-xl font-bold text-primary leading-snug">
                          {prog.title}
                        </h4>

                        <p className="font-serif text-sm italic text-gold">
                          &ldquo;{prog.theme}&rdquo;
                        </p>

                        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                          {prog.summary}
                        </p>

                        <div className="space-y-1.5 text-[11px] text-muted-foreground border-t border-border/60 pt-3">
                          <div className="flex items-center gap-2">
                            <Clock className="h-3.5 w-3.5 text-gold shrink-0" />
                            <span>{prog.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
                            <span>{prog.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-border pt-4 gap-2">
                        <span className="font-serif font-bold text-gold text-xs">
                          {prog.fee.formattedPrice}
                        </span>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedProgram(prog)}
                            className="h-8 text-xs px-2.5"
                          >
                            Preview
                          </Button>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => setApplyingProgram(prog)}
                            className="h-8 text-xs px-3"
                          >
                            Apply Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* PAST PROGRAMS ARCHIVE TAB */}
      {activeTab === 'PAST' && (
        <div className="space-y-6">
          <p className="text-xs text-muted-foreground max-w-xl">
            A permanent archive of previous summits, campus gatherings, and economic stewardship forums convened by Mr Emmanuel across educational and ministerial institutions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pastProgrammes.map((past) => (
              <div
                key={past.id}
                className="rounded-lg border border-border bg-card p-6 space-y-4 hover:border-gold/40 transition-colors shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <Badge variant="outline" className="font-mono text-[10px]">
                    {past.categoryLabel}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    Concluded {new Date(past.startDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                  </span>
                </div>

                <div>
                  <h4 className="font-serif text-xl font-bold text-primary leading-snug">
                    {past.title}
                  </h4>
                  <p className="mt-1 font-serif text-sm italic text-gold">
                    &ldquo;{past.theme}&rdquo;
                  </p>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">{past.summary}</p>

                {/* Impact Metrics */}
                {past.impactRecap && (
                  <div className="rounded-md border border-border/80 bg-muted/20 p-3.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Attendance Cohort</span>
                      <span className="font-serif font-bold text-primary text-sm">
                        {past.impactRecap.attendees}+ Delegates
                      </span>
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      <strong>Outreach Scope: </strong>
                      <span>{past.impactRecap.locationsRepresented}</span>
                    </div>
                    <p className="text-[11px] text-foreground/80 italic pt-1 border-t border-border/60">
                      &ldquo;{past.impactRecap.keyOutcome}&rdquo;
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-border pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedProgram(past)}
                    className="text-xs h-8"
                  >
                    View Historical Syllabus
                  </Button>

                  <a
                    href={past.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Inquire About Reruns</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Program Details Preview Modal */}
      <ProgramDetailModal
        programme={selectedProgram}
        isOpen={Boolean(selectedProgram)}
        onClose={() => setSelectedProgram(null)}
        onApply={(prog) => {
          setSelectedProgram(null);
          setApplyingProgram(prog);
        }}
      />

      {/* Program Application Modal */}
      <ProgramApplicationModal
        programme={applyingProgram}
        isOpen={Boolean(applyingProgram)}
        onClose={() => setApplyingProgram(null)}
      />
    </div>
  );
}

