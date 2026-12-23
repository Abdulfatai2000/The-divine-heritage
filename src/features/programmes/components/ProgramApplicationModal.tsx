'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ProgrammeEvent } from '@/features/programmes/types';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Alert } from '@/components/ui/Alert';

interface ProgramApplicationModalProps {
  programme: ProgrammeEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Register-interest form. Programme dates/fees are still being finalised,
 * so this records an enquiry through the existing enquiries endpoint rather
 * than pretending an application/admission has taken place.
 */
export function ProgramApplicationModal({
  programme,
  isOpen,
  onClose,
}: ProgramApplicationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!programme) return null;

  const handleClose = () => {
    setIsSuccess(false);
    setError('');
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const details = [
        `Programme interest: ${programme.title}`,
        phone ? `Phone: ${phone}` : null,
        organisation ? `Organisation: ${organisation}` : null,
        '',
        message,
      ]
        .filter((line) => line !== null)
        .join('\n');
      const response = await fetch('/api/v1/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          email,
          subject: `Programme interest — ${programme.title}`.slice(0, 200),
          type: 'PROGRAMME_INQUIRY',
          message: details.slice(0, 5000),
        }),
      });
      const data: unknown = await response.json().catch(() => null);
      const ok =
        response.ok &&
        typeof data === 'object' &&
        data !== null &&
        'success' in data &&
        data.success === true;
      if (!ok) {
        setError('Your interest could not be recorded just now. Please try again, or write via the contact page.');
        return;
      }
      setIsSuccess(true);
    } catch {
      setError('Your interest could not be recorded just now. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isSuccess ? 'Thank you' : 'Register interest'}
      description={programme.title}
      className="max-h-[90vh] max-w-xl overflow-y-auto"
    >
      {isSuccess ? (
        <div className="space-y-8 pt-2 text-center">
          <div
            aria-hidden="true"
            className="mx-auto flex h-16 w-16 items-center justify-center border border-gold font-display font-bold uppercase tracking-tight text-2xl text-brass"
          >
            DH
          </div>
          <div>
            <h3 className="font-display font-bold uppercase tracking-tight text-3xl">Your interest is recorded.</h3>
            <p className="mx-auto mt-4 max-w-md font-medium leading-relaxed text-muted-foreground">
              When dates, fees and registration for {programme.title} are
              confirmed, we will write to {email || 'your email address'} with
              the details.
            </p>
          </div>
          <button type="button" onClick={handleClose} className="btn btn-primary">
            Return to programmes
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 pt-2">
          <p className="clip-tag border-l-4 border-gold bg-secondary/60 p-5 font-medium leading-relaxed text-muted-foreground">
            This programme is still being finalised. Leave your details and we
            will write to you once dates, fees and registration are confirmed —
            no payment or commitment is taken now.
          </p>

          {error && <Alert variant="destructive">{error}</Alert>}

          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Full name"
              name="fullName"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <Input
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Phone (optional)"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <Input
              label="Organisation (optional)"
              name="organisation"
              autoComplete="organization"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
            />
          </div>

          <Textarea
            label="What would you hope to gain?"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            helperText="A few sentences is plenty."
          />

          <div className="flex flex-wrap gap-3 border-t border-border pt-6">
            <button type="submit" disabled={isLoading} className="btn btn-primary disabled:opacity-60">
              {isLoading ? 'Recording…' : 'Register interest'}
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button type="button" onClick={handleClose} disabled={isLoading} className="btn btn-line">
              Cancel
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
