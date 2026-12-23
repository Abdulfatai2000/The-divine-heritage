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
            Essays &amp; <em className="font-normal italic text-gold-soft">reflections</em>
          </>
        }
        intro="Short pieces on stewardship, leadership and purpose — written to be read slowly."
      />

      <section className="grain grain-light relative overflow-hidden bg-background">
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
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {featured && (
            <ScrollReveal distance={26}>
              <article className="ink-panel grain relative mt-12 overflow-hidden">
                <div className="relative z-[2] grid lg:grid-cols-12">
                  <div className="relative min-h-[16rem] lg:col-span-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/general/heritage-study-bg.jpg"
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-70"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/70"
                    />
                  </div>
                  <div className="p-8 sm:p-12 lg:col-span-7">
                    <p className="eyebrow">
                      Featured essay · {featured.category}
                    </p>
                    <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">
                      <Link href={`/writing/${featured.slug}`} className="transition-colors duration-500 hover:text-gold-soft">
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="mt-5 max-w-xl font-reading text-lg italic leading-relaxed text-ink-foreground/75">
                      {featured.excerpt}
                    </p>
                    <div className="mt-9 flex flex-wrap items-center gap-6">
                      <Link href={`/writing/${featured.slug}`} className="btn btn-gold">
                        Read the essay
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                      <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-foreground/55">
                        {featured.readingTimeMinutes} minute read
                        {featured.publishedDate ? ` · ${featured.publishedDate}` : ''}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          )}

          <div className="mt-16 border-t border-border">
            {rest.map((article, i) => (
              <ScrollReveal key={article.slug} delayMs={i * 100} distance={18}>
                <article className="group grid gap-3 border-b border-border py-9 transition-colors duration-700 hover:bg-card/70 md:grid-cols-12 md:items-baseline md:gap-6 md:px-4">
                  <span className="font-serif text-lg italic text-brass md:col-span-1">
                    {String(i + 2).padStart(2, '0')}
                  </span>
                  <div className="md:col-span-6">
                    <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-brass">
                      {article.category}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl leading-tight">
                      <Link href={`/writing/${article.slug}`} className="transition-colors duration-500 group-hover:text-brass">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 max-w-xl font-reading italic leading-relaxed text-muted-foreground">
                      {article.excerpt}
                    </p>
                  </div>
                  <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground md:col-span-3 md:text-right">
                    {article.readingTimeMinutes} minute read
                    {article.publishedDate ? ` · ${article.publishedDate}` : ''}
                  </p>
                  <Link
                    href={`/writing/${article.slug}`}
                    aria-label={`Read ${article.title}`}
                    className="inline-flex items-center gap-2 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-brass md:col-span-2 md:justify-end"
                  >
                    Read
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </article>
              </ScrollReveal>
            ))}
            {visible.length === 0 && (
              <p className="border-b border-border py-14 text-center font-reading text-lg italic text-muted-foreground">
                Nothing has been published under this theme yet.
              </p>
            )}
          </div>

          <p className="mt-10 max-w-2xl font-reading italic text-muted-foreground">
            This is the beginning of the journal. Further essays will be added as
            Mr Emmanuel releases them for publication.
          </p>
        </Container>
      </section>
    </div>
  );
}
