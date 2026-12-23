'use client';

import React from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { getBook, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
import { PageHeader } from '@/components/site/PageHeader';
import { Container } from '@/components/ui/Container';

export default function CartPage() {
  const { lines, setQty, remove } = useCart();
  const rows = lines.map((l) => ({ ...l, book: getBook(l.slug) })).filter((r) => r.book);
  const subtotal = rows.reduce((s, r) => s + (r.book?.price || 0) * r.qty, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Cart"
        title={
          <>
            Your <em className="font-normal italic text-gold-soft">selection</em>
          </>
        }
        intro="Review your books before checkout."
      />

      <section className="grain grain-light relative overflow-hidden bg-background">
        <Container size="wide" className="relative z-[2] py-16 md:py-24">
          {rows.length === 0 ? (
            <div className="ledger-panel grain grain-light relative overflow-hidden px-6 py-20 text-center">
              <div className="relative z-[2]">
                <div aria-hidden="true" className="mx-auto flex h-16 w-16 items-center justify-center border border-gold font-serif text-2xl italic text-brass">
                  DH
                </div>
                <h2 className="mt-8 font-serif text-h2">Your selection is empty</h2>
                <p className="mx-auto mt-3 max-w-md font-reading italic leading-relaxed text-muted-foreground">
                  Begin with the library — a book chosen well is rarely regretted.
                </p>
                <Link href="/books" className="btn btn-ink mt-8">
                  Browse the books
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-14 lg:grid-cols-12">
              <ul className="border-t border-border lg:col-span-8">
                {rows.map(({ slug, qty, book }) => (
                  <li key={slug} className="flex gap-6 border-b border-border py-8">
                    <div className="w-20 shrink-0 sm:w-24">
                      <BookCover slug={book!.slug} title={book!.title} alt={`Cover of ${book!.title}`} className="aspect-book w-full" />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-brass">
                        {book!.category} · {book!.format}
                      </p>
                      <Link
                        href={`/books/${slug}`}
                        className="mt-2 font-serif text-2xl leading-tight transition-colors duration-500 hover:text-brass"
                      >
                        {book!.title}
                      </Link>
                      <p className="mt-2 font-reading italic text-muted-foreground">{naira(book!.price)} each</p>
                      <div className="mt-auto flex items-center gap-4 pt-4">
                        <div className="flex items-center border border-border bg-card">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors duration-500 hover:text-brass"
                            onClick={() => setQty(slug, qty - 1)}
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                          <span className="w-10 text-center font-serif text-lg tabular-nums" aria-live="polite">{qty}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors duration-500 hover:text-brass"
                            onClick={() => setQty(slug, qty + 1)}
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${book!.title}`}
                          onClick={() => remove(slug)}
                          className="flex h-11 w-11 items-center justify-center border border-transparent text-muted-foreground transition-colors duration-500 hover:border-destructive/40 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                    <p className="font-serif text-2xl tabular-nums">
                      {naira(book!.price * qty)}
                    </p>
                  </li>
                ))}
              </ul>

              <aside className="ink-panel grain relative h-fit overflow-hidden p-8 lg:col-span-4">
                <div className="relative z-[2]">
                  <p className="eyebrow">Order summary</p>
                  <div className="mt-7 flex items-baseline justify-between gap-4 border-b border-ink-foreground/15 pb-6">
                    <span className="text-ink-foreground/70">Subtotal</span>
                    <span className="font-serif text-3xl tabular-nums">{naira(subtotal)}</span>
                  </div>
                  <p className="mt-5 font-reading italic leading-relaxed text-ink-foreground/70">
                    Delivery is calculated at checkout, before you pay.
                  </p>
                  <Link href="/checkout" className="btn btn-gold mt-8 w-full">
                    Proceed to checkout
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/books"
                    className="mt-5 block text-center font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink-foreground/70 transition-colors duration-500 hover:text-gold-soft"
                  >
                    Continue browsing
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
