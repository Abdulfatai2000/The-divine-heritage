import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { books, works, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
import { ProgrammesSection } from '@/features/programmes/components/ProgrammesSection';

export const metadata = {
  title: 'The Divine Heritage — Books, Work & Ideas of Mr Emmanuel',
  description: 'The official home of Mr Emmanuel: published books, creative portfolio and programmes.',
};

export default function HomePage() {
  const featuredBooks = books.slice(0, 4);
  const featuredWorks = works.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* I · Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7 rise">
          <p className="eyebrow">I · A legacy in words and work</p>
          <h1 className="mt-6 text-5xl leading-[1.02] text-primary md:text-8xl font-serif">
            Ideas that <em className="text-gold italic">outlive</em> the moment.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
            The Divine Heritage is the home of Mr Emmanuel&apos;s books, creative projects and teachings — crafted to inspire purpose, faith and excellence.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
            >
              Explore the books <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center border border-primary px-7 py-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Meet Mr Emmanuel
            </Link>
          </div>
        </div>
        <div className="relative md:col-span-5">
          <div className="absolute -left-4 -top-4 h-full w-full border border-gold" />
          <img
            src="/images/profile/Emmanuel-pic.jpg"
            alt="Portrait placeholder for Mr Emmanuel"
            className="relative aspect-[4/5] w-full object-cover"
          />
        </div>
      </section>

      {/* II · Publications Section */}
      <section className="bg-ink py-24 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">II · Publications</p>
              <h2 className="mt-4 text-4xl font-serif md:text-6xl text-ink-foreground">
                Featured books
              </h2>
            </div>
            <Link
              href="/books"
              className="hidden text-sm text-gold hover:underline md:block transition-colors"
            >
              View all books &rarr;
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
            {featuredBooks.map((b) => (
              <Link key={b.slug} href={`/books/${b.slug}`} className="group block">
                <BookCover src={b.cover} alt={b.title} className="aspect-[2/3]" />
                <h3 className="mt-5 text-2xl font-serif text-ink-foreground transition-colors group-hover:text-gold">
                  {b.title}
                </h3>
                <p className="text-sm text-gold font-medium mt-1">{naira(b.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* III · Vision Quote Section */}
      <section className="mx-auto max-w-4xl px-6 py-28 text-center">
        <p className="eyebrow">III · Vision</p>
        <blockquote className="mt-8 font-serif text-3xl italic leading-snug text-primary md:text-5xl">
          &ldquo;Every gift we carry is an inheritance — meant to be multiplied, shared and passed on.&rdquo;
        </blockquote>
        <p className="mt-6 text-sm tracking-widest text-muted-foreground uppercase font-semibold">
          — MR EMMANUEL
        </p>
      </section>

      {/* IV · Selected Work Section */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow">IV · Selected work</p>
          <h2 className="mt-4 text-4xl font-serif text-primary md:text-6xl">
            Creative portfolio
          </h2>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featuredWorks.map((w) => (
              <Link key={w.slug} href={`/portfolio/${w.slug}`} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-muted">
                  <img
                    src={w.cover}
                    alt={w.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="eyebrow mt-5">{w.category}</p>
                <h3 className="mt-2 text-2xl font-serif text-primary transition-colors group-hover:text-gold">
                  {w.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* V · Programmes & Executive Formations Section */}
      <section className="border-t border-border bg-card/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <ProgrammesSection
            title="Programmes & Formations"
            subtitle="Equipping leaders, authors, and scholars through rigorous masterclasses, cohorts, and theological intensives convened by Mr Emmanuel."
            limitUpcoming={2}
          />
          <div className="mt-12 text-center">
            <Link
              href="/programmes"
              className="inline-flex items-center gap-2 border border-primary px-8 py-3.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <span>View All Programmes & Cohorts</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* VI · Call to Action Banner */}
      <section className="bg-secondary py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <h2 className="max-w-2xl text-4xl font-serif text-primary md:text-5xl">
            Have a project, speaking request or partnership in mind?
          </h2>
          <Link
            href="/contact"
            className="bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 shrink-0"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
