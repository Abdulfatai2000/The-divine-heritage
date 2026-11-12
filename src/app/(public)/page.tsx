import Link from 'next/link';
import { SITE_CONFIG, FEATURE_FLAGS } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { ABOUT_PILLARS, BIOGRAPHY_SUMMARY } from '@/features/content/data/about-data';
import { PUBLICATIONS_CATALOGUE } from '@/features/products/data/books-data';
import { ARTICLES_CATALOGUE } from '@/features/writing/data/articles-data';

export const metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
};

export default function HomePage() {
  const featuredPublication = PUBLICATIONS_CATALOGUE[0];
  const featuredArticles = ARTICLES_CATALOGUE.slice(0, 2);

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-heritage-navy-950 py-24 text-white sm:py-32 lg:py-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,160,89,0.18),transparent_55%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(15,30,54,0.6),transparent_60%)] pointer-events-none" />

        <Container size="wide" className="relative">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <span className="inline-block font-serif text-xs font-semibold tracking-brand text-heritage-gold-400 uppercase">
              The Official Platform of Mr Emmanuel
            </span>
            <h1 className="font-serif text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl sm:leading-tight">
              THE DIVINE HERITAGE
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-heritage-navy-200 sm:text-lg lg:text-xl font-normal">
              A consecrated destination dedicated to visionary leadership, literary publications,
              and the enduring stewardship of divine purpose.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link href="/books">
                <Button size="lg" className="px-8 shadow-elevated">
                  Explore Publications
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-heritage-navy-700 text-white hover:bg-heritage-navy-900/80 hover:text-white"
                >
                  Discover The Vision
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Brand Introduction & Core Mission */}
      <section className="py-20 sm:py-28 bg-background border-b border-border/60">
        <Container size="default">
          <div className="text-center space-y-4">
            <SectionHeading
              eyebrow="Introduction & Mandate"
              title="Enduring Truth for Purposeful Leadership"
              description="Constructing generational foundations through the convergence of spiritual depth, moral fortitude, and executive excellence."
              size="lg"
            />
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {ABOUT_PILLARS.map((pillar) => (
              <Card key={pillar.number} className="flex flex-col hover:border-primary/50 transition-colors">
                <CardHeader>
                  <span className="font-serif text-3xl font-bold text-primary">
                    {pillar.number}
                  </span>
                  <CardTitle className="mt-2 text-xl">{pillar.title}</CardTitle>
                  <CardDescription className="mt-2 leading-relaxed">
                    {pillar.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Featured Biography & Profile Section */}
      <section className="py-20 sm:py-28 bg-heritage-cream-50 dark:bg-heritage-navy-900/30">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Portrait Asset Placeholder */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-lg border border-border bg-card shadow-card flex flex-col items-center justify-center p-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                  <span className="font-serif text-2xl font-bold">ME</span>
                </div>
                <h4 className="font-serif text-lg font-bold text-foreground">
                  Mr Emmanuel
                </h4>
                <p className="mt-1 text-xs text-muted-foreground uppercase tracking-widest">
                  Author & Minister
                </p>
                <div className="mt-6 rounded-md border border-dashed border-border px-3 py-2 text-[11px] text-muted-foreground max-w-xs">
                  Official portrait photography awaiting stakeholder approval
                </div>
              </div>
            </div>

            {/* Profile Narrative Summary */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
                Profile & Mission
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Dedicated to Divine Excellence and Generational Impact
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>{BIOGRAPHY_SUMMARY.intro}</p>
                <p>{BIOGRAPHY_SUMMARY.mission}</p>
                <div className="rounded-md border-l-4 border-primary bg-background/60 p-4 text-xs italic text-muted-foreground">
                  {BIOGRAPHY_SUMMARY.narrativeNote}
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link href="/about">
                  <Button variant="secondary" size="md">
                    Read Complete Profile
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="md">
                    Speaking Enquiries
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Featured Publications Spotlight */}
      <section className="py-20 sm:py-28 bg-background border-y border-border">
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
                Literary Works
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Featured Publication Spotlight
              </h2>
            </div>
            <Link href="/books" className="mt-4 md:mt-0">
              <Button variant="outline" size="sm">
                View All Publications &rarr;
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            {/* Book Cover Presentation */}
            <div className="md:col-span-5 lg:col-span-4">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-md border border-border bg-card shadow-elevated flex flex-col items-center justify-center p-6 text-center">
                <span className="font-serif text-xs tracking-brand text-primary uppercase">
                  Volume In Preparation
                </span>
                <h3 className="mt-4 font-serif text-xl font-bold text-foreground">
                  {featuredPublication.title}
                </h3>
                <span className="mt-2 text-xs text-muted-foreground">
                  By Mr Emmanuel
                </span>
                <Badge variant="outline" className="mt-6 text-[10px]">
                  Upcoming Release
                </Badge>
              </div>
            </div>

            {/* Publication Details */}
            <div className="md:col-span-7 lg:col-span-8 space-y-5">
              <div className="flex items-center gap-2">
                <Badge variant="default">Prospective Release</Badge>
                <span className="text-xs text-muted-foreground">
                  Formats: Digital & Paperback discussed
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold sm:text-3xl text-foreground">
                {featuredPublication.title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                {featuredPublication.summary}
              </p>
              <div className="rounded-md border border-border/80 bg-muted/30 p-4 text-xs text-muted-foreground">
                <strong className="text-foreground font-semibold">Stakeholder Status: </strong>
                {featuredPublication.notes}
              </div>
              <div className="pt-2">
                <Link href="/books">
                  <Button variant="primary">
                    Learn More About Publications
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Selected Writing & Editorial Essays */}
      <section className="py-20 sm:py-28 bg-heritage-cream-50 dark:bg-heritage-navy-900/20">
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
                Thought Leadership
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Essays & Editorial Reflections
              </h2>
            </div>
            <Link href="/writing" className="mt-4 md:mt-0">
              <Button variant="outline" size="sm">
                Explore All Writing &rarr;
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredArticles.map((article) => (
              <Card key={article.id} className="flex flex-col justify-between hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span className="font-semibold text-primary">{article.category}</span>
                    <span>{article.readingTimeMinutes} min read</span>
                  </div>
                  <CardTitle className="text-xl">
                    <Link href={`/writing/${article.slug}`} className="hover:text-primary transition-colors">
                      {article.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="mt-3 line-clamp-3 text-sm leading-relaxed">
                    {article.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link
                    href={`/writing/${article.slug}`}
                    className="inline-flex items-center text-xs font-semibold tracking-wider text-primary hover:underline uppercase"
                  >
                    Read Discourse &rarr;
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Optional Programmes Section (Conditional per PRD Section 20.3) */}
      {FEATURE_FLAGS.enableProgrammesSection && (
        <section className="py-20 bg-background border-b border-border">
          <Container size="default">
            <SectionHeading
              eyebrow="Formation"
              title="Programmes & Mentorship"
              description="Curated intensives and cohorts designed to nurture principled leaders."
            />
          </Container>
        </section>
      )}

      {/* 7. Engagement & Newsletter Call-to-Action */}
      <section className="py-20 sm:py-28 bg-heritage-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.12),transparent_70%)] pointer-events-none" />
        <Container size="narrow" className="relative text-center space-y-6">
          <span className="font-serif text-xs font-semibold tracking-brand text-heritage-gold-400 uppercase">
            Official Inquiries
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl text-white">
            Engage With The Divine Heritage
          </h2>
          <p className="text-base text-heritage-navy-200 leading-relaxed max-w-xl mx-auto">
            Whether extending an invitation for a keynote address, submitting an enquiry regarding
            upcoming publications, or joining our communications registry, we welcome your correspondence.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="px-8 shadow-elevated">
                Submit an Official Enquiry
              </Button>
            </Link>
            <Link href="/store">
              <Button
                variant="outline"
                size="lg"
                className="border-heritage-navy-700 text-white hover:bg-heritage-navy-900"
              >
                Browse Resource Store
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
