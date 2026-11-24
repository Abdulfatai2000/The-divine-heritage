'use client';

import React, { useState } from 'react';
import { ProgrammeEvent } from '@/features/programmes/types';
import { getUpcomingProgrammes, getPastProgrammes, getFlagshipProgramme } from '@/data/programmes';
import { EventCountdown } from './EventCountdown';
import { ProgramDetailModal } from './ProgramDetailModal';
import { ProgramApplicationModal } from './ProgramApplicationModal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Tilt3D } from '@/components/motion/Tilt3D';
import {
  MapPin,
  Users,
  ArrowRight,
  BookOpen,
  MessageCircle,
  Clock,
} from 'lucide-react';

interface ProgrammesSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  showAllTabs?: boolean;
  limitUpcoming?: number;
  featuredOnly?: boolean;
  className?: string;
}

export function ProgrammesSection({
  eyebrow = 'Formation & Mentorship',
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
    <div className={`space-y-12 font-sans ${className}`}>
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-border pb-8">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 font-serif text-h2 text-primary">
            {title}
          </h2>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </div>

        {showAllTabs && (
          <div className="flex items-center gap-2 border border-border p-1 bg-card rounded self-start md:self-auto shrink-0">
            <button
              onClick={() => setActiveTab('UPCOMING')}
              className={`min-h-[44px] px-5 py-2 text-btn uppercase tracking-[0.08em] font-semibold rounded transition-all cursor-pointer select-none ${
                activeTab === 'UPCOMING'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Upcoming & Active ({upcomingProgrammes.length})
            </button>
            <button
              onClick={() => setActiveTab('PAST')}
              className={`min-h-[44px] px-5 py-2 text-btn uppercase tracking-[0.08em] font-semibold rounded transition-all cursor-pointer select-none ${
                activeTab === 'PAST'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Past Archive ({pastProgrammes.length})
            </button>
          </div>
        )}
      </div>

      {/* UPCOMING & ACTIVE TAB */}
      {activeTab === 'UPCOMING' && (
        <div className="space-y-10">
          {/* Flagship Featured Masterclass Showcase Card */}
          {flagship && (
            <div className="relative overflow-hidden rounded border border-gold/40 bg-card p-6 sm:p-10 shadow-card">
              <div className="absolute top-0 right-0 bg-gold px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink font-sans rounded-bl shadow-sm">
                Flagship Masterclass
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <Badge variant="default" className="text-xs">
                      {flagship.categoryLabel}
                    </Badge>
                    <span className="text-muted-foreground font-sans text-xs">
                      {flagship.duration}
                    </span>
                  </div>

                  <h3 className="font-serif text-h2 text-primary leading-tight">
                    {flagship.title}
                  </h3>

                  <p className="font-serif text-xl italic text-brass leading-snug">
                    &ldquo;{flagship.theme}&rdquo;
                  </p>

                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                    {flagship.summary}
                  </p>

                  {/* Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs">
                    <div className="flex items-center gap-2 text-foreground/80">
                      <MapPin className="h-4 w-4 text-brass shrink-0" strokeWidth={1.5} />
                      <span>{flagship.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/80">
                      <Users className="h-4 w-4 text-brass shrink-0" strokeWidth={1.5} />
                      <span>{flagship.cohortCapacity} Reserved Delegate Seats</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-4">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setApplyingProgram(flagship)}
                      className="gap-2"
                    >
                      <span>Apply for Cohort</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </Button>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedProgram(flagship)}
                      className="gap-2"
                    >
                      <BookOpen className="h-4 w-4" strokeWidth={1.5} />
                      <span>Read Syllabus</span>
                    </Button>

                    <a
                      href={flagship.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                      <span>Ask Secretariat</span>
                    </a>
                  </div>
                </div>

                {/* Countdown & Flyer Panel */}
                <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
                  {flagship.flyerImage && (
                    <Tilt3D maxTilt={5} scale={1.02}>
                      <div
                        className="group relative overflow-hidden rounded border border-gold/40 bg-ink cursor-pointer shadow-subtle"
                        onClick={() => setSelectedProgram(flagship)}
                      >
                        <img
                          src={flagship.flyerImage}
                          alt={`${flagship.title} Official Flyer`}
                          className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        <div className="absolute inset-0 bg-ink/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                          <span className="inline-flex items-center gap-2 rounded bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink shadow-md font-sans">
                            <BookOpen className="h-4 w-4" strokeWidth={1.5} />
                            <span>View Full Syllabus & Flyer</span>
                          </span>
                        </div>
                      </div>
                    </Tilt3D>
                  )}

                  <EventCountdown
                    targetDate={flagship.countdownTarget}
                    label="Cohort Intake Countdown"
                    className="shadow-subtle"
                  />
                  <div className="rounded border border-border bg-background/80 p-3 text-center text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Tuition Investment: </span>
                    <span className="font-sans font-bold text-brass text-sm lining-nums tabular-nums">{flagship.fee.formattedPrice}</span>
                    <span className="block text-xs text-muted-foreground mt-0.5">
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
              <h4 className="font-serif text-h3 text-primary">All Scheduled Formations</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcomingProgrammes
                  .filter((p) => p.id !== flagship?.id)
                  .map((prog) => (
                    <div
                      key={prog.id}
                      className="flex flex-col justify-between overflow-hidden rounded border border-border bg-card hover:border-gold/50 transition-all shadow-subtle group"
                    >
                      {/* Programme Flyer Header */}
                      {prog.flyerImage && (
                        <Tilt3D maxTilt={5} scale={1.02}>
                          <div
                            className="relative aspect-[16/9] w-full overflow-hidden bg-ink cursor-pointer border-b border-border/60"
                            onClick={() => setSelectedProgram(prog)}
                          >
                            <img
                              src={prog.flyerImage}
                              alt={`${prog.title} Flyer`}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <div className="absolute top-3 left-3">
                              <Badge
                                variant={prog.status === 'CURRENT' ? 'default' : 'secondary'}
                                className="text-xs shadow-sm"
                              >
                                {prog.status === 'CURRENT' ? 'In Session' : 'Intake Open'}
                              </Badge>
                            </div>
                            <div className="absolute top-3 right-3">
                              <Badge variant="outline" className="text-xs bg-ink/80 text-ink-foreground border-white/20 backdrop-blur-sm">
                                {prog.categoryLabel}
                              </Badge>
                            </div>
                          </div>
                        </Tilt3D>
                      )}

                      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                        <div className="space-y-3">
                          {!prog.flyerImage && (
                            <div className="flex items-center justify-between">
                              <Badge variant="outline" className="text-xs">
                                {prog.categoryLabel}
                              </Badge>
                              <Badge
                                variant={prog.status === 'CURRENT' ? 'default' : 'secondary'}
                                className="text-xs"
                              >
                                {prog.status === 'CURRENT' ? 'In Session' : 'Intake Open'}
                              </Badge>
                            </div>
                          )}

                          <h4 className="font-serif text-h3 text-primary leading-snug line-clamp-2">
                            {prog.title}
                          </h4>

                          <p className="font-serif text-lg italic text-brass">
                            &ldquo;{prog.theme}&rdquo;
                          </p>

                          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                            {prog.summary}
                          </p>

                          <div className="space-y-1.5 text-xs text-muted-foreground border-t border-border/60 pt-3">
                            <div className="flex items-center gap-2">
                              <Clock className="h-3.5 w-3.5 text-brass shrink-0" strokeWidth={1.5} />
                              <span>{prog.duration}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-3.5 w-3.5 text-brass shrink-0" strokeWidth={1.5} />
                              <span>{prog.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-border pt-4 gap-2">
                          <span className="font-sans font-bold text-brass text-sm lining-nums tabular-nums">
                            {prog.fee.formattedPrice}
                          </span>

                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedProgram(prog)}
                              className="min-h-[44px] text-xs px-3"
                            >
                              Preview
                            </Button>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => setApplyingProgram(prog)}
                              className="min-h-[44px] text-xs px-4"
                            >
                              Apply Now
                            </Button>
                          </div>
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
          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
            A permanent archive of previous summits, campus gatherings, and economic stewardship forums convened by Mr Emmanuel across educational and ministerial institutions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pastProgrammes.map((past) => (
              <div
                key={past.id}
                className="overflow-hidden rounded border border-border bg-card hover:border-gold/40 transition-colors shadow-subtle group flex flex-col justify-between"
              >
                {past.flyerImage && (
                  <div
                    className="relative aspect-[16/9] w-full overflow-hidden bg-ink cursor-pointer border-b border-border/60"
                    onClick={() => setSelectedProgram(past)}
                  >
                    <img
                      src={past.flyerImage}
                      alt={`${past.title} Archive Flyer`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="outline" className="text-xs bg-ink/80 text-ink-foreground border-white/20 backdrop-blur-sm">
                        {past.categoryLabel}
                      </Badge>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="text-xs px-2.5 py-1 rounded bg-ink/80 text-muted-foreground border border-white/10 backdrop-blur-sm">
                        Concluded {new Date(past.startDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    {!past.flyerImage && (
                      <div className="flex items-center justify-between border-b border-border/60 pb-3">
                        <Badge variant="outline" className="text-xs">
                          {past.categoryLabel}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          Concluded {new Date(past.startDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                        </span>
                      </div>
                    )}

                    <div>
                      <h4 className="font-serif text-h3 text-primary leading-snug">
                        {past.title}
                      </h4>
                      <p className="mt-1 font-serif text-lg italic text-brass">
                        &ldquo;{past.theme}&rdquo;
                      </p>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">{past.summary}</p>

                    {/* Impact Metrics */}
                    {past.impactRecap && (
                      <div className="rounded border border-border/80 bg-muted/20 p-3.5 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Attendance Cohort</span>
                          <span className="font-sans font-bold text-primary text-sm lining-nums tabular-nums">
                            {past.impactRecap.attendees}+ Delegates
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          <strong>Outreach Scope: </strong>
                          <span>{past.impactRecap.locationsRepresented}</span>
                        </div>
                        <p className="text-xs text-foreground/80 italic pt-1 border-t border-border/60">
                          &ldquo;{past.impactRecap.keyOutcome}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedProgram(past)}
                      className="text-xs min-h-[44px]"
                    >
                      View Syllabus
                    </Button>

                    <a
                      href={past.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                      <span>Inquire About Reruns</span>
                    </a>
                  </div>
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
