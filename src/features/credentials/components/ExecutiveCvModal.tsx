'use client';

import React from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { EXECUTIVE_PROFILE, CREDENTIALS } from '@/data/credentials';
import {
  Download,
  GraduationCap,
  Award,
  Briefcase,
  MapPin,
  Mail,
  MessageCircle,
} from 'lucide-react';

interface ExecutiveCvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExecutiveCvModal({ isOpen, onClose }: ExecutiveCvModalProps) {
  const profile = EXECUTIVE_PROFILE;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Curriculum Vitae & Executive Profile"
      description="Authorized Professional Dossier • Mr. Emmanuel"
    >
      <div className="space-y-6 pt-2 text-foreground text-xs leading-relaxed max-h-[75vh] overflow-y-auto pr-1 font-sans">
        {/* Profile Card */}
        <div className="rounded border border-gold/40 bg-card p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border/80 pb-3">
            <div>
              <span className="eyebrow block">Curriculum Vitae</span>
              <h3 className="font-serif text-h3 text-primary mt-1">{profile.fullName}</h3>
              <p className="text-xs text-brass font-medium">{profile.designation}</p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={profile.cvDownloadUrl}
                download="mr-emmanuel-curriculum-vitae.pdf"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded bg-primary px-4 py-2 text-btn font-semibold text-primary-foreground hover:bg-primary-hover transition-colors shadow-sm uppercase tracking-[0.08em]"
              >
                <Download className="h-4 w-4" strokeWidth={1.5} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed text-sm">{profile.summary}</p>

          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-1 border-t border-border/60">
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-brass" strokeWidth={1.5} />
              {profile.location}
            </span>
            <span className="flex items-center gap-1">
              <Mail className="h-4 w-4 text-brass" strokeWidth={1.5} />
              {profile.emailContact}
            </span>
          </div>
        </div>

        {/* Academic Degrees & Theological Accreditations */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-sans text-sm font-semibold text-primary">
            <GraduationCap className="h-4 w-4 text-brass" strokeWidth={1.5} />
            <span>Academic Qualifications & Higher Education</span>
          </div>

          <div className="space-y-2.5">
            {CREDENTIALS.filter((c) => c.category === 'ACADEMIC_DEGREE').map((cred) => (
              <div key={cred.id} className="rounded border border-border bg-muted/20 p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-sans text-sm font-semibold text-primary">{cred.title}</h4>
                  <Badge variant="outline" className="text-xs">
                    {cred.year}
                  </Badge>
                </div>
                <div className="text-xs text-muted-foreground font-medium">
                  {cred.conferringBody} {cred.location ? `• ${cred.location}` : ''}
                </div>
                {cred.citation && (
                  <p className="text-xs text-foreground/80 italic">{cred.citation}</p>
                )}
                {cred.verificationRef && (
                  <span className="text-xs text-muted-foreground block pt-0.5">
                    Verification ID: {cred.verificationRef}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Professional Fellowships & Licensures */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-sans text-sm font-semibold text-primary">
            <Award className="h-4 w-4 text-brass" strokeWidth={1.5} />
            <span>Professional Fellowships & Board Accreditations</span>
          </div>

          <div className="space-y-2.5">
            {CREDENTIALS.filter(
              (c) =>
                c.category === 'PROFESSIONAL_FELLOWSHIP' ||
                c.category === 'EXECUTIVE_CERTIFICATE' ||
                c.category === 'MINISTERIAL_ORDINATION'
            ).map((cred) => (
              <div key={cred.id} className="rounded border border-border bg-muted/20 p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-sans text-sm font-semibold text-primary">{cred.title}</h4>
                  <span className="text-xs text-brass font-bold">{cred.badgeText}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {cred.conferringBody} ({cred.year})
                </div>
                {cred.citation && (
                  <p className="text-xs text-foreground/80 leading-relaxed">{cred.citation}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Career & Institutional Milestones */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-sans text-sm font-semibold text-primary">
            <Briefcase className="h-4 w-4 text-brass" strokeWidth={1.5} />
            <span>Executive & Ministerial Appointments</span>
          </div>

          <div className="space-y-2.5">
            {profile.careerHighlights.map((hl, i) => (
              <div key={i} className="rounded border border-border bg-card p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">{hl.role}</span>
                  <span className="text-xs text-muted-foreground">{hl.period}</span>
                </div>
                <span className="text-xs font-sans text-brass block font-semibold">{hl.organization}</span>
                <p className="text-xs text-muted-foreground leading-relaxed">{hl.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Competencies */}
        <div className="space-y-2">
          <span className="eyebrow block">Core Competencies & Vocational Focus</span>
          <div className="flex flex-wrap gap-1.5">
            {profile.competencies.map((comp, i) => (
              <Badge key={i} variant="outline" className="text-xs py-1">
                {comp}
              </Badge>
            ))}
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border pt-4">
          <a
            href={profile.whatsAppDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            <span>Direct WhatsApp Inquiry</span>
          </a>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            <a
              href={profile.cvDownloadUrl}
              download="mr-emmanuel-curriculum-vitae.pdf"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded bg-primary px-5 py-2.5 text-btn font-semibold text-primary-foreground hover:bg-primary-hover transition-colors uppercase tracking-[0.08em]"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              <span>Download Official CV (PDF)</span>
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
