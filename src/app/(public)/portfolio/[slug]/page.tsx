import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { works } from '@/data/catalog';
import { PORTFOLIO_ITEMS } from '@/features/portfolio/data/portfolio-data';
import { Container } from '@/components/ui/Container';
import { WorkPlate } from '@/components/site/WorkPlate';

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
  const client = work?.client || 'Client to be confirmed';
  const summary = work?.summary || legacyItem?.summary || '';

  const relatedWorks = works
    .filter((w) => w.slug !== slug)
    .slice(0, 3);

  return (
    <div className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
      <Container size="wide" className="relative z-[2] py-14 md:py-20">
        {/* Return Link */}
        <Link
          href="/portfolio"
          className="inline-flex min-h-[44px] items-center gap-3 font-sans text-[0.7rem] font-bold uppercase tracking-[0.22em] text-muted-foreground transition duration-300 hover:text-brass"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          All work
        </Link>

        {/* Main Engagement Showcase */}
        <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:mx-0">
<WorkPlate title={title} category={category} client={client} index={0} />
          </div>

          <div className="rise lg:col-span-7">
            <p className="eyebrow">{category}</p>
            <h1 className="mt-6 font-display text-h1 font-bold uppercase tracking-tight">{title}</h1>
            <p className="mt-7 max-w-2xl text-xl leading-relaxed text-foreground/85">
              {summary}
            </p>
            <dl className="glass-light clip-tag mt-10 grid max-w-2xl grid-cols-2 gap-6 p-7 shadow-card">
              <div>
                <dt className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-brass">Category</dt>
                <dd className="mt-2 font-display font-bold uppercase tracking-tight text-xl">{category}</dd>
              </div>
              <div>
                <dt className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-brass">Client</dt>
                <dd className="mt-2 font-display font-bold uppercase tracking-tight text-xl">{client}</dd>
              </div>
            </dl>

            <p className="mt-8 max-w-2xl font-medium leading-relaxed text-muted-foreground">
              Final artwork and the full case study will be published here once
              supplied and approved.
            </p>

            <div className="mt-10">
              <Link href="/contact" className="btn btn-primary">
                Enquire about similar work
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Related Portfolio Projects */}
        {relatedWorks.length > 0 && (
          <section className="mt-28">
            <p className="eyebrow">Continue</p>
            <h2 className="mt-5 font-display font-bold uppercase tracking-tight text-h2">Related work</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedWorks.map((w, i) => (
                <Link key={w.slug} href={`/portfolio/${w.slug}`} className="group block">
                  <div className="lift">
                    <WorkPlate title={w.title} category={w.category} client={w.client} index={i + 1} />
                  </div>
                  <p className="mt-5 font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-brass">{w.category}</p>
                  <h3 className="mt-2 font-display font-bold uppercase tracking-tight text-2xl leading-tight transition duration-300 group-hover:text-brass">
                    {w.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
