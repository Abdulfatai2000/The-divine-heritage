'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { books, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
import { PageHeader } from '@/components/site/PageHeader';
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
    <>
      <PageHeader
        eyebrow="Store & Resources"
        title={
          <>
            The <em className="text-gold italic">catalogue</em>
          </>
        }
        intro="Official store destination for published volumes, study guides, and digital resources by Mr Emmanuel."
      />

      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-3" aria-label="Store category filters">
          {STORE_TABS.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  'border px-4 py-2 text-sm font-medium transition-all cursor-pointer',
                  isSelected
                    ? 'border-primary bg-primary text-primary-foreground'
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
          {filteredBooks.map((item) => (
            <Link key={item.slug} href={`/books/${item.slug}`} className="group block">
              <BookCover src={item.cover} alt={item.title} className="aspect-[2/3]" />
              <p className="eyebrow mt-5">
                {item.category} &bull; {item.format}
              </p>
              <h2 className="mt-2 text-2xl font-serif text-primary transition-colors group-hover:text-gold">
                {item.title}
              </h2>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {naira(item.price)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
