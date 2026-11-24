'use client';

import React from 'react';
import { ProgrammeEvent } from '@/features/programmes/types';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EventCountdown } from './EventCountdown';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';

interface ProgramDetailModalProps {
  programme: ProgrammeEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onApply: (programme: ProgrammeEvent) => void;
}

export function ProgramDetailModal({
  programme,
  isOpen,
  onClose,
  onApply,
}: ProgramDetailModalProps) {
  if (!programme) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={programme.title}
      className="max-w-2xl max-h-[85vh] overflow-y-auto font-sans"
    >
      <div className="space-y-6 pt-2">
        {/* Status & Fee Banner with Direct Apply Link */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {programme.categoryLabel}
            </Badge>
            <Badge
              variant={programme.status === 'UPCOMING' ? 'secondary' : programme.status === 'CURRENT' ? 'default' : 'outline'}
              className="text-xs"
            >
              {programme.status === 'UPCOMING'
                ? 'Upcoming Cohort'
                : programme.status === 'CURRENT'
                ? 'Cohort In Session'
                : 'Archived Programme'}
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-sans text-sm font-bold text-brass lining-nums tabular-nums">
              {programme.fee.formattedPrice}
            </span>
            {programme.registrationOpen && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  onClose();
                  onApply(programme);
                }}
                className="gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold shadow-sm"
              >
                <span>Apply Now</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Button>
            )}
          </div>
        </div>

        {/* Official Programme Flyer */}
        {programme.flyerImage && (
          <div className="overflow-hidden rounded-xl border border-[#0093b1]/30 shadow-lg bg-[#001d23] max-h-72 flex items-center justify-center">
            <img
              src={programme.flyerImage}
              alt={`${programme.title} Official Flyer`}
              className="w-full h-auto max-h-72 object-contain"
              onError={(e) => {
                e.currentTarget.src = '/images/general/heritage-study-bg.jpg';
              }}
            />
          </div>
        )}

        {/* Live Countdown for Upcoming Events */}
        {programme.status === 'UPCOMING' && (
          <EventCountdown
            targetDate={programme.countdownTarget}
            label="Intake Countdown to Commencement"
          />
        )}

        {/* Theme Highlight */}
        <div className="rounded-xl border-l-4 border-[#0093b1] bg-secondary/30 p-4">
          <span className="eyebrow block">Programme Mandate & Theme</span>
          <p className="mt-1 font-serif text-lg italic text-primary leading-snug">
            &ldquo;{programme.theme}&rdquo;
          </p>
        </div>

        {/* Schedule & Format Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="flex items-start gap-2.5 rounded border border-border/80 bg-muted/20 p-3">
            <Calendar className="h-4 w-4 text-brass shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <span className="font-semibold text-foreground block">Session Duration</span>
              <span className="text-muted-foreground">{programme.duration}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded border border-border/80 bg-muted/20 p-3">
            <MapPin className="h-4 w-4 text-brass shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <span className="font-semibold text-foreground block">Venue & Transmission</span>
              <span className="text-muted-foreground">{programme.location}</span>
            </div>
          </div>
        </div>

        {/* Narrative Description */}
        <div className="space-y-3 text-sm text-foreground/90 leading-relaxed">
          <span className="eyebrow block">Overview & Executive Summary</span>
          {programme.fullDescription.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Curriculum Modules */}
        {programme.curriculum.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-brass" strokeWidth={1.5} />
              <span className="eyebrow">Curriculum Syllabus</span>
            </div>
            <div className="space-y-2.5">
              {programme.curriculum.map((mod) => (
                <div
                  key={mod.moduleNumber}
                  className="rounded border border-border bg-card p-3.5 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-brass font-bold">
                      {mod.moduleNumber}
                    </span>
                  </div>
                  <h4 className="font-sans text-sm font-semibold text-primary">{mod.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{mod.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Target Audience */}
        {programme.targetAudience.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-brass" strokeWidth={1.5} />
              <span className="eyebrow">Who Should Attend</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {programme.targetAudience.map((audience, i) => (
                <li key={i} className="flex items-center gap-2 text-foreground/80">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" strokeWidth={1.5} />
                  <span>{audience}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Prerequisites */}
        {programme.prerequisites && (
          <div className="rounded border border-border/80 bg-muted/30 p-3.5 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-primary">
              <ShieldCheck className="h-3.5 w-3.5 text-brass" strokeWidth={1.5} />
              <span>Admission Requirements</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground pl-1">
              {programme.prerequisites.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Sticky Action Footer */}
        <div className="sticky -bottom-6 -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 bg-card/95 backdrop-blur-md px-6 sm:px-8 py-4 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 z-20">
          <a
            href={programme.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-emerald-600/50 bg-emerald-600/10 px-5 py-2 text-btn font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600/20 transition-colors uppercase tracking-[0.08em] text-xs"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            <span>Chat on WhatsApp</span>
          </a>

          <div className="flex items-center justify-end gap-2.5">
            <Button variant="outline" size="sm" onClick={onClose} className="rounded-full px-4 text-xs">
              Close
            </Button>
            {programme.registrationOpen && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  onClose();
                  onApply(programme);
                }}
                className="gap-1.5 rounded-full px-5 py-2 text-xs font-bold shadow-md bg-gradient-to-r from-[#0093b1] to-[#00768e] text-white hover:from-[#33a9c1] hover:to-[#0093b1] border-0 shadow-[0_4px_16px_rgba(0,147,177,0.4)] transition-all cursor-pointer"
              >
                <span>Apply for Cohort</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
