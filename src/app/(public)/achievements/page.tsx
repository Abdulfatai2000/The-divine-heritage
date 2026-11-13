import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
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
    <div className="pb-24">
      <PageHeader
        eyebrow="Honours & Milestones"
        title={
          <>
            The <em className="text-gold italic">record</em>
          </>
        }
        description="A chronicle of verified appointments, authorship milestones, and institutional citations marking the trajectory of Mr Emmanuel."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Milestone Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MILESTONES.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={index}
                className="group relative flex flex-col justify-between border-t-2 border-gold bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span className="font-mono tracking-wider uppercase">{item.category}</span>
                    <span className="rounded bg-secondary/80 px-2 py-0.5 font-mono text-gold font-medium">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-primary group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs font-medium text-gold/90">{item.issuer}</p>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-border/50 flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon className="h-4 w-4 text-gold" />
                  <span>Documented Heritage Record</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Heritage Principle & Inquiries */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center rounded-xl border border-border/70 bg-card/60 p-8 md:p-12">
          <div>
            <span className="eyebrow flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Standard of Authenticity
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-primary mt-2">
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
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:bg-primary/90"
            >
              Institutional Inquiries
              <ArrowRight className="h-4 w-4 text-gold" />
            </Link>
            <Link
              href="/books"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-border bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-gold"
            >
              Explore Publications
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
