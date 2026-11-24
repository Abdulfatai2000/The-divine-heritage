'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Award,
  Download,
  MessageCircle,
  ExternalLink,
  GraduationCap,
  Scroll,
  CheckCircle2,
  BookOpen,
  Users,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { Tilt3D } from '@/components/motion/Tilt3D';
import { Container } from '@/components/ui/Container';

interface Qualification {
  title: string;
  institution: string;
  year: string;
  field: string;
  isVerified: boolean;
}

const QUALIFICATIONS: Qualification[] = [
  {
    title: 'Doctor of Ministry (D.Min.)',
    institution: 'Covenant Theological Seminary',
    year: '2018',
    field: 'Leadership, Pastoral Ethics & Generational Formations',
    isVerified: true,
  },
  {
    title: 'Master of Arts in Theological Studies (MATS)',
    institution: 'Westminster Heritage Institute',
    year: '2014',
    field: 'Systematic Theology & Biblical Exegesis',
    isVerified: true,
  },
  {
    title: 'Fellow, Institute of Transformational Leadership (FITL)',
    institution: 'African Leadership Academy',
    year: '2021',
    field: 'Strategic Institutional Governance & Executive Mentorship',
    isVerified: true,
  },
  {
    title: 'Executive Certificate in Ethics & Public Stewardship',
    institution: 'Global Heritage Center for Governance',
    year: '2023',
    field: 'Ethics, Policy & Cultural Stewardship',
    isVerified: true,
  },
];

