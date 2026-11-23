'use client';

import React, { useState } from 'react';
import { ProgrammeEvent, ProgrammeApplicationInput } from '@/features/programmes/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import {
  CheckCircle2,
  MessageCircle,
  FileText,
  User,
  Building,
  Mail,
  Phone,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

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
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: 'Lagos',
    country: 'Nigeria',
    organization: '',
    designation: '',
    attendanceMode: 'IN_PERSON' as 'IN_PERSON' | 'VIRTUAL',
    statementOfIntent: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!programme) return null;

  const handleReset = () => {
    setSubmittedRef(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      city: 'Lagos',
      country: 'Nigeria',
      organization: '',
      designation: '',
      attendanceMode: 'IN_PERSON',
      statementOfIntent: '',
    });
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate clean application submission and reference generation
    setTimeout(() => {
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const referenceId = `TDH-APP-${new Date().getFullYear()}-${randomCode}`;
      setSubmittedRef(referenceId);
      setIsLoading(false);
    }, 700);
  };

  const getConfirmationWhatsAppUrl = () => {
    if (!submittedRef) return programme.whatsappUrl;
    const msg = encodeURIComponent(
      `Hello Mr. Emmanuel & Secretariat, I have submitted my application for "${programme.title}".\n\n` +
      `Application Ref: ${submittedRef}\n` +
      `Name: ${formData.fullName}\n` +
      `Email: ${formData.email}\n` +
      `Organization: ${formData.organization || 'Independent'}\n\n` +
      `Kindly confirm receipt of my registration.`
    );
    return `https://wa.me/2348031234567?text=${msg}`;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={submittedRef ? 'Application Submitted Successfully' : 'Apply for Programme Admission'}
      description={
        submittedRef
          ? `Reference ID: ${submittedRef}`
          : `Candidate Intake Application: ${programme.title}`
      }
    >
      {submittedRef ? (
        /* Success Screen */
        <div className="space-y-6 pt-2 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30">
            <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
          </div>

          <div className="space-y-2">
            <span className="eyebrow">Application Acknowledged</span>
            <h3 className="font-serif text-2xl font-bold text-primary">
              Welcome to the Admissions Review, {formData.fullName.split(' ')[0]}
            </h3>
            <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
              Your registration for <strong>{programme.title}</strong> has been logged in the Secretariat roster under reference <strong>{submittedRef}</strong>.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 text-xs text-left space-y-2">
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
              <span className="font-serif font-bold text-gold">{programme.fee.formattedPrice}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <a
              href={getConfirmationWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded bg-emerald-600 px-6 py-3.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Notify Secretariat via WhatsApp</span>
            </a>

            <Button variant="outline" size="sm" onClick={handleReset} className="w-full text-xs">
              Complete & Return to Programmes
            </Button>
          </div>
        </div>
      ) : (
        /* Application Form */
        <form onSubmit={handleSubmit} className="space-y-4 pt-2 text-xs">
          <div className="rounded-md border border-gold/40 bg-gold/10 p-3 text-[11px] text-gold flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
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
              placeholder="e.g. +234 803 123 4567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
            <Input
              label="City & Country of Residence"
              placeholder="e.g. Lagos, Nigeria"
              value={`${formData.city}, ${formData.country}`}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Organization / Ministry / Church"
              placeholder="e.g. Grace Fellowship International"
              value={formData.organization}
              onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
              required
            />
            <Input
              label="Current Vocational Title / Designation"
              placeholder="e.g. Senior Pastor / Executive Director"
              value={formData.designation}
              onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
              required
            />
          </div>

          <Select
            label="Preferred Attendance Format"
            value={formData.attendanceMode}
            onChange={(e) =>
              setFormData({
                ...formData,
                attendanceMode: e.target.value as 'IN_PERSON' | 'VIRTUAL',
              })
            }
            options={[
              { value: 'IN_PERSON', label: 'In-Person Delegation (Victoria Island, Lagos)' },
              { value: 'VIRTUAL', label: 'Encrypted Virtual Cohort (Global Live Stream)' },
            ]}
          />

          <div className="space-y-1.5">
            <label className="font-medium text-foreground block">
              Statement of Intent & Generational Mandate
            </label>
            <textarea
              rows={3}
              placeholder="Briefly state your primary vocational focus and what you desire to gain from this formation cohort..."
              value={formData.statementOfIntent}
              onChange={(e) => setFormData({ ...formData, statementOfIntent: e.target.value })}
              className="w-full px-3 py-2 bg-background border border-border rounded-md text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border pt-4">
            <a
              href={programme.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1.5"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Questions? Ask Secretariat on WhatsApp</span>
            </a>

            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={isLoading} className="gap-1.5">
                <span>Submit Intake Application</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
}

