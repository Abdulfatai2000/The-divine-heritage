'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { ARTICLES_CATALOGUE } from '@/features/writing/data/articles-data';
import { Clock, BookOpen, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function WritingIndexPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Discourses' },
    { id: 'Leadership & Governance', label: 'Leadership' },
    { id: 'Spiritual Formation', label: 'Spiritual' },
    { id: 'Literary Craft', label: 'Literary Craft' },
    { id: 'Cultural Mandate', label: 'Cultural Mandate' },
  ];

  const filteredArticles =
    activeCategory === 'all'
      ? ARTICLES_CATALOGUE
      : ARTICLES_CATALOGUE.filter((a) => a.category === activeCategory);

  const featuredArticle = ARTICLES_CATALOGUE.find((a) => a.isFeatured) || ARTICLES_CATALOGUE[0];

  return (
    <div className="font-sans">
      <PageHeader
        eyebrow="Literary Discourses"
        title={
          <>
            Writings & <em className="text-gold italic font-serif">Essays</em>
          </>
        }
        intro="Theological reflections, cultural treatises, and leadership frameworks authored by Mr Emmanuel."
      />

      <div className="section bg-background">
        <Container size="wide">
          {/* Category Filter Navigation */}
          <div className="flex flex-wrap gap-2.5 pb-2" aria-label="Article categories">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    'min-h-[44px] rounded border px-5 py-2 text-btn uppercase tracking-[0.08em] font-semibold transition-all cursor-pointer select-none',
                    isSelected
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Featured Article Card (When 'all' is active) */}
          {activeCategory === 'all' && featuredArticle && (
            <div className="mt-10">
              <div className="relative overflow-hidden rounded border border-gold/40 bg-card p-8 sm:p-12 transition-all hover:border-gold hover:shadow-card">
                <div className="max-w-3xl space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-0.5 text-xs font-semibold text-brass font-sans uppercase tracking-wider">
                      <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Featured Discourse
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground font-sans">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                      {featuredArticle.readingTimeMinutes} min read
                    </span>
                  </div>

                  <h2 className="font-serif text-h2 text-primary">
                    <Link
                      href={`/writing/${featuredArticle.slug}`}
                      className="hover:text-brass transition-colors"
                    >
                      {featuredArticle.title}
                    </Link>
                  </h2>

                  <p className="text-lead text-muted-foreground leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border/60">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                      Theme: <strong className="text-foreground">{featuredArticle.category}</strong>
                    </span>
                    <Link
                      href={`/writing/${featuredArticle.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded bg-primary px-6 py-2.5 text-btn font-semibold text-primary-foreground uppercase tracking-[0.08em] transition-all hover:bg-primary-hover shadow-sm"
                    >
                      <span>Read Complete Essay</span>
                      <ArrowRight className="h-4 w-4 text-gold" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Article Grid */}
          <div className="mt-12">
            {filteredArticles.length === 0 ? (
              <div className="rounded border border-dashed border-border py-16 text-center">
                <p className="font-serif text-h3 text-primary">No Essays in This Category</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  New discourses are reviewed and published on a regular editorial schedule.
                </p>
                <button
                  onClick={() => setActiveCategory('all')}
                  className="mt-6 inline-flex min-h-[44px] items-center rounded bg-primary px-6 py-2.5 text-btn font-semibold text-primary-foreground uppercase tracking-[0.08em]"
                >
                  View All Themes
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredArticles.map((article) => (
                  <article
                    key={article.id}
                    className="group flex flex-col justify-between rounded border border-border bg-card p-8 transition-all duration-200 hover:border-gold hover:shadow-card"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                        <span className="text-brass font-semibold uppercase tracking-wider">
                          {article.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                          {article.readingTimeMinutes} min
                        </span>
                      </div>

                      <h3 className="font-serif text-h3 text-primary group-hover:text-brass transition-colors line-clamp-2">
                        <Link href={`/writing/${article.slug}`}>{article.title}</Link>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-border/50 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {article.publishedDate || 'Archive'}
                      </span>
                      <Link
                        href={`/writing/${article.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-btn font-semibold text-primary group-hover:text-brass transition-colors uppercase tracking-[0.08em]"
                      >
                        <span>Read Discourse</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </Container>
      </div>
    </div>
  );
}
