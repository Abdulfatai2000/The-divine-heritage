'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ProgrammeEvent } from '@/features/programmes/types';
import { Modal } from '@/components/ui/Modal';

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
      description={programme.categoryLabel}
      className="max-h-[88vh] max-w-2xl overflow-y-auto"
    >
      <div className="space-y-10 pt-2">
        <div className="clip-tag border-l-4 border-gold bg-secondary/60 p-6">
          <p className="eyebrow">Theme</p>
          <p className="mt-3  text-xl leading-relaxed">
            &ldquo;{programme.theme}&rdquo;
          </p>
        </div>

        <div className="space-y-5  text-lg leading-relaxed text-foreground/88">
          {programme.fullDescription.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {programme.curriculum.length > 0 && (
          <div>
            <p className="eyebrow">Outline</p>
            <div className="mt-5 border-t border-border">
              {programme.curriculum.map((mod, i) => (
                <div
                  key={mod.moduleNumber}
                  className="grid gap-2 border-b border-border py-6 sm:grid-cols-12 sm:gap-5"
                >
                  <span className="font-display font-bold uppercase tracking-tight text-lg text-brass sm:col-span-2">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="sm:col-span-10">
                    <h4 className="font-display font-bold uppercase tracking-tight text-2xl leading-tight">{mod.title}</h4>
                    <p className="mt-2 leading-relaxed text-muted-foreground">
                      {mod.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {programme.targetAudience.length > 0 && (
          <div>
            <p className="eyebrow">Who it is for</p>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {programme.targetAudience.map((audience) => (
                <li
                  key={audience}
                  className="border-t border-border pt-3 font-medium text-foreground/85"
                >
                  {audience}
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="border-y border-border py-6 font-medium leading-relaxed text-muted-foreground">
          Dates, venue, fees and registration are being finalised with Mr
          Emmanuel and will be published here once confirmed. Register your
          interest and we will write to you when details are ready.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onApply(programme);
            }}
            className="btn btn-primary"
          >
            Register interest
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button type="button" onClick={onClose} className="btn btn-line">
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
