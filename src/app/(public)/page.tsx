import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { books, works, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
import { Container } from '@/components/ui/Container';
import { ProgrammesSection } from '@/features/programmes/components/ProgrammesSection';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata = {
  title: 'The Divine Heritage — Books, Work & Ideas of Mr Emmanuel',
  description: 'The official home of Mr Emmanuel: published books, creative portfolio and programmes.',
};

export default function HomePage() {
  const featuredBooks = books.slice(0, 4);
  const featuredWorks = works.slice(0, 3);

  return (
    <div className="flex flex-col font-sans">
      {/* I · Hero Section */}
      <section className="relative section bg-background overflow-hidden">
        {/* Ambient Heritage Study Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-[0.06] dark:opacity-[0.1] mix-blend-multiply dark:mix-blend-luminosity filter blur-[0.4px]"
          style={{ backgroundImage: `url('/images/general/heritage-study-bg.jpg')` }}
        />
        <Container size="wide" className="relative z-10 grid items-center gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <ScrollReveal direction="up" distance={24} delayMs={50}>
              <p className="eyebrow">I · A legacy in words and work</p>
              <h1 className="display mt-6 text-primary">
                Ideas that <em className="text-gold italic font-serif">outlive</em> the moment.
              </h1>
              <p className="mt-8 max-w-xl text-lead text-muted-foreground leading-relaxed">
                The Divine Heritage is the home of Mr Emmanuel&apos;s books, creative projects and teachings — crafted to inspire purpose, faith and excellence.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/books"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-primary px-7 py-3 text-btn font-semibold text-primary-foreground transition-all hover:bg-primary-hover shadow-sm"
                >
                  <span>Explore the books</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center rounded border border-primary px-7 py-3 text-btn font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  Meet Mr Emmanuel
                </Link>
              </div>
            </ScrollReveal>
          </div>
          <div className="relative md:col-span-5">
            <ScrollReveal direction="up" distance={32} delayMs={150}>
              <div className="relative">
                <div className="absolute -left-4 -top-4 h-full w-full border border-gold" />
                <img
                  src="/images/profile/Emmanuel-pic.jpg"
                  alt="Portrait of Mr Emmanuel"
                  className="relative aspect-portrait w-full object-cover rounded-none"
                />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* II · Programmes & Executive Formations Section */}
      <section className="section border-t border-border bg-secondary/30">
        <Container size="wide">
          <ScrollReveal direction="up" distance={28}>
            <ProgrammesSection
              eyebrow="II · Programmes & Formations"
              title="Programmes & Formations"
              subtitle="Equipping leaders, authors, and scholars through rigorous masterclasses, cohorts, and theological intensives convened by Mr Emmanuel."
              limitUpcoming={2}
            />
            <div className="mt-14 text-center">
              <Link
                href="/programmes"
                className="inline-flex min-h-[44px] items-center gap-2 rounded border border-primary px-8 py-3.5 text-btn font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground shadow-sm group"
              >
                <span>View All Programmes & Cohorts</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </Link>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* III · Publications Section */}
      <section className="bg-ink section text-ink-foreground">
        <Container size="wide">
          <ScrollReveal direction="up" distance={20}>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">III · Publications</p>
                <h2 className="mt-4 font-serif text-h2 text-ink-foreground">
                  Featured books
                </h2>
              </div>
              <Link
                href="/books"
                className="hidden text-sm font-semibold uppercase tracking-wider text-gold hover:underline md:block transition-colors"
              >
                View all books &rarr;
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
            {featuredBooks.map((b, index) => (
              <ScrollReveal key={b.slug} delayMs={index * 80} distance={20}>
                <Link href={`/books/${b.slug}`} className="group block">
                  <BookCover src={b.cover} alt={b.title} className="aspect-book" />
                  <h3 className="mt-5 font-serif text-h3 text-ink-foreground transition-colors group-hover:text-gold line-clamp-2">
                    {b.title}
                  </h3>
                  <p className="price mt-1.5 text-sm font-sans font-medium text-gold lining-nums tabular-nums">
                    {naira(b.price)}
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* IV · Vision Quote Section */}
      <section className="relative section overflow-hidden bg-background text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-[0.045] dark:opacity-[0.08] mix-blend-multiply dark:mix-blend-luminosity filter blur-[0.4px]"
          style={{ backgroundImage: `url('/images/general/heritage-study-bg.jpg')` }}
        />
        <Container size="narrow" className="relative z-10">
          <ScrollReveal direction="up" distance={24} delayMs={80}>
            <p className="eyebrow">IV · Vision</p>
            <blockquote className="mt-8 font-serif text-2xl sm:text-3xl md:text-4xl italic leading-snug text-primary">
              &ldquo;Every gift we carry is an inheritance — meant to be multiplied, shared and passed on.&rdquo;
            </blockquote>
            <p className="mt-6 text-xs font-sans font-semibold tracking-brand text-muted-foreground uppercase">
              — MR EMMANUEL
            </p>
          </ScrollReveal>
        </Container>
      </section>

      {/* V · Selected Work Section */}
      <section className="section border-t border-border bg-background">
        <Container size="wide">
          <ScrollReveal direction="up" distance={20}>
            <p className="eyebrow">V · Selected work</p>
            <h2 className="mt-4 font-serif text-h2 text-primary">
              Creative portfolio
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featuredWorks.map((w, index) => (
              <ScrollReveal key={w.slug} delayMs={index * 100} distance={20}>
                <Link href={`/portfolio/${w.slug}`} className="group block">
                  <div className="aspect-portrait overflow-hidden bg-muted">
                    <img
                      src={w.cover}
                      alt={w.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 rounded-none"
                    />
                  </div>
                  <p className="eyebrow mt-5">{w.category}</p>
                  <h3 className="mt-2 font-serif text-h3 text-primary transition-colors group-hover:text-brass line-clamp-2">
                    {w.title}
                  </h3>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* VI · Call to Action Banner */}
      <section className="relative overflow-hidden bg-secondary py-16 md:py-24 border-t border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-[0.05] dark:opacity-[0.08] mix-blend-multiply dark:mix-blend-luminosity filter blur-[0.4px]"
          style={{ backgroundImage: `url('/images/general/heritage-study-bg.jpg')` }}
        />
        <Container size="wide" className="relative z-10">
          <ScrollReveal direction="up" distance={24}>
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <h2 className="max-w-2xl font-serif text-h2 text-primary">
                Have a project, speaking request or partnership in mind?
              </h2>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center rounded bg-primary px-8 py-3.5 text-btn font-semibold text-primary-foreground transition-all hover:bg-primary-hover shadow-sm shrink-0"
              >
                Get in touch
              </Link>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
