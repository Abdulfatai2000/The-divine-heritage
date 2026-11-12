import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PLATFORM_POLICIES } from '@/features/policies/data/policies-data';

export const metadata = {
  title: 'Policies, Terms & Privacy',
  description: 'Official operational protocols, legal terms, and compliance policies governing engagement on The Divine Heritage.',
};

export default function PoliciesPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container size="wide">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs items={[{ label: 'Policies' }]} className="mb-8" />

        {/* Page Header */}
        <div className="border-b border-border pb-10">
          <SectionHeading
            eyebrow="Governance & Integrity"
            title="Platform Policies & Terms"
            description="Comprehensive guidelines governing intellectual property, privacy, transactions, digital asset fulfillment, and user conduct across The Divine Heritage."
            align="left"
            size="lg"
            as="h1"
          />
        </div>

        {/* Legal Review Notice Banner */}
        <div className="mt-8">
          <Alert variant="warning">
            <AlertTitle>Notice: Draft Regulatory Framework</AlertTitle>
            <AlertDescription>
              The policies published below constitute the foundational operational framework for The Divine Heritage. 
              These documents are currently designated as <strong>Draft for Stakeholder & Legal Review</strong> pending formal ratification prior to commercial checkout activation.
            </AlertDescription>
          </Alert>
        </div>

        {/* Quick Navigation Anchor Bar */}
        <nav aria-label="Policy sections" className="mt-8 flex flex-wrap gap-2 border-b border-border pb-6">
          <span className="self-center text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-2">
            Jump to:
          </span>
          {PLATFORM_POLICIES.map((policy) => (
            <a
              key={policy.id}
              href={`#${policy.slug}`}
              className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {policy.title}
            </a>
          ))}
        </nav>

        {/* Policy Document Sections */}
        <div className="mt-12 space-y-12">
          {PLATFORM_POLICIES.map((policy, index) => (
            <section
              key={policy.id}
              id={policy.slug}
              className="scroll-mt-24 space-y-4"
              aria-labelledby={`heading-${policy.slug}`}
            >
              <Card>
                <CardHeader>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <CardTitle id={`heading-${policy.slug}`} className="text-xl sm:text-2xl font-serif">
                      {index + 1}. {policy.title}
                    </CardTitle>
                    <Badge variant="outline" className="w-fit">
                      {policy.lastUpdated}
                    </Badge>
                  </div>
                  <CardDescription className="text-base text-muted-foreground">
                    {policy.summary}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm sm:text-base leading-relaxed text-foreground/90">
                  {policy.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </CardContent>
              </Card>
            </section>
          ))}
        </div>

        {/* Inquiries & Governance Footer Contact */}
        <div className="mt-16 rounded-xl border border-border bg-card p-8 text-center sm:p-10">
          <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
            Questions Regarding Our Policies?
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm sm:text-base text-muted-foreground">
            If you have questions regarding intellectual property permissions, terms of engagement, or data privacy, please contact the administrative desk.
          </p>
          <div className="mt-6 flex justify-center">
            <Link href="/contact">
              <Button variant="primary">Contact Administrative Desk</Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
