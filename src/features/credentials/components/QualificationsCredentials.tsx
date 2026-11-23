'use client';

import React, { useState } from 'react';
import { CredentialCategory, CredentialItem } from '@/features/credentials/types';
import { CREDENTIALS, EXECUTIVE_PROFILE } from '@/data/credentials';
import { ExecutiveCvModal } from './ExecutiveCvModal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  GraduationCap,
  Award,
  Download,
  FileText,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

interface QualificationsCredentialsProps {
  title?: string;
  subtitle?: string;
  showCvButton?: boolean;
  className?: string;
}

export function QualificationsCredentials({
  title = 'Qualifications & Institutional Credentials',
  subtitle = 'Academic scholarship, professional fellowships, ministerial ordinations, and executive governance certifications held by Mr. Emmanuel.',
  showCvButton = true,
  className = '',
}: QualificationsCredentialsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  const categories = [
    { id: 'ALL', label: 'All Credentials' },
    { id: 'ACADEMIC_DEGREE', label: 'Academic Degrees' },
    { id: 'PROFESSIONAL_FELLOWSHIP', label: 'Professional Fellowships' },
    { id: 'MINISTERIAL_ORDINATION', label: 'Ministerial Ordinations' },
    { id: 'HONOUR_AWARD', label: 'Honours & Citations' },
  ];

  const filteredCredentials =
    activeCategory === 'ALL'
      ? CREDENTIALS
      : CREDENTIALS.filter((c) => c.category === activeCategory);

  return (
    <div className={`space-y-10 ${className}`}>
      {/* Section Header with CV Download Callout */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-border pb-8">
        <div>
          <p className="eyebrow">Academic & Professional Pedigree</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-primary">
            {title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Executive CV Actions */}
        {showCvButton && (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsCvModalOpen(true)}
              className="gap-2 text-xs h-10 px-4"
            >
              <FileText className="h-4 w-4 text-gold" />
              <span>View Executive CV</span>
            </Button>

            <a
              href={EXECUTIVE_PROFILE.cvDownloadUrl}
              download="mr-emmanuel-curriculum-vitae.pdf"
              className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-all shadow-sm"
            >
              <Download className="h-4 w-4" />
              <span>Download CV (PDF)</span>
            </a>

            <a
              href={EXECUTIVE_PROFILE.whatsAppDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-emerald-600/50 bg-emerald-600/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600/20 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Inquiries</span>
            </a>
          </div>
        )}
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2" aria-label="Credentials category filters">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-md border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                isSelected
                  ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                  : 'border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Credentials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCredentials.map((cred) => (
          <div
            key={cred.id}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 space-y-4 hover:border-gold/60 transition-all shadow-sm hover:shadow-card group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <Badge variant="outline" className="font-mono text-[10px]">
                  {cred.categoryLabel}
                </Badge>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-xs font-semibold text-gold">{cred.year}</span>
                  {cred.badgeText && (
                    <span className="rounded bg-gold/15 px-1.5 py-0.5 text-[9px] font-bold text-gold uppercase tracking-wider">
                      {cred.badgeText}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-primary group-hover:text-gold transition-colors leading-snug">
                  {cred.title}
                </h4>
                {cred.subtitle && (
                  <p className="text-xs font-serif italic text-muted-foreground mt-0.5">
                    {cred.subtitle}
                  </p>
                )}
              </div>

              <div className="space-y-1 text-xs">
                <span className="font-semibold text-foreground block">{cred.conferringBody}</span>
                {cred.location && (
                  <span className="text-muted-foreground block text-[11px]">{cred.location}</span>
                )}
              </div>

              {cred.citation && (
                <p className="text-xs text-muted-foreground leading-relaxed pt-1 border-t border-border/40">
                  {cred.citation}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border/60 pt-3 text-[11px]">
              <span className="text-muted-foreground italic truncate max-w-[170px]">
                {cred.field}
              </span>
              {cred.isVerified && (
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Verified</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* CV Interactive Modal */}
      <ExecutiveCvModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />
    </div>
  );
}

