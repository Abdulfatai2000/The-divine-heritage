'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { Book, naira } from '@/data/catalog';
import { BookCover } from './BookCover';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { cn } from '@/lib/utils';

interface BooksCarouselProps {
  books: Book[];
  autoPlayIntervalMs?: number;
}

export function BooksCarousel({
  books,
  autoPlayIntervalMs = 3000,
}: BooksCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const total = books.length;

  const handleNext = useCallback(() => {
    setDirection('next');
    setCurrentIndex((prev) => (prev + 1) % total);
    setProgressKey((prev) => prev + 1);
  }, [total]);

  const handlePrev = useCallback(() => {
    setDirection('prev');
    setCurrentIndex((prev) => (prev - 1 + total) % total);
    setProgressKey((prev) => prev + 1);
  }, [total]);

  // Autoplay ticker (advances every 3 seconds)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      handleNext();
    }, autoPlayIntervalMs);

    return () => clearInterval(timer);
  }, [isPaused, autoPlayIntervalMs, handleNext]);

  // Select two books to display at the current index
  const firstBook = books[currentIndex];
  const secondBook = books[(currentIndex + 1) % total];
  const activeBooks = [
    { book: firstBook, index: currentIndex },
    { book: secondBook, index: (currentIndex + 1) % total },
  ];

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-label="Featured Books Carousel"
    >
      {/* Top Controls Bar: Slide Counter & Navigation Arrows */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-gold flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Volume {currentIndex + 1} of {total}</span>
          </span>
          {/* 3-Second Progress Bar */}
          <div className="hidden sm:block h-1 w-24 rounded-full bg-border/40 overflow-hidden">
            <div
              key={progressKey}
              className={cn(
                'h-full bg-gold rounded-full',
                !isPaused && 'animate-[shimmer-slide_3s_linear_infinite]'
              )}
              style={{
                width: isPaused ? '100%' : undefined,
                animationDuration: `${autoPlayIntervalMs}ms`,
              }}
            />
          </div>
          {isPaused && (
            <span className="text-[11px] font-mono text-muted-foreground uppercase">
              (Paused on hover)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Backward Arrow Button (<) */}
          <MagneticButton strength={0.3}>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Book"
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-gold/40 bg-card text-primary transition-all hover:border-gold hover:bg-gold hover:text-ink shadow-sm"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>
          </MagneticButton>

          {/* Forward Arrow Button (>) */}
          <MagneticButton strength={0.3}>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Book"
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-gold/40 bg-card text-primary transition-all hover:border-gold hover:bg-gold hover:text-ink shadow-sm"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>
          </MagneticButton>
        </div>
      </div>

      {/* Two Books Display Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {activeBooks.map(({ book, index }, slotIdx) => (
          <SpotlightCard
            key={`${book.slug}-${currentIndex}-${slotIdx}`}
            className="p-6 md:p-8 flex flex-col justify-between border-gold/30 bg-card/90 shadow-lg animate-in fade-in-50 zoom-in-95 duration-500"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              {/* Floating Book Cover (Cols 1-5) */}
              <div className="sm:col-span-5 flex justify-center">
                <div className="w-40 sm:w-full max-w-[200px]">
                  <BookCover
                    src={book.cover}
                    alt={book.title}
                    className="aspect-book"
                    floatIndex={index}
                  />
                </div>
              </div>

              {/* Book Metadata & Synopsis (Cols 6-12) */}
              <div className="sm:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow text-brass font-mono">{book.category}</span>
                    <span className="text-xs font-mono text-muted-foreground">{book.year}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl md:text-3xl text-primary font-normal line-clamp-2 leading-tight">
                    <Link
                      href={`/books/${book.slug}`}
                      className="hover:text-brass transition-colors"
                    >
                      {book.title}
                    </Link>
                  </h3>

                  <p className="mt-1 text-xs text-brass italic font-serif line-clamp-1">
                    {book.subtitle}
                  </p>

                  <p className="mt-3 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {book.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/70 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono uppercase text-muted-foreground block">
                      {book.format}
                    </span>
                    <span className="price font-sans text-lg font-bold text-primary lining-nums tabular-nums">
                      {naira(book.price)}
                    </span>
                  </div>

                  <Link
                    href={`/books/${book.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-primary px-5 py-2 text-btn font-semibold text-primary-foreground transition-all hover:bg-primary-hover shadow-sm group shrink-0"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Pagination Dot Indicators */}
      <div className="mt-8 flex items-center justify-center gap-2">
        {books.map((_, dotIdx) => (
          <button
            key={dotIdx}
            type="button"
            onClick={() => {
              setDirection(dotIdx > currentIndex ? 'next' : 'prev');
              setCurrentIndex(dotIdx);
              setProgressKey((prev) => prev + 1);
            }}
            aria-label={`Jump to volume ${dotIdx + 1}`}
            className={cn(
              'h-2 rounded-full transition-all duration-300',
              dotIdx === currentIndex
                ? 'w-8 bg-gold'
                : 'w-2 bg-border hover:bg-gold/60'
            )}
          />
        ))}
      </div>
    </div>
  );
}

