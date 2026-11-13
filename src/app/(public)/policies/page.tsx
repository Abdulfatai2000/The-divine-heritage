import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { Shield, FileText, ArrowRight, ExternalLink } from 'lucide-react';
import { PLATFORM_POLICIES } from '@/features/policies/data/policies-data';

export const metadata = {
  title: 'Policies, Terms & Privacy — The Divine Heritage',
  description: 'Official operational protocols, legal terms, and compliance policies governing engagement on The Divine Heritage.',
};

export default function PoliciesPage() {
  return (
    <div className="pb-24">
      <PageHeader
        eyebrow="Governance & Legal"
        title={
          <>
            Policies & <em className="text-gold italic">Terms</em>
          </>
        }
        intro="Operational protocols, intellectual property protections, and transactional terms governing The Divine Heritage platform."
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14">
        {/* Quick Anchor Navigation */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-6">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground mr-2">
            Sections:
          </span>
          {PLATFORM_POLICIES.map((policy) => (
            <a
              key={policy.id}
              href={`#${policy.slug}`}
              className="rounded-full bg-secondary/80 px-3.5 py-1.5 font-mono text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              {policy.title}
            </a>
          ))}
        </div>

        {/* Dedicated Quick Links for Privacy and Terms */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/privacy"
            className="flex items-center justify-between rounded-lg border border-border bg-card p-5 hover:border-gold transition-colors"
          >
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-gold" />
              <div>
                <p className="font-serif text-lg text-primary">Privacy Policy</p>
                <p className="text-xs text-muted-foreground">How we safeguard and handle your data</p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-gold" />
          </Link>

          <Link
            href="/terms"
            className="flex items-center justify-between rounded-lg border border-border bg-card p-5 hover:border-gold transition-colors"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-gold" />
              <div>
                <p className="font-serif text-lg text-primary">Terms of Sale</p>
                <p className="text-xs text-muted-foreground">Orders, deliveries, and fulfillment</p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-gold" />
          </Link>
        </div>

        {/* Policy Document Sections */}
        <div className="mt-14 space-y-12">
          {PLATFORM_POLICIES.map((policy, index) => (
            <section
              key={policy.id}
              id={policy.slug}
              className="scroll-mt-24 rounded-lg border border-border bg-card p-8 md:p-10 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-gold font-semibold">
                  Section 0{index + 1}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  Updated: {policy.lastUpdated}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl md:text-3xl text-primary font-normal">
                {policy.title}
              </h2>

              <p className="mt-3 text-sm font-serif italic text-muted-foreground">
                {policy.summary}
              </p>

              <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-foreground/90">
                {policy.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Help & Contact */}
        <div className="mt-16 rounded-xl border border-gold/40 bg-card p-8 text-center sm:p-10">
          <h3 className="font-serif text-2xl text-primary">
            Legal or Privacy Questions?
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground leading-relaxed">
            For specific inquiries regarding data processing, copyrights, or institutional usage rights,
            please reach out to our legal and administrative desk.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-none bg-primary px-6 py-3.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Contact Legal Administration
              <ExternalLink className="h-3.5 w-3.5 text-gold" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
