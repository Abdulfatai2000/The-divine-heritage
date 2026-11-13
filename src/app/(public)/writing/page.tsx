'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';
import { ARTICLE_CATEGORIES, ARTICLES_CATALOGUE } from '@/features/writing/data/articles-data';

export default function WritingPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredArticles = ARTICLES_CATALOGUE.filter((art) => {
    if (activeCategory === 'all') return true;
    return art.categorySlug === activeCategory;
  });

  const featuredArticle = ARTICLES_CATALOGUE[0];

  return (
    <div className="pb-24">
      <PageHeader
        eyebrow="Essays & Discourses"
        title={
          <>
            The <em className="text-gold italic">archive</em>
          </>
        }
        intro="Essays, theological reflections, and leadership commentary authored by Mr Emmanuel on generational stewardship, faith, and purposeful advancement."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-6" role="tablist">
          {ARTICLE_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.slug;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-mono tracking-wider transition-colors ${
                  isSelected
                    ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                    : 'bg-secondary/70 text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Featured Article Card (When 'all' is active) */}
        {activeCategory === 'all' && featuredArticle && (
          <div className="mt-10">
            <div className="relative overflow-hidden rounded-lg border-2 border-gold/40 bg-card p-8 sm:p-12 transition-all hover:border-gold hover:shadow-md">
              <div className="max-w-3xl space-y-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 font-mono text-xs font-semibold text-gold">
                    <BookOpen className="h-3 w-3" />
                    Featured Discourse
                  </span>
                  <span className="flex items-center gap-1 text-xs font-mono text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {featuredArticle.readingTimeMinutes} min read
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-primary">
                  <Link
                    href={`/writing/${featuredArticle.slug}`}
                    className="hover:text-gold transition-colors"
                  >
                    {featuredArticle.title}
                  </Link>
                </h2>

                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {featuredArticle.excerpt}
                </p>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border/60">
                  <span className="text-xs text-muted-foreground font-mono">
                    Theme: <strong className="text-foreground">{featuredArticle.category}</strong>
                  </span>
                  <Link
                    href={`/writing/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground transition-all hover:bg-primary/90"
                  >
                    Read Complete Essay
                    <ArrowRight className="h-3.5 w-3.5 text-gold" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Article Grid */}
        <div className="mt-12">
          {filteredArticles.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border py-16 text-center">
              <p className="font-serif text-2xl text-primary">No Essays in This Category</p>
              <p className="mt-2 text-sm text-muted-foreground">
                New discourses are reviewed and published on a regular editorial schedule.
              </p>
              <button
                onClick={() => setActiveCategory('all')}
                className="mt-6 rounded-sm bg-primary px-5 py-2 text-xs font-medium text-primary-foreground"
              >
                View All Themes
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between rounded-lg border border-border bg-card p-8 transition-all duration-300 hover:border-gold hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span className="font-mono text-gold font-medium uppercase tracking-wider">
                        {article.category}
                      </span>
                      <span className="flex items-center gap-1 font-mono">
                        <Clock className="h-3 w-3" />
                        {article.readingTimeMinutes} min
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-snug text-primary group-hover:text-gold transition-colors">
                      <Link href={`/writing/${article.slug}`}>{article.title}</Link>
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-border/50 flex items-center justify-between">
                    <span className="text-xs font-mono text-muted-foreground">
                      {article.publishedDate || 'Archive'}
                    </span>
                    <Link
                      href={`/writing/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary group-hover:text-gold transition-colors"
                    >
                      Read Discourse
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
