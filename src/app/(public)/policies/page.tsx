import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { Shield, FileText, ArrowRight, ExternalLink } from 'lucide-react';
import { PLATFORM_POLICIES } from '@/features/policies/data/policies-data';

export const metadata = {
  title: 'Policies, Terms & Privacy — The Divine Heritage',
  description: 'Official operational protocols, legal terms, and compliance policies governing engagement on The Divine Heritage.',
};

export default function PoliciesPage() {
  return (
    <div className="font-sans">
      <PageHeader
        eyebrow="Governance & Legal"
        title={
          <>
            Policies & <em className="text-gold italic font-serif">Terms</em>
          </>
        }
        intro="Operational protocols, intellectual property protections, and transactional terms governing The Divine Heritage platform."
      />

      <div className="section bg-background">
        <Container size="narrow">
          {/* Quick Anchor Navigation */}
          <div className="flex flex-wrap items-center gap-2 border-b border-border pb-6">
            <span className="text-xs uppercase tracking-wider text-muted-foreground mr-2 font-semibold">
              Sections:
            </span>
            {PLATFORM_POLICIES.map((policy) => (
              <a
                key={policy.id}
                href={`#${policy.slug}`}
                className="rounded-full bg-secondary/80 px-3.5 py-1.5 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors font-medium"
              >
                {policy.title}
              </a>
            ))}
          </div>

          {/* Dedicated Quick Links for Privacy and Terms */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/privacy"
              className="flex items-center justify-between rounded border border-border bg-card p-5 hover:border-gold transition-colors shadow-subtle"
            >
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-brass" strokeWidth={1.5} />
                <div>
                  <p className="font-serif text-h3 text-primary">Privacy Policy</p>
                  <p className="text-xs text-muted-foreground">How we safeguard and handle your data</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-brass" strokeWidth={1.5} />
            </Link>

            <Link
              href="/terms"
              className="flex items-center justify-between rounded border border-border bg-card p-5 hover:border-gold transition-colors shadow-subtle"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-brass" strokeWidth={1.5} />
                <div>
                  <p className="font-serif text-h3 text-primary">Terms of Sale</p>
                  <p className="text-xs text-muted-foreground">Orders, deliveries, and fulfillment</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-brass" strokeWidth={1.5} />
            </Link>
          </div>

          {/* Policy Document Sections */}
          <div className="mt-14 space-y-12">
            {PLATFORM_POLICIES.map((policy, index) => (
              <section
                key={policy.id}
                id={policy.slug}
                className="scroll-mt-24 rounded border border-border bg-card p-8 md:p-10 shadow-subtle"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
                  <span className="text-xs uppercase tracking-wider text-brass font-semibold">
                    Section 0{index + 1}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Updated: {policy.lastUpdated}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-h2 text-primary font-normal">
                  {policy.title}
                </h2>

                <p className="mt-3 text-sm font-sans italic text-muted-foreground">
                  {policy.summary}
                </p>

                <div className="mt-6 space-y-4 text-body leading-relaxed text-foreground/90">
                  {policy.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Help & Contact */}
          <div className="mt-16 rounded border border-gold/40 bg-card p-8 text-center sm:p-10 shadow-subtle">
            <h3 className="font-serif text-h3 text-primary">
              Legal or Privacy Questions?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground leading-relaxed">
              For specific inquiries regarding data processing, copyrights, or institutional usage rights,
              please reach out to our legal and administrative desk.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded bg-primary px-7 py-3 text-btn font-semibold text-primary-foreground hover:bg-primary-hover uppercase tracking-[0.08em] shadow-sm transition-colors"
              >
                <span>Contact Legal Administration</span>
                <ExternalLink className="h-4 w-4 text-gold" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
