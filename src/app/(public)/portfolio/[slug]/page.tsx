import Link from 'next/link';
import { notFound } from 'next/navigation';
import { works } from '@/data/catalog';
import { PORTFOLIO_ITEMS } from '@/features/portfolio/data/portfolio-data';

interface PortfolioDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PortfolioDetailPageProps) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  const legacyItem = PORTFOLIO_ITEMS.find((p) => p.slug === slug);
  const title = work?.title || legacyItem?.title || 'Portfolio Work';

  return {
    title: `${title} — The Divine Heritage`,
    description: work?.summary || legacyItem?.summary || 'Selected work by Mr Emmanuel.',
  };
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailPageProps) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  const legacyItem = PORTFOLIO_ITEMS.find((p) => p.slug === slug);

  if (!work && !legacyItem) {
    notFound();
  }

  const title = work?.title || legacyItem?.title || '';
  const category = work?.category || legacyItem?.category || '';
  const client = work?.client || 'Institutional Mandate';
  const cover = work?.cover || '/images/profile/hero-study.jpg';
  const summary = work?.summary || legacyItem?.summary || '';

  const relatedWorks = works
    .filter((w) => w.slug !== slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      {/* Return Link */}
      <Link
        href="/portfolio"
        className="text-sm text-muted-foreground hover:text-primary transition-colors inline-block"
      >
        &larr; All work
      </Link>

      {/* Main Engagement Showcase */}
      <div className="mt-10 grid gap-14 md:grid-cols-12 md:items-center">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted shadow-card">
            <img
              src={cover}
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="rise md:col-span-7 space-y-6">
          <p className="eyebrow">
            {category} &bull; {client}
          </p>
          <h1 className="text-4xl font-serif text-primary sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="text-lg leading-relaxed text-foreground/90">
            {summary}
          </p>

          <div className="rounded-lg border border-border bg-card p-6 space-y-3 text-sm">
            <h3 className="font-serif text-base font-semibold text-primary">
              Stewardship & Objectives
            </h3>
            <p className="text-muted-foreground leading-relaxed text-xs">
              Every initiative under The Divine Heritage portfolio is approached with a commitment to enduring depth, aesthetic dignity, and transformative impact for participants and institutional audiences.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-block bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-all"
            >
              Inquire About Similar Engagements
            </Link>
          </div>
        </div>
      </div>

      {/* Related Portfolio Projects */}
      {relatedWorks.length > 0 && (
        <section className="mt-28 border-t border-border pt-16">
          <h2 className="text-3xl font-serif text-primary md:text-4xl">Related projects</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {relatedWorks.map((w) => (
              <Link key={w.slug} href={`/portfolio/${w.slug}`} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-muted shadow-card">
                  <img
                    src={w.cover}
                    alt={w.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="eyebrow mt-4">{w.category}</p>
                <h3 className="mt-1 font-serif text-xl text-primary group-hover:text-gold transition-colors">
                  {w.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
