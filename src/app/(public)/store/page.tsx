'use client';

import React, { useState } from 'react';
import { books, naira } from '@/data/catalog';
import { BookCard } from '@/components/site/BookCard';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

const STORE_TABS = [
  { id: 'All', label: 'All Items' },
  { id: 'Purpose & Leadership', label: 'Leadership' },
  { id: 'Faith', label: 'Faith' },
  { id: 'Devotional', label: 'Devotionals' },
  { id: 'Memoir', label: 'Memoirs' },
  { id: 'Fiction', label: 'Fiction' },
] as const;

export default function StorePage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredBooks =
    activeCategory === 'All'
      ? books
      : books.filter((b) => b.category === activeCategory);

  return (
    <div>
      <PageHeader
        eyebrow="Store & Resources"
        title={
          <>
            The <span className="text-gradient">catalogue</span>
          </>
        }
        intro="Published volumes and resources by Mr Emmanuel — the working catalogue, being finalised."
      />

      <section className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
        <Container size="wide" className="relative z-[2] py-16 md:py-24">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Store category filters">
            {STORE_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    'filter-tab',
                    isSelected
                      ? 'border-transparent bg-gradient-to-r from-primary to-gold text-white shadow-glow'
                      : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground'
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Product Catalogue Grid */}
          <div className="mt-14 grid grid-cols-1 gap-8 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredBooks.map((item, i) => (
              <ScrollReveal key={item.slug} delayMs={(i % 4) * 100} distance={24}>
                <BookCard slug={item.slug} title={item.title} subtitle={item.subtitle} category={item.category} format={item.format} year={item.year} priceLabel={naira(item.price)} index={i} />
              </ScrollReveal>
            ))}
          </div>
          {filteredBooks.length === 0 && (
            <p className="clip-tag mt-14 border border-border bg-card px-6 py-14 text-center text-lg text-muted-foreground">
              Nothing in this category yet.
            </p>
          )}
          <p className="mt-16 max-w-2xl border-t border-border pt-7 font-medium leading-relaxed text-muted-foreground">
            The catalogue is being finalised with Mr Emmanuel. Titles, covers
            and prices shown here are the current working selection and may
            change before the store opens in earnest.
          </p>
        </Container>
      </section>
    </div>
  );
}
