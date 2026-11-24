'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { books, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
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
    <div className="font-sans">
      <PageHeader
        eyebrow="Store & Resources"
        title={
          <>
            The <em className="text-gold italic font-serif">catalogue</em>
          </>
        }
        intro="Official store destination for published volumes, study guides, and digital resources by Mr Emmanuel."
      />

      <div className="section bg-background">
        <Container size="wide">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2.5" aria-label="Store category filters">
            {STORE_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={cn(
                    'min-h-[44px] rounded border px-5 py-2 text-btn uppercase tracking-[0.08em] font-semibold transition-all cursor-pointer select-none',
                    isSelected
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Product Catalogue Grid */}
          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-3 lg:grid-cols-4">
            {filteredBooks.map((item, index) => (
              <Link key={item.slug} href={`/books/${item.slug}`} className="group block">
                <BookCover src={item.cover} alt={item.title} className="aspect-book" floatIndex={index} />
                <p className="eyebrow mt-5">
                  {item.category} &bull; {item.format}
                </p>
                <h2 className="mt-2 font-serif text-h3 text-primary transition-colors group-hover:text-brass line-clamp-2">
                  {item.title}
                </h2>
                <p className="price mt-1.5 text-sm font-sans font-semibold text-foreground lining-nums tabular-nums">
                  {naira(item.price)}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}
