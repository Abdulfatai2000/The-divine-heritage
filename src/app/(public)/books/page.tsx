'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { books, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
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
    <div className="font-sans">
      <PageHeader
        eyebrow="Publications"
        title={
          <>
            The <em className="text-gold italic font-serif">library</em>
          </>
        }
        intro="Books written to equip, encourage, and provoke thoughtful leadership across defining seasons."
      />

      <div className="section bg-background">
        <Container size="wide">
          {/* Category Filter Controls */}
          <div className="flex flex-wrap gap-2.5" aria-label="Book categories">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'min-h-[44px] rounded border px-5 py-2 text-btn uppercase tracking-[0.08em] font-semibold transition-all cursor-pointer select-none',
                    isSelected
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Books Grid */}
          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-3 lg:grid-cols-4">
            {filteredBooks.map((b, index) => (
              <Link key={b.slug} href={`/books/${b.slug}`} className="group block">
                <BookCover src={b.cover} alt={b.title} className="aspect-book" floatIndex={index} />
                <p className="eyebrow mt-5">{b.category}</p>
                <h2 className="mt-2 font-serif text-h3 text-primary transition-colors group-hover:text-brass line-clamp-2">
                  {b.title}
                </h2>
                <p className="price mt-1.5 text-sm font-sans font-semibold text-foreground lining-nums tabular-nums">
                  {naira(b.price)}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}
