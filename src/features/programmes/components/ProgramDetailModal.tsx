'use client';

import React from 'react';
import { ProgrammeEvent } from '@/features/programmes/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { EventCountdown } from './EventCountdown';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  ExternalLink,
  MessageCircle,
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
      description={`${programme.categoryLabel} • ${programme.duration}`}
    >
      <div className="space-y-6 pt-2 text-foreground">
        {/* Category & Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <Badge variant="default" className="text-xs font-mono">
              {programme.categoryLabel}
            </Badge>
            <Badge
              variant={programme.status === 'UPCOMING' ? 'secondary' : programme.status === 'CURRENT' ? 'default' : 'outline'}
              className="text-xs font-mono"
            >
              {programme.status === 'UPCOMING'
                ? 'Upcoming Cohort'
                : programme.status === 'CURRENT'
                ? 'Cohort In Session'
                : 'Archived Programme'}
            </Badge>
          </div>
          <span className="font-serif text-sm font-semibold text-gold">
            {programme.fee.formattedPrice}
          </span>
        </div>

        {/* Live Countdown for Upcoming Events */}
        {programme.status === 'UPCOMING' && (
          <EventCountdown
            targetDate={programme.countdownTarget}
            label="Intake Countdown to Commencement"
          />
        )}

        {/* Theme Highlight */}
        <div className="rounded-lg border-l-4 border-gold bg-secondary/30 p-4">
          <span className="eyebrow block">Programme Mandate & Theme</span>
          <p className="mt-1 font-serif text-lg italic text-primary leading-snug">
            &ldquo;{programme.theme}&rdquo;
          </p>
        </div>

        {/* Schedule & Format Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="flex items-start gap-2.5 rounded-md border border-border/80 bg-muted/20 p-3">
            <Calendar className="h-4 w-4 text-gold shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-foreground block">Session Duration</span>
              <span className="text-muted-foreground">{programme.duration}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-md border border-border/80 bg-muted/20 p-3">
            <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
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
              <BookOpen className="h-4 w-4 text-gold" />
              <span className="eyebrow">Curriculum Syllabus</span>
            </div>
            <div className="space-y-2.5">
              {programme.curriculum.map((mod) => (
                <div
                  key={mod.moduleNumber}
                  className="rounded-lg border border-border bg-card/60 p-3.5 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-gold font-bold">
                      {mod.moduleNumber}
                    </span>
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-primary">{mod.title}</h4>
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
              <Users className="h-4 w-4 text-gold" />
              <span className="eyebrow">Who Should Attend</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {programme.targetAudience.map((audience, i) => (
                <li key={i} className="flex items-center gap-2 text-foreground/80">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{audience}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Prerequisites */}
        {programme.prerequisites && (
          <div className="rounded-lg border border-border/80 bg-muted/30 p-3.5 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-primary">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" />
              <span>Admission Requirements</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground pl-1">
              {programme.prerequisites.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-border pt-4">
          <a
            href={programme.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded border border-emerald-600/50 bg-emerald-600/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600/20 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat on WhatsApp</span>
          </a>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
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
                className="gap-1.5"
              >
                <span>Apply for Cohort</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}

