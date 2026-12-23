'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { ARTICLES_CATALOGUE } from '@/features/writing/data/articles-data';
import { cn } from '@/lib/utils';

export default function WritingIndexPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const article of ARTICLES_CATALOGUE) {
      if (!seen.has(article.categorySlug)) seen.set(article.categorySlug, article.category);
    }
    return [
      { id: 'all', label: 'All writing' },
      ...Array.from(seen.entries()).map(([id, label]) => ({ id, label })),
    ];
  }, []);

  const visible = ARTICLES_CATALOGUE.filter(
    (article) => activeCategory === 'all' || article.categorySlug === activeCategory
  );
  const featured = visible.find((a) => a.isFeatured) ?? visible[0];
  const rest = visible.filter((a) => a.slug !== featured?.slug);

  return (
    <div>
      <PageHeader
        eyebrow="Writing"
        title={
          <>
            Essays &amp; <span className="text-gradient">reflections</span>
          </>
        }
        intro="Short pieces on stewardship, leadership and purpose — written to be read slowly."
      />

      <section className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
        <Container size="wide" className="relative z-[2] py-16 md:py-24">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter writing by theme">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={cn(
                  'filter-tab',
                  activeCategory === cat.id
                    ? 'border-transparent bg-gradient-to-r from-primary to-gold text-white shadow-glow'
                    : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {featured && (
            <ScrollReveal distance={26}>
              <article className="aurora grid-overlay clip-corner relative text-ink-foreground shadow-cinematic mt-12 overflow-hidden">
                <div className="relative z-[2] grid lg:grid-cols-12">
                  <div className="relative min-h-[16rem] lg:col-span-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/general/heritage-study-bg.jpg"
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-55"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-primary/35 to-ink/85"
                    />
                  </div>
                  <div className="p-8 sm:p-12 lg:col-span-7">
                    <p className="eyebrow">
                      Featured essay · {featured.category}
                    </p>
                    <h2 className="mt-6 font-display font-bold uppercase tracking-tight text-4xl leading-tight sm:text-5xl">
                      <Link href={`/writing/${featured.slug}`} className="transition duration-300 hover:text-gold-soft">
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-foreground/75">
                      {featured.excerpt}
                    </p>
                    <div className="mt-9 flex flex-wrap items-center gap-6">
                      <Link href={`/writing/${featured.slug}`} className="btn btn-gold">
                        Read the essay
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                      <p className="font-sans text-[0.68rem] font-bold uppercase tracking-[0.22em] text-ink-foreground/55">
                        {featured.readingTimeMinutes} minute read
                        {featured.publishedDate ? ` · ${featured.publishedDate}` : ''}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          )}

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {rest.map((article, i) => (
              <ScrollReveal key={article.slug} delayMs={i * 100} distance={18}>
                <article className="lift clip-tag group relative h-full overflow-hidden border border-primary/15 bg-card p-8 shadow-card">
                  <span className="watermark watermark-dark absolute -right-2 -top-3 text-[5.5rem]">
                    {String(i + 2).padStart(2, '0')}
                  </span>
                  <div className="relative mt-10">
                    <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-brass">
                      {article.category}
                    </p>
                    <h2 className="mt-2 font-display font-bold uppercase tracking-tight text-3xl leading-tight">
                      <Link href={`/writing/${article.slug}`} className="transition duration-300 group-hover:text-brass">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 max-w-xl font-medium leading-relaxed text-muted-foreground">
                      {article.excerpt}
                    </p>
                  </div>
                  <p className="relative mt-6 font-sans text-[0.68rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    {article.readingTimeMinutes} minute read
                    {article.publishedDate ? ` · ${article.publishedDate}` : ''}
                  </p>
                  <Link
                    href={`/writing/${article.slug}`}
                    aria-label={`Read ${article.title}`}
                    className="relative mt-5 inline-flex min-h-[44px] items-center gap-2 font-sans text-[0.72rem] font-bold uppercase tracking-[0.2em] text-brass transition duration-300 hover:text-primary"
                  >
                    Read
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </article>
              </ScrollReveal>
            ))}
            {visible.length === 0 && (
              <p className="clip-tag border border-border bg-card px-6 py-14 text-center text-lg text-muted-foreground md:col-span-2">
                Nothing has been published under this theme yet.
              </p>
            )}
          </div>

          <p className="mt-10 max-w-2xl font-medium text-muted-foreground">
            This is the beginning of the journal. Further essays will be added as
            Mr Emmanuel releases them for publication.
          </p>
        </Container>
      </section>
    </div>
  );
}
