'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { works } from '@/data/catalog';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

export default function PortfolioPage() {
  const categories = ['All', ...Array.from(new Set(works.map((w) => w.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredWorks =
    activeCategory === 'All'
      ? works
      : works.filter((w) => w.category === activeCategory);

  return (
    <div className="font-sans">
      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            Selected <em className="text-gold italic font-serif">work</em>
          </>
        }
        intro="Campaigns, publications and visual identities crafted for churches, schools, and businesses."
      />

      <div className="section bg-background">
        <Container size="wide">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2.5" aria-label="Portfolio category filters">
            {categories.map((c) => {
              const isSelected = activeCategory === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveCategory(c)}
                  className={cn(
                    'min-h-[44px] rounded border px-5 py-2 text-btn uppercase tracking-[0.08em] font-semibold transition-all cursor-pointer select-none',
                    isSelected
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>

          {/* Portfolio Grid */}
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filteredWorks.map((w) => (
              <Link key={w.slug} href={`/portfolio/${w.slug}`} className="group block">
                <article>
                  <div className="aspect-portrait overflow-hidden bg-muted shadow-card">
                    <img
                      src={w.cover}
                      alt={w.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 rounded-none"
                    />
                  </div>
                  <p className="eyebrow mt-5">
                    {w.category} &bull; {w.client}
                  </p>
                  <h2 className="mt-2 font-serif text-h3 text-primary transition-colors group-hover:text-brass line-clamp-2">
                    {w.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {w.summary}
                  </p>
                </article>
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}
