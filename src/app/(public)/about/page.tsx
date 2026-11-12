import { SITE_CONFIG } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Divider } from '@/components/ui/Divider';
import { CORE_VALUES, ABOUT_PILLARS, BIOGRAPHY_SUMMARY } from '@/features/content/data/about-data';

export const metadata = {
  title: 'About Mr Emmanuel',
  description: 'Learn about the life, vision, and ministry of Mr Emmanuel.',
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container size="wide">
        {/* Breadcrumbs Navigation */}
        <Breadcrumbs items={[{ label: 'About' }]} className="mb-8" />

        {/* Page Header */}
        <div className="border-b border-border pb-10">
          <SectionHeading
            eyebrow="Biography & Vision"
            title="About Mr Emmanuel"
            description="Author, speaker, and minister dedicated to divine excellence, principled leadership, and generational stewardship."
            align="left"
            size="lg"
            as="h1"
          />
        </div>

        {/* Profile Grid: Portrait & Introduction */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Portrait Placeholder */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-lg border border-border bg-card p-6 shadow-card space-y-6 text-center">
              <div className="aspect-[4/5] w-full rounded-md border border-dashed border-border bg-muted/30 flex flex-col items-center justify-center p-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-3">
                  <span className="font-serif text-xl font-bold">ME</span>
                </div>
                <span className="font-serif text-sm font-bold text-foreground">
                  Mr Emmanuel
                </span>
                <span className="text-[11px] text-muted-foreground uppercase tracking-wider mt-1">
                  Author & Minister
                </span>
                <p className="mt-4 text-[11px] text-muted-foreground max-w-xs border-t border-border/60 pt-3">
                  Official photography is undergoing archival selection and will be published upon stakeholder approval.
                </p>
              </div>

              <div className="text-left space-y-3 pt-2 text-xs">
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Platform</span>
                  <span className="font-medium text-foreground">{SITE_CONFIG.name}</span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Role</span>
                  <span className="font-medium text-foreground">Author & Speaker</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Stewardship Focus</span>
                  <span className="font-medium text-foreground">Leadership & Ministry</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Narrative */}
          <div className="lg:col-span-7 space-y-12">
            {/* Personal Introduction & Vision */}
            <section className="space-y-4">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
                Vision & Mandate
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {BIOGRAPHY_SUMMARY.intro}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {BIOGRAPHY_SUMMARY.mission}
              </p>
              <div className="rounded-lg border-l-4 border-primary bg-muted/40 p-4 text-xs italic text-muted-foreground">
                {BIOGRAPHY_SUMMARY.narrativeNote}
              </div>
            </section>

            <Divider variant="subtle" />

            {/* Core Pillars of Work */}
            <section className="space-y-6">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
                Foundational Expressions of Work
              </h2>
              <div className="grid grid-cols-1 gap-6">
                {ABOUT_PILLARS.map((pillar) => (
                  <Card key={pillar.number} className="bg-card/60">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <span className="font-serif text-lg font-bold text-primary">
                          {pillar.number}
                        </span>
                        <CardTitle className="text-lg">{pillar.title}</CardTitle>
                      </div>
                      <CardContent className="px-0 pt-2 pb-0 text-sm text-muted-foreground leading-relaxed">
                        {pillar.description}
                      </CardContent>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>

            <Divider variant="subtle" />

            {/* Values & Guiding Principles */}
            <section className="space-y-6">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
                Values & Guiding Principles
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CORE_VALUES.map((val) => (
                  <div key={val.title} className="rounded-md border border-border p-4 bg-card/40 space-y-1">
                    <h3 className="font-serif text-sm font-bold text-foreground">
                      {val.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  );
}
