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
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '@/features/portfolio/data/portfolio-data';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = PORTFOLIO_ITEMS.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.categorySlug === activeCategory;
  });

  return (
    <div className="py-12 sm:py-16">
      <Container size="wide">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Portfolio' }]} className="mb-8" />

        {/* Page Header */}
        <div className="border-b border-border pb-10">
          <SectionHeading
            eyebrow="Keynote & Mandates"
            title="Portfolio & Engagements"
            description="A curated record of verified speaking appearances, ministerial convocations, and executive leadership initiatives."
            align="left"
            size="lg"
            as="h1"
          />
        </div>

        {/* Categories */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-border pb-4" role="tablist" aria-label="Portfolio Categories">
          {PORTFOLIO_CATEGORIES.map((cat) => (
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

        {/* Showcase Grid / Empty State */}
        <div className="mt-12">
          {filteredItems.length === 0 ? (
            <EmptyState
              title="Engagement Showcase In Curation"
              description="In accordance with platform authenticity standards, official documentation of keynotes, convocations, and initiatives will be catalogued here following content confirmation with Mr Emmanuel."
              actionLabel="Submit a Speaking Invitation"
              actionHref="/contact?type=SPEAKING_INVITATION"
            />
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <Card key={item.id} className="flex flex-col justify-between hover:border-primary/50 transition-colors">
                  <div className="aspect-video w-full bg-muted flex items-center justify-center p-6 text-center text-muted-foreground">
                    <span className="font-serif text-xs uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                  <CardHeader>
                    <Badge variant="outline" className="self-start text-[10px] mb-2">
                      {item.category}
                    </Badge>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                    <CardDescription className="text-xs leading-relaxed mt-2">
                      {item.summary}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Link
                      href={`/portfolio/${item.slug}`}
                      className="text-xs font-semibold text-primary uppercase tracking-wider hover:underline"
                    >
                      View Details &rarr;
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
