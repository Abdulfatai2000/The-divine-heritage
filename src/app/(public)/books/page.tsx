'use client';

import React, { useState } from 'react';
import { books, naira } from '@/data/catalog';
import { BookCard } from '@/components/site/BookCard';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

export default function BooksPage() {
  const categories = ['All', ...Array.from(new Set(books.map((b) => b.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredBooks =
    activeCategory === 'All'
      ? books
      : books.filter((b) => b.category === activeCategory);

  return (
    <div>
      <PageHeader
        eyebrow="Publications"
        title={
          <>
            The <em className="font-normal italic text-gold-soft">library</em>
          </>
        }
        intro="Books written to equip, encourage, and provoke thoughtful leadership across defining seasons."
      />

      <section className="grain grain-light relative overflow-hidden bg-background">
        <Container size="wide" className="relative z-[2] py-16 md:py-24">
          {/* Category Filter Controls */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Book categories">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isSelected}
                  className={cn(
                    'filter-tab',
                    isSelected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Books Grid */}
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-16 sm:gap-x-10 md:grid-cols-3 lg:grid-cols-4">
            {filteredBooks.map((b, i) => (
              <ScrollReveal key={b.slug} delayMs={(i % 4) * 100} distance={24}>
                <BookCard slug={b.slug} title={b.title} subtitle={b.subtitle} category={b.category} format={b.format} year={b.year} priceLabel={naira(b.price)} index={i} />
              </ScrollReveal>
            ))}
          </div>
          {filteredBooks.length === 0 && (
            <p className="mt-14 border-y border-border py-14 text-center font-reading text-lg italic text-muted-foreground">
              No titles in this category yet.
            </p>
          )}
          <p className="mt-16 max-w-2xl border-t border-border pt-7 font-reading italic leading-relaxed text-muted-foreground">
            The catalogue is being finalised with Mr Emmanuel. Titles, covers
            and prices shown here are the current working selection and may
            change before the store opens in earnest.
          </p>
        </Container>
      </section>
    </div>
  );
}
