'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { Mail, MapPin, Clock, CheckCircle2, AlertCircle, Send } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  type: string;
  message: string;
}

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

  const fieldClass =
    'w-full min-h-[44px] rounded border border-input bg-card px-4 py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-1 focus:ring-gold';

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

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: '',
          type: 'GENERAL',
          message: '',
        });
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to transmit message. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network connection error. Please verify your internet and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-sans">
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s <em className="text-gold italic font-serif">talk</em>
          </>
        }
        intro="For keynote speaking, executive consultations, book orders, or strategic collaborations."
      />

      <section className="section bg-background">
        <Container size="wide" className="grid gap-14 md:grid-cols-3">
          {/* Contact Information & Guidelines */}
          <div className="space-y-8 text-sm">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <Mail className="h-4 w-4 text-brass" strokeWidth={1.5} />
                Correspondence Email
              </p>
              <p className="mt-2 text-xl font-serif text-primary">office@thedivineheritage.com</p>
              <p className="mt-1 text-xs text-muted-foreground">General inquiries & institutional mandates</p>
            </div>

            <div>
              <p className="eyebrow flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brass" strokeWidth={1.5} />
                Base of Operations
              </p>
              <p className="mt-2 text-xl font-serif text-primary">Lagos, Nigeria</p>
              <p className="mt-1 text-xs text-muted-foreground">Available for Pan-African & international engagements</p>
            </div>

            <div>
              <p className="eyebrow flex items-center gap-2">
                <Clock className="h-4 w-4 text-brass" strokeWidth={1.5} />
                Response Protocol
              </p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Every message is catalogued and reviewed by executive administration. Inquiries receive
                a structured response within 48 to 72 business hours.
              </p>
            </div>

            <div className="rounded border border-border/80 bg-card/60 p-4 text-xs text-muted-foreground leading-relaxed">
              <p className="text-brass font-semibold uppercase tracking-wider mb-1">
                Authenticity Standard
              </p>
              The Divine Heritage never requests bank credentials, PINs, or confidential security tokens.
              All official communication originates from authorized domain addresses.
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            {status === 'success' && (
              <div className="mb-6 flex items-start gap-3 rounded border border-gold/40 bg-gold/10 p-5 text-sm text-foreground">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brass" strokeWidth={1.5} />
                <div>
                  <strong className="block font-medium text-primary">Enquiry Transmitted Successfully</strong>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    Thank you for writing. Your correspondence has been logged into the executive register
                    and forwarded to Mr Emmanuel&apos;s secretariat.
                  </p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 flex items-start gap-3 rounded border border-destructive/40 bg-destructive/10 p-5 text-sm text-destructive">
                <AlertCircle className="h-5 w-5 shrink-0" strokeWidth={1.5} />
                <div>
                  <strong className="block font-medium">Notice</strong>
                  <p className="mt-1 text-xs leading-relaxed">{errorMessage}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="name@institution.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className={fieldClass}
                  >
                    <option value="GENERAL">General Enquiry</option>
                    <option value="SPEAKING_INVITATION">Speaking / Keynote Invitation</option>
                    <option value="BOOK_ORDER">Book Order & Distribution</option>
                    <option value="PROGRAMME_INQUIRY">Creative Project / Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Subject *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Brief topic of inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Your Message *
                </label>
                <textarea
                  required
                  rows={6}
                  placeholder="Please outline the context, proposed dates, host institution, and specifics of your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${fieldClass} py-3`}
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-primary px-8 py-3 text-btn font-semibold text-primary-foreground uppercase tracking-[0.08em] shadow-sm transition-all duration-200 hover:bg-primary-hover disabled:opacity-60 cursor-pointer select-none"
                >
                  <Send className="h-4 w-4 text-gold" strokeWidth={1.5} />
                  <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </Container>
      </section>
    </div>
  );
}
