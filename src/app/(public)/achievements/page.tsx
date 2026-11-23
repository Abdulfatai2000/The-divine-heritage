import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { Award, BookOpen, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Honours & Milestones — The Divine Heritage',
  description: 'Verified recognitions, academic citations, and leadership milestones of Mr Emmanuel.',
};

const MILESTONES = [
  {
    category: 'Publication & Intellectual Work',
    year: '2024',
    title: 'Release of "The Final Year Chronicles"',
    issuer: 'The Divine Heritage Publishing',
    summary:
      'The seminal work documenting the emotional, academic, and spiritual navigation of final-year undergraduate studies, authored to mentor emerging African scholars.',
    icon: BookOpen,
  },
  {
    category: 'Leadership & Public Service',
    year: 'Ongoing',
    title: 'Founder & Stewarding Director',
    issuer: 'The Divine Heritage Initiative',
    summary:
      'Guiding a multi-faceted platform spanning intellectual writing, ethical leadership development, and high-impact digital solutions across university and community ecosystems.',
    icon: ShieldCheck,
  },
  {
    category: 'Academic & Creative Scholarship',
    year: 'Archive',
    title: 'Verified Scholarly & Creative Citations',
    issuer: 'Academic & Ministry Registries',
    summary:
      'Documented papers, keynote addresses, and creative direction portfolios reflecting sustained dedication to excellence, character, and purposeful advancement.',
    icon: Award,
  },
];

export default function AchievementsPage() {
  return (
    <div className="font-sans">
      <PageHeader
        eyebrow="Honours & Milestones"
        title={
          <>
            The <em className="text-gold italic font-serif">record</em>
          </>
        }
        description="A chronicle of verified appointments, authorship milestones, and institutional citations marking the trajectory of Mr Emmanuel."
      />

      <div className="section bg-background">
        <Container size="wide">
          {/* Milestone Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MILESTONES.map((item, index) => {
              const Icon = item.icon;
              return (
                <article
                  key={index}
                  className="group relative flex flex-col justify-between rounded border-t-2 border-gold border-x border-b border-border bg-card p-8 transition-all duration-200 hover:shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span className="tracking-wider uppercase font-semibold">{item.category}</span>
                      <span className="rounded bg-secondary/80 px-2.5 py-0.5 text-xs text-brass font-semibold lining-nums tabular-nums">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="font-serif text-h3 text-primary group-hover:text-brass transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-brass">{item.issuer}</p>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-border/50 flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon className="h-4 w-4 text-brass" strokeWidth={1.5} />
                    <span>Documented Heritage Record</span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Heritage Principle & Inquiries */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center rounded border border-border/70 bg-card p-8 md:p-12 shadow-subtle">
            <div>
              <span className="eyebrow flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-brass" strokeWidth={1.5} />
                Standard of Authenticity
              </span>
              <h3 className="font-serif text-h2 text-primary mt-2">
                Every milestone is verified and publicly accountable.
              </h3>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                In accordance with The Divine Heritage charter, we never manufacture accolades,
                simulated awards, or fictional achievements. Every entry is subject to verified documentation
                and institutional validation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:justify-end gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-primary px-6 py-2.5 text-btn font-semibold text-primary-foreground uppercase tracking-[0.08em] shadow-sm transition-all hover:bg-primary-hover"
              >
                <span>Institutional Inquiries</span>
                <ArrowRight className="h-4 w-4 text-gold" strokeWidth={1.5} />
              </Link>
              <Link
                href="/books"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded border border-border bg-background px-6 py-2.5 text-btn font-semibold text-foreground uppercase tracking-[0.08em] transition-colors hover:border-gold"
              >
                Explore Publications
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
