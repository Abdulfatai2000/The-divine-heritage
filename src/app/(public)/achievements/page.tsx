import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata = {
  title: 'Milestones — The Divine Heritage',
  description: 'The milestones and record of Mr Emmanuel, being prepared for publication.',
};

const ENTRIES = [
  {
    category: 'Publication',
    status: 'In preparation',
    title: 'The books',
    summary:
      'Mr Emmanuel’s published titles and their publication history will be recorded here once the final catalogue is confirmed.',
  },
  {
    category: 'Programmes',
    status: 'In preparation',
    title: 'Formation & mentorship',
    summary:
      'Cohorts, masterclasses and teaching engagements will be chronicled here as each programme is confirmed and completed.',
  },
  {
    category: 'Recognition',
    status: 'Awaiting documentation',
    title: 'Honours & citations',
    summary:
      'Any honours, appointments or citations will be published only with supporting documentation supplied by Mr Emmanuel.',
  },
] as const;

export default function AchievementsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Milestones"
        title={
          <>
            The <span className="text-gradient">record</span>
          </>
        }
        intro="A chronicle in preparation — to be completed from Mr Emmanuel’s own documents, and published only once verified."
      />

      <section className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
        <Container size="wide" className="relative z-[2] py-20 md:py-28">
          <div className="space-y-5">
            {ENTRIES.map((item, i) => (
              <ScrollReveal key={item.title} delayMs={i * 110} distance={20}>
                <article className="lift clip-corner relative grid gap-5 overflow-hidden border border-primary/15 bg-card p-8 shadow-card md:grid-cols-12 md:items-center md:gap-6 md:p-10">
                  <span className="font-display text-4xl font-bold text-brass md:col-span-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="md:col-span-5">
                    <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-brass">
                      {item.category}
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl">
                      {item.title}
                    </h2>
                  </div>
                  <p className="leading-relaxed text-muted-foreground md:col-span-4">
                    {item.summary}
                  </p>
                  <p className="md:col-span-2 md:text-right"><span className="clip-tag inline-block bg-secondary px-3 py-1.5 font-sans text-[0.65rem] font-bold uppercase tracking-[0.18em] text-primary">
                    {item.status}</span>
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal distance={24}>
            <div className="aurora grid-overlay clip-corner relative mt-16 overflow-hidden p-8 text-ink-foreground shadow-editorial sm:p-12">
              <div className="relative z-[2] grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-8">
                  <p className="eyebrow">Standard of authenticity</p>
                  <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl">
                    Nothing here is invented, and nothing is claimed before it
                    can be shown.
                  </h2>
                  <p className="mt-4 max-w-xl leading-relaxed text-ink-foreground/72">
                    The Divine Heritage does not manufacture accolades. Each entry
                    on this page will be added from verified documentation, in
                    its proper season.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 md:col-span-4 md:justify-end">
                  <Link href="/books" className="btn btn-gold">
                    Explore publications
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  <Link href="/contact" className="btn btn-line text-ink-foreground">
                    Enquire
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