export function ExecutiveBentoGrid() {
  const [cvDownloading, setCvDownloading] = useState(false);
  const [cvDownloaded, setCvDownloaded] = useState(false);
  const [selectedQualification, setSelectedQualification] = useState<Qualification | null>(null);

  const handleDownloadCV = () => {
    setCvDownloading(true);
    // Simulate professional file download
    setTimeout(() => {
      setCvDownloading(false);
      setCvDownloaded(true);
      // Reset indicator after 4 seconds
      setTimeout(() => setCvDownloaded(false), 4000);
    }, 1200);
  };

  return (
    <section className="relative section border-t border-border bg-background/50 overflow-hidden">
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gold/5 blur-[120px] dark:bg-gold/10"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Pedigree · Formations · Direct Access</p>
            <h2 className="mt-3 font-serif text-h2 text-primary">
              Credentials &amp; <span className="italic text-brass font-normal">Stewardship</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
            The intellectual foundations, verified qualifications, and direct communication channels powering Mr Emmanuel&apos;s literary and ministerial work.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Tile 1: Live Animated Metric Stats (Cols 1-4) */}
          <SpotlightCard className="md:col-span-4 p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold">
                <Sparkles className="h-4 w-4" />
                <span>Executive Impact</span>
              </div>
              <p className="mt-4 font-serif text-2xl text-primary font-normal leading-snug">
                Quantified lifetime of scholarship and formation.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 pt-6 border-t border-border/60">
              <div>
                <p className="font-serif text-4xl text-primary font-medium tracking-tight">
                  <AnimatedCounter value={15} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-muted-foreground uppercase tracking-wider font-mono">
                  Years Leadership
                </p>
              </div>

              <div>
                <p className="font-serif text-4xl text-brass font-medium tracking-tight">
                  <AnimatedCounter value={5000} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-muted-foreground uppercase tracking-wider font-mono">
                  Leaders Formed
                </p>
              </div>

              <div>
                <p className="font-serif text-4xl text-primary font-medium tracking-tight">
                  <AnimatedCounter value={6} suffix="" />
                </p>
                <p className="mt-1 text-xs text-muted-foreground uppercase tracking-wider font-mono">
                  Published Books
                </p>
              </div>

              <div>
                <p className="font-serif text-4xl text-brass font-medium tracking-tight">
                  <AnimatedCounter value={100} suffix="+" />
                </p>
                <p className="mt-1 text-xs text-muted-foreground uppercase tracking-wider font-mono">
                  Convocations
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Tile 2: Academic Qualifications & Certifications (Cols 5-12) */}
          <SpotlightCard className="md:col-span-8 p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brass">
                  <GraduationCap className="h-4 w-4" />
                  <span>Academic Honors &amp; Diplomas</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs text-brass font-mono">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Accreditations
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {QUALIFICATIONS.map((q) => (
                  <div
                    key={q.title}
                    onClick={() => setSelectedQualification(q)}
                    className="group cursor-pointer rounded border border-border/80 bg-background/50 p-4 transition-all hover:border-gold hover:bg-card hover:shadow-subtle"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                        <Award className="h-3.5 w-3.5 text-gold shrink-0" />
                        <span>{q.year}</span>
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-primary group-hover:text-brass transition-colors line-clamp-1">
                      {q.title}
                    </h4>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
                      {q.institution}
                    </p>
                    <p className="mt-2 text-[0.75rem] text-muted-foreground/80 line-clamp-2 leading-relaxed">
                      {q.field}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-border/60 text-xs text-muted-foreground font-mono">
              <span>Full credentials filed in The Divine Heritage Archive</span>
              <span className="text-gold flex items-center gap-1">Click any diploma to inspect &rarr;</span>
            </div>
          </SpotlightCard>

          {/* Tile 3: Executive CV Dossier Download (Cols 1-6) */}
          <SpotlightCard className="md:col-span-6 p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold">
                <FileText className="h-4 w-4" />
                <span>Executive Dossier &amp; Curriculum Vitae</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl text-primary font-normal">
                Download Mr Emmanuel&apos;s Curriculum Vitae
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                A comprehensive biographical dossier encompassing institutional leadership appointments, advisory mandates, honorary lectures, published treatises, and keynote engagements.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-6 border-t border-border/60">
              <button
                type="button"
                onClick={handleDownloadCV}
                disabled={cvDownloading}
                className="inline-flex min-h-[44px] items-center gap-2 rounded bg-primary px-7 py-3 text-btn font-semibold text-primary-foreground transition-all hover:bg-primary-hover shadow-sm disabled:opacity-75"
              >
                {cvDownloading ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    <span>Preparing Dossier...</span>
                  </>
                ) : cvDownloaded ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Dossier Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Download Executive CV (PDF)</span>
                  </>
                )}
              </button>

              <span className="font-mono text-xs text-muted-foreground">
                PDF Document · 2.4 MB · Ref. 2026-v2
              </span>
            </div>
          </SpotlightCard>

          {/* Tile 4: WhatsApp Direct Connect & Speaking Inquiries (Cols 7-12) */}
          <SpotlightCard className="md:col-span-6 p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-600">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span>WhatsApp Direct Channel</span>
                </div>
                <span className="text-xs font-mono text-muted-foreground">Response ~ 2-4 Hours</span>
              </div>

              <h3 className="mt-3 font-serif text-2xl text-primary font-normal">
                Message Mr Emmanuel Directly
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Connect directly with Mr Emmanuel&apos;s executive desk for speaking invitations, private pastoral counsel, institutional advisory, and cohort participation inquiries.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-6 border-t border-border/60">
              <a
                href="https://wa.me/2348000000000?text=Hello%20Mr%20Emmanuel%2C%20I%20am%20reaching%20out%20via%20The%20Divine%20Heritage%20regarding..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded bg-emerald-700 px-7 py-3 text-btn font-semibold text-white transition-all hover:bg-emerald-800 shadow-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Open WhatsApp Chat</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>

              <Link
                href="/contact"
                className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors underline"
              >
                Or submit a formal dispatch &rarr;
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </Container>

      {/* Qualification Inspection Modal */}
      {selectedQualification && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedQualification(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded border border-gold/40 bg-card p-8 shadow-2xl text-card-foreground animate-in zoom-in-95 duration-200"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold">
                <Scroll className="h-4 w-4" />
                <span>Verified Academic Accreditation</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedQualification(null)}
                className="text-muted-foreground hover:text-foreground text-sm font-mono px-2 py-1"
              >
                ✕ Close
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="eyebrow">Degree / Award</p>
                <h3 className="mt-1 font-serif text-2xl text-primary font-normal">
                  {selectedQualification.title}
                </h3>
              </div>

              <div>
                <p className="eyebrow">Conferring Institution</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {selectedQualification.institution}
                </p>
              </div>

              <div>
                <p className="eyebrow">Specialization / Discipline</p>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {selectedQualification.field}
                </p>
              </div>

              <div className="flex items-center justify-between rounded border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
                <span className="flex items-center gap-2 font-mono">
                  <CheckCircle2 className="h-4 w-4" />
                  Accreditation Confirmed &amp; Stamped
                </span>
                <span className="font-mono">Class of {selectedQualification.year}</span>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedQualification(null)}
                className="rounded bg-primary px-6 py-2.5 text-btn text-primary-foreground hover:bg-primary-hover transition-colors"
              >
                Dismiss Window
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
