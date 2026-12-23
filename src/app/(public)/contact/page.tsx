'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { Alert } from '@/components/ui/Alert';

interface FormState {
  name: string;
  email: string;
  subject: string;
  type: string;
  message: string;
}

const ENQUIRY_TYPES = [
  {
    value: 'SPEAKING_INVITATION',
    title: 'Speaking invitation',
    note: 'Invite Mr Emmanuel to teach or speak — tell us about the audience and occasion.',
  },
  {
    value: 'PROGRAMME_INQUIRY',
    title: 'Programmes & mentorship',
    note: 'Questions about cohorts and masterclasses as details are confirmed.',
  },
  {
    value: 'BOOK_ORDER',
    title: 'Books & orders',
    note: 'Help with an order, or books for a group, school or church.',
  },
  {
    value: 'GENERAL',
    title: 'Anything else',
    note: 'Creative projects, collaborations, or a general enquiry.',
  },
] as const;

export default function ContactPage() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    type: 'GENERAL',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');
    try {
      const response = await fetch('/api/v1/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data: unknown = await response.json().catch(() => null);
      const ok =
        response.ok &&
        typeof data === 'object' &&
        data !== null &&
        'success' in data &&
        data.success === true;
      if (ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', type: 'GENERAL', message: '' });
      } else {
        const message =
          typeof data === 'object' && data !== null && 'error' in data && typeof data.error === 'string'
            ? data.error
            : 'Your message could not be sent just now. Please try again.';
        setStatus('error');
        setErrorMessage(message);
      }
    } catch {
      setStatus('error');
      setErrorMessage('Your message could not be sent just now. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Write to <span className="text-gradient">us</span>
          </>
        }
        intro="For speaking invitations, programmes, books, or a creative project — begin with a few honest lines."
      />

      <section className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
        <Container size="wide" className="relative z-[2] py-16 md:py-24">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">What is this about?</p>
              <div className="mt-7 space-y-3" role="group" aria-label="Enquiry type">
                {ENQUIRY_TYPES.map((type, i) => {
                  const selected = formData.type === type.value;
                  return (
                    <button
                      key={type.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFormData({ ...formData, type: type.value })}
                      className={`clip-tag grid w-full grid-cols-[2.5rem_1fr] gap-3 border px-5 py-6 text-left transition duration-300 hover:-translate-y-0.5 ${
                        selected ? 'aurora border-transparent text-ink-foreground shadow-editorial' : 'border-primary/15 bg-card shadow-card hover:border-gold/60'
                      }`}
                    >
                      <span className={`font-display font-bold uppercase tracking-tight text-lg ${selected ? 'text-gold-soft' : 'text-brass'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>
                        <span className="block font-display font-bold uppercase tracking-tight text-2xl leading-tight">{type.title}</span>
                        <span className={`mt-1.5 block text-sm leading-relaxed ${selected ? 'text-ink-foreground/70' : 'text-muted-foreground'}`}>
                          {type.note}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-8 max-w-md font-medium leading-relaxed text-muted-foreground">
                Direct contact details will be published here once confirmed.
                Until then, this form is the surest way to reach the office —
                and The Divine Heritage will never ask you for bank credentials
                or security codes.
              </p>
            </div>

            <div className="lg:col-span-7">
              {status === 'success' && (
                <Alert variant="success" className="mb-8">
                  <strong className="font-display text-lg font-bold uppercase tracking-tight">Thank you — your enquiry has been received.</strong>
                  <p className="mt-1 text-muted-foreground">
                    We will reply to the email address you provided.
                  </p>
                </Alert>
              )}
              {status === 'error' && (
                <Alert variant="destructive" className="mb-8">
                  {errorMessage}
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="clip-corner border border-primary/15 bg-card p-7 shadow-card sm:p-10">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">Full name</label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="field-label">Email address</label>
                    <input
                      id="contact-email"
                      name="email"
                      required
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="field-input"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="contact-subject" className="field-label">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="field-input"
                  />
                </div>

                <div className="mt-6">
                  <label htmlFor="contact-message" className="field-label">Your message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={7}
                    placeholder="A little context helps: who you are, the occasion, and what you have in mind…"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="field-input resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary mt-8 disabled:opacity-60"
                >
                  {isSubmitting ? 'Sending…' : 'Send enquiry'}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
