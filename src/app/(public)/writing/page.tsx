'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { ARTICLE_CATEGORIES, ARTICLES_CATALOGUE } from '@/features/writing/data/articles-data';

export default function WritingPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredArticles = ARTICLES_CATALOGUE.filter((art) => {
    if (activeCategory === 'all') return true;
    return art.categorySlug === activeCategory;
  });

  const featuredArticle = ARTICLES_CATALOGUE[0];

  return (
    <div className="py-12 sm:py-16">
      <Container size="wide">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Writing' }]} className="mb-8" />

        {/* Page Header */}
        <div className="border-b border-border pb-10">
          <SectionHeading
            eyebrow="Essays & Discourses"
            title="Writing & Thought Leadership"
            description="Essays, theological reflections, and leadership commentary authored by Mr Emmanuel."
            align="left"
            size="lg"
            as="h1"
          />
        </div>

        {/* Featured Article Hero (When 'all' is selected) */}
        {activeCategory === 'all' && featuredArticle && (
          <div className="mt-10">
            <Card className="overflow-hidden border-primary/30 bg-card shadow-card">
              <div className="p-8 sm:p-12 space-y-4">
                <div className="flex items-center gap-3">
                  <Badge variant="default">Featured Discourse</Badge>
                  <span className="text-xs text-muted-foreground font-mono">
                    {featuredArticle.readingTimeMinutes} min read
                  </span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-4xl font-bold tracking-tight text-foreground hover:text-primary transition-colors">
                  <Link href={`/writing/${featuredArticle.slug}`}>
                    {featuredArticle.title}
                  </Link>
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed max-w-3xl">
                  {featuredArticle.excerpt}
                </p>
                <div className="pt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Theme: <strong className="text-foreground">{featuredArticle.category}</strong>
                  </span>
                  <Link href={`/writing/${featuredArticle.slug}`}>
                    <Button variant="primary" size="sm">
                      Read Complete Essay &rarr;
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Category Filters */}
        <div className="mt-12 flex flex-wrap gap-2 border-b border-border pb-4" role="tablist" aria-label="Article Categories">
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                activeCategory === cat.slug
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Article Grid */}
        <div className="mt-12">
          {filteredArticles.length === 0 ? (
            <EmptyState
              title="No Articles in this Category"
              description="New discourses will be published here upon editorial review."
              actionLabel="Show All Writing"
              onAction={() => setActiveCategory('all')}
            />
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {filteredArticles.map((article) => (
                <Card key={article.id} className="flex flex-col justify-between hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                      <span className="font-semibold text-primary">{article.category}</span>
                      <span>{article.readingTimeMinutes} min read</span>
                    </div>
                    <CardTitle className="font-editorial text-xl leading-snug">
                      <Link href={`/writing/${article.slug}`} className="hover:text-primary transition-colors">
                        {article.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className="text-xs leading-relaxed mt-3">
                      {article.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0 border-t border-border/40 mt-4 flex items-center justify-between">
                    <span className="text-[11px] text-muted-foreground">
                      {article.publishedDate || 'Editorial Framework'}
                    </span>
                    <Link
                      href={`/writing/${article.slug}`}
                      className="text-xs font-semibold text-primary uppercase tracking-wider hover:underline"
                    >
                      Read Full Discourse &rarr;
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
