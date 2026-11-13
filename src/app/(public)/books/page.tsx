'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { books, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
import { PageHeader } from '@/components/site/PageHeader';
import { cn } from '@/lib/utils';

export default function BooksPage() {
  const categories = ['All', ...Array.from(new Set(books.map((b) => b.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredBooks =
    activeCategory === 'All'
      ? books
      : books.filter((b) => b.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title={
          <>
            The <em className="text-gold italic">library</em>
          </>
        }
        intro="Books written to equip, encourage, and provoke thoughtful leadership across defining seasons."
      />

      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-3" aria-label="Book categories">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'border px-4 py-2 text-sm font-medium transition-all cursor-pointer',
                  isSelected
                    ? 'border-primary bg-primary text-primary-foreground'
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
          {filteredBooks.map((b) => (
            <Link key={b.slug} href={`/books/${b.slug}`} className="group block">
              <BookCover src={b.cover} alt={b.title} className="aspect-[2/3]" />
              <p className="eyebrow mt-5">{b.category}</p>
              <h2 className="mt-2 text-2xl font-serif text-primary transition-colors group-hover:text-gold">
                {b.title}
              </h2>
              <p className="mt-1 text-sm font-semibold text-foreground">{naira(b.price)}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
