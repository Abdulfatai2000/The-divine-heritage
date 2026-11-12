'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { SITE_CONFIG } from '@/lib/constants';

interface FormState {
  name: string;
  email: string;
  subject: string;
  type: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    type: 'GENERAL',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!formData.name.trim() || formData.name.length < 2) {
      errs.name = 'Full name must be at least 2 characters.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.length < 3) {
      errs.subject = 'Subject must be at least 3 characters.';
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      errs.message = 'Message must be at least 10 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmissionStatus('idle');

    try {
      const response = await fetch('/api/v1/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmissionStatus('success');
        setStatusMessage(
          'Your message has been captured. The office of Mr Emmanuel will review your inquiry.'
        );
        setFormData({
          name: '',
          email: '',
          subject: '',
          type: 'GENERAL',
          message: '',
        });
      } else {
        setSubmissionStatus('error');
        setStatusMessage(
          data.error || 'Failed to transmit your message. Please check your network connection.'
        );
      }
    } catch {
      setSubmissionStatus('error');
      setStatusMessage('Network communication issue. Please try again shortly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <Container size="wide">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Contact' }]} className="mb-8" />

        {/* Page Header */}
        <div className="border-b border-border pb-10">
          <SectionHeading
            eyebrow="Official Inquiries"
            title="Contact & Engagements"
            description="Submit official invitations for keynote speaking, ministerial consultations, or general enquiries."
            align="left"
            size="lg"
            as="h1"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Guidelines Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="p-6 bg-card/60 space-y-4">
              <h3 className="font-serif text-lg font-bold text-foreground">
                Engagement Guidelines
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                To facilitate timely consideration of speaking mandates and executive invitations,
                please include dates, venue details, and the host institution in your message.
              </p>
              <div className="border-t border-border/50 pt-4 space-y-3 text-xs text-muted-foreground">
                <div>
                  <strong className="text-foreground block mb-0.5">Response Protocol:</strong>
                  All correspondence is reviewed systematically by executive administration.
                </div>
                <div>
                  <strong className="text-foreground block mb-0.5">Physical Address:</strong>
                  Official office address details will be provided upon appointment confirmation.
                </div>
              </div>
            </Card>

            <div className="rounded-md border border-border/60 p-4 text-xs text-muted-foreground">
              <strong className="text-foreground font-semibold">Integrity Notice: </strong>
              The Divine Heritage does not request sensitive financial credentials or passwords via contact channels.
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <Card className="p-6 sm:p-8 shadow-card">
              <CardHeader className="p-0 pb-6">
                <CardTitle className="text-xl">Transmit a Correspondence</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {submissionStatus === 'success' && (
                  <div className="mb-6">
                    <Alert variant="success">
                      <AlertTitle>Enquiry Transmitted</AlertTitle>
                      <AlertDescription>{statusMessage}</AlertDescription>
                    </Alert>
                  </div>
                )}

                {submissionStatus === 'error' && (
                  <div className="mb-6">
                    <Alert variant="destructive">
                      <AlertTitle>Notice</AlertTitle>
                      <AlertDescription>{statusMessage}</AlertDescription>
                    </Alert>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Input
                      label="Full Name *"
                      id="name"
                      placeholder="Your complete name"
                      value={formData.name}
                      error={errors.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                    <Input
                      label="Email Address *"
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      error={errors.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Select
                      label="Enquiry Category"
                      id="type"
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({ ...formData, type: e.target.value })
                      }
                      options={[
                        { value: 'GENERAL', label: 'General Message' },
                        { value: 'SPEAKING_INVITATION', label: 'Keynote / Speaking Invitation' },
                        { value: 'BOOK_ORDER', label: 'Publication & Library Order' },
                        { value: 'PROGRAMME_INQUIRY', label: 'Mentorship / Programme Inquiry' },
                      ]}
                    />

                    <Input
                      label="Subject *"
                      id="subject"
                      placeholder="Brief topic of correspondence"
                      value={formData.subject}
                      error={errors.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      required
                    />
                  </div>

                  <Textarea
                    label="Message *"
                    id="message"
                    rows={5}
                    placeholder="Provide relevant background, proposed dates, and particulars..."
                    value={formData.message}
                    error={errors.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    helperText="Please be as detailed and specific as possible."
                    required
                  />

                  <div className="pt-2">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full sm:w-auto px-8"
                      isLoading={isSubmitting}
                    >
                      Transmit Enquiry
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
