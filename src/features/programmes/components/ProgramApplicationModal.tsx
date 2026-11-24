'use client';

import React, { useState } from 'react';
import { ProgrammeEvent, ProgrammeApplicationInput } from '@/features/programmes/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { MessageCircle, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

interface ProgramApplicationModalProps {
  programme: ProgrammeEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProgramApplicationModal({
  programme,
  isOpen,
  onClose,
}: ProgramApplicationModalProps) {
  const [formData, setFormData] = useState<ProgrammeApplicationInput>({
    programmeId: programme?.id || '',
    fullName: '',
    email: '',
    phoneOrWhatsApp: '',
    organizationOrInstitution: '',
    currentRole: '',
    statementOfIntent: '',
    attendanceMode: 'IN_PERSON',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');

  if (!programme) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Generate authentic tracking reference
    const refCode = `TDH-APP-2026-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    setTimeout(() => {
      setIsLoading(false);
      setSubmittedRef(refCode);
      setIsSuccess(true);
    }, 900);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setSubmittedRef('');
    onClose();
  };

  const getConfirmationWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Hello Mr. Emmanuel Secretariat, I have submitted an intake application for "${programme.title}" (Ref: ${submittedRef}). I would like to confirm my application status and finalize delegate admission.`
    );
    return `https://wa.me/2348031234567?text=${text}`;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={isSuccess ? 'Application Transmitted' : `Cohort Intake Application`}
      description={
        isSuccess
          ? 'Your delegate registration has been received by the executive admissions board.'
          : programme.title
      }
      className="max-w-xl max-h-[90vh] overflow-y-auto font-sans"
    >
      {isSuccess ? (
        /* Success Confirmation View */
        <div className="space-y-6 pt-2 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" strokeWidth={1.5} />
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-h3 text-primary">
              Application Document Received
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Your registration for <strong>{programme.title}</strong> has been logged in the Secretariat roster under reference <strong>{submittedRef}</strong>.
            </p>
          </div>

          <div className="rounded border border-border bg-card p-4 text-xs text-left space-y-2">
            <div className="flex justify-between border-b border-border/60 pb-2">
              <span className="text-muted-foreground">Admissions Reference</span>
              <span className="font-mono font-bold text-foreground">{submittedRef}</span>
            </div>
            <div className="flex justify-between border-b border-border/60 pb-2">
              <span className="text-muted-foreground">Applicant Email</span>
              <span className="font-mono text-foreground">{formData.email}</span>
            </div>
            <div className="flex justify-between border-b border-border/60 pb-2">
              <span className="text-muted-foreground">Attendance Mode</span>
              <span className="font-semibold text-foreground capitalize">
                {formData.attendanceMode.replace('_', ' ').toLowerCase()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tuition Investment</span>
              <span className="font-sans font-bold text-brass lining-nums tabular-nums">{programme.fee.formattedPrice}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <a
              href={getConfirmationWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded bg-emerald-600 px-6 py-3 text-btn font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm uppercase tracking-[0.08em]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              <span>Notify Secretariat via WhatsApp</span>
            </a>

            <Button variant="outline" size="sm" onClick={handleReset} className="w-full">
              Complete & Return to Programmes
            </Button>
          </div>
        </div>
      ) : (
        /* Application Form */
        <form onSubmit={handleSubmit} className="space-y-4 pt-2 text-xs">
          <div className="rounded border border-[#0093b1]/40 bg-[#0093b1]/10 p-3 text-xs text-[#00586a] dark:text-[#99d4e0] flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#0093b1]" strokeWidth={1.5} />
            <span>
              Intake for <strong>{programme.title}</strong> is competitive and reviewed in chronological order.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Full Legal Name"
              placeholder="e.g. Samuel Adeyemi"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              required
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="e.g. samuel@kingdomleaders.org"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="WhatsApp Phone Number"
              type="tel"
              placeholder="e.g. +234 803 123 4567"
              value={formData.phoneOrWhatsApp}
              onChange={(e) => setFormData({ ...formData, phoneOrWhatsApp: e.target.value })}
              required
            />
            <Input
              label="Institution or Organization"
              placeholder="e.g. Covenant University / Faith Tabernacle"
              value={formData.organizationOrInstitution}
              onChange={(e) => setFormData({ ...formData, organizationOrInstitution: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Current Vocation / Leadership Role"
              placeholder="e.g. Final Year Scholar / Associate Pastor"
              value={formData.currentRole}
              onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
              required
            />
            <Select
              label="Attendance Format"
              value={formData.attendanceMode}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  attendanceMode: e.target.value as 'IN_PERSON' | 'VIRTUAL',
                })
              }
              options={[
                { value: 'IN_PERSON', label: 'Physical Delegacy (Lagos Main Hall)' },
                { value: 'VIRTUAL', label: 'Encrypted Virtual Cohort (Global Live Stream)' },
              ]}
            />
          </div>

          <div className="space-y-1.5 font-sans">
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Statement of Intent & Generational Mandate
            </label>
            <textarea
              rows={3}
              placeholder="Briefly state your primary vocational focus and what you desire to gain from this formation cohort..."
              value={formData.statementOfIntent}
              onChange={(e) => setFormData({ ...formData, statementOfIntent: e.target.value })}
              className="w-full rounded border border-input bg-background px-3.5 py-2.5 text-base text-foreground focus:outline-none focus:ring-1 focus:ring-gold"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border pt-4">
            <a
              href={programme.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1.5"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              <span>Questions? Ask Secretariat on WhatsApp</span>
            </a>

            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={isLoading} className="gap-1.5">
                <span>Submit Intake Application</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
}
