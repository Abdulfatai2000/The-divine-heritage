'use client';

import React from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { getBook, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
import { PageHeader } from '@/components/site/PageHeader';

export default function CartPage() {
  const { lines, setQty, remove } = useCart();
  const rows = lines.map((l) => ({ ...l, book: getBook(l.slug) })).filter((r) => r.book);
  const subtotal = rows.reduce((s, r) => s + (r.book?.price || 0) * r.qty, 0);

  return (
    <div className="pb-24">
      <PageHeader
        eyebrow="Cart"
        title={
          <>
            Your <em className="text-gold italic">selection</em>
          </>
        }
        intro="Review your selected publications and literature prior to checkout."
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        {rows.length === 0 ? (
          <div className="py-20 text-center rounded-xl border border-dashed border-border bg-card/40">
            <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground/60" />
            <h2 className="mt-4 font-serif text-3xl text-primary">Your cart is empty</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Explore our publications and discover literature authored by Mr Emmanuel.
            </p>
            <Link
              href="/books"
              className="mt-6 inline-flex items-center gap-2 rounded-none bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Browse the Books
              <ArrowRight className="h-4 w-4 text-gold" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-12 md:grid-cols-3">
            <ul className="divide-y divide-border md:col-span-2">
              {rows.map(({ slug, qty, book }) => (
                <li key={slug} className="flex gap-5 py-6">
                  <div className="w-20 shrink-0">
                    <BookCover src={book!.cover} alt={book!.title} className="aspect-[2/3] w-full" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link
                      href={`/books/${slug}`}
                      className="font-serif text-2xl text-primary hover:text-gold transition-colors"
                    >
                      {book!.title}
                    </Link>
                    <p className="text-sm text-muted-foreground mt-1">{naira(book!.price)} each</p>
                    <div className="mt-auto flex items-center gap-4 pt-4">
                      <div className="flex items-center border border-border bg-background">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => setQty(slug, qty - 1)}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-mono font-medium">{qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => setQty(slug, qty + 1)}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${book!.title}`}
                        onClick={() => remove(slug)}
                        className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="font-mono text-base font-semibold text-primary">
                    {naira(book!.price * qty)}
                  </p>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-lg border border-border bg-card p-6 shadow-sm">
              <p className="eyebrow">Order Summary</p>
              <div className="mt-4 flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-mono font-semibold text-primary">{naira(subtotal)}</span>
              </div>
              <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                State-based shipping fees are calculated during checkout.
              </p>
              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-none bg-primary px-6 py-4 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4 text-gold" />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
