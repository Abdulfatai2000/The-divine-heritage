'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CoverflowCardItem {
  id: string;
  title: string;
  subtitle?: string;
  categoryBadge?: string;
  extraBadge?: string;
  image: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  href?: string;
  secondaryButtonLabel?: string;
  onSecondaryButtonClick?: () => void;
  secondaryHref?: string;
}

interface CenterStageCoverflowProps {
  items: CoverflowCardItem[];
  autoPlayIntervalMs?: number;
  className?: string;
  aspectRatio?: 'square' | 'video' | 'portrait';
  cardHeightClass?: string;
}

export function CenterStageCoverflow({
  items,
  autoPlayIntervalMs = 3500,
  className = '',
  cardHeightClass = 'h-[360px] sm:h-[420px] md:h-[460px]',
}: CenterStageCoverflowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const total = items.length;

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Autoplay with hover pause
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, autoPlayIntervalMs);
    return () => clearInterval(timer);
  }, [isPaused, total, autoPlayIntervalMs, handleNext]);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartXRef.current;
    if (diff > 45) {
      handlePrev();
    } else if (diff < -45) {
      handleNext();
    }
    touchStartXRef.current = null;
  };

  // Helper to get card style and state based on offset from activeIndex
  const getCardStatus = (index: number) => {
    // Offset in circular array
    let offset = (index - activeIndex) % total;
    if (offset < -Math.floor(total / 2)) offset += total;
    if (offset > Math.floor(total / 2)) offset -= total;

    if (offset === 0) return 'center';
    if (offset === -1 || (total === 2 && offset === 1 && activeIndex === 1)) return 'left';
    if (offset === 1 || (total === 2 && offset === 1 && activeIndex === 0)) return 'right';
    return 'hidden';
  };

  return (
    <div
      className={cn('relative w-full max-w-6xl mx-auto py-6 select-none', className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="Interactive 3D Carousel"
    >
      {/* Navigation Arrow: Left (<) */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous Slide"
        className="absolute left-2 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-40 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-background/80 text-primary border border-primary/30 backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-white"
      >
        <ChevronLeft className="h-7 w-7 sm:h-8 sm:w-8 stroke-[2.5]" />
      </button>

      {/* Navigation Arrow: Right (>) */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next Slide"
        className="absolute right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-background/80 text-primary border border-primary/30 backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-white"
      >
        <ChevronRight className="h-7 w-7 sm:h-8 sm:w-8 stroke-[2.5]" />
      </button>

      {/* 3D Coverflow Stage Container */}
      <div className={cn('relative w-full overflow-hidden flex items-center justify-center', cardHeightClass)}>
        {items.map((item, idx) => {
          const status = getCardStatus(idx);
          if (status === 'hidden' && total > 3) return null;

          const isCenter = status === 'center';
          const isLeft = status === 'left';
          const isRight = status === 'right';

          return (
            <div
              key={item.id}
              onClick={() => {
                if (isLeft) handlePrev();
                if (isRight) handleNext();
              }}
              style={{
                transition: 'all 500ms cubic-bezier(0.25, 1, 0.5, 1)',
              }}
              className={cn(
                'absolute w-[72%] sm:w-[58%] md:w-[48%] max-w-[480px] h-[88%] rounded-2xl overflow-hidden shadow-2xl cursor-pointer will-change-transform',
                isCenter && 'z-30 scale-100 sm:scale-105 opacity-100 shadow-[0_25px_50px_-12px_rgba(0,147,177,0.35)] border-2 border-primary/40 animate-float-subtle',
                isLeft && 'z-10 -translate-x-[52%] sm:-translate-x-[62%] scale-80 sm:scale-85 opacity-55 hover:opacity-75 filter blur-[0.4px] brightness-90 border border-border/60',
                isRight && 'z-10 translate-x-[52%] sm:translate-x-[62%] scale-80 sm:scale-85 opacity-55 hover:opacity-75 filter blur-[0.4px] brightness-90 border border-border/60',
                status === 'hidden' && 'opacity-0 scale-75 pointer-events-none'
              )}
            >
              {/* Card Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out hover:scale-105"
                style={{ backgroundImage: `url('${item.image}')` }}
              />

              {/* Cinematic Vignette & Bottom Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15 pointer-events-none" />

              {/* Top Badges (Category & Year / Price) */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-20 pointer-events-none">
                {item.categoryBadge && (
                  <span className="rounded-full bg-black/60 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-white border border-white/20 backdrop-blur-sm">
                    {item.categoryBadge}
                  </span>
                )}
                {item.extraBadge && (
                  <span className="rounded-full bg-primary/90 px-3 py-1 text-[11px] font-mono font-bold tracking-wider text-white shadow-sm backdrop-blur-sm">
                    {item.extraBadge}
                  </span>
                )}
              </div>

              {/* Center Content: Title, Subtitle, and Pill Action Button */}
              <div className="absolute inset-x-4 bottom-6 flex flex-col items-center text-center z-20">
                {item.subtitle && (
                  <p className="text-xs sm:text-sm text-white/85 font-sans font-medium line-clamp-1 mb-1 tracking-wide">
                    {item.subtitle}
                  </p>
                )}

                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight drop-shadow-md line-clamp-2 px-2 mb-4 leading-tight">
                  {item.title}
                </h3>

                {/* Actions: Primary & Optional Secondary Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {/* Primary Action Button */}
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        if (!isCenter) e.preventDefault(); // only navigate if clicked on center card
                      }}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-gradient-to-r from-[#F5B544] to-[#E59828] hover:from-[#f7bf5b] hover:to-[#ebaa42] px-6 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-black shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
                    >
                      {item.buttonLabel || 'Know More'}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        if (!isCenter) return;
                        e.stopPropagation();
                        if (item.onButtonClick) item.onButtonClick();
                      }}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-gradient-to-r from-[#F5B544] to-[#E59828] hover:from-[#f7bf5b] hover:to-[#ebaa42] px-6 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-black shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      {item.buttonLabel || 'Know More'}
                    </button>
                  )}

                  {/* Secondary Action Button (e.g. "Know More" or "View Syllabus") */}
                  {item.secondaryButtonLabel && (
                    item.secondaryHref ? (
                      <Link
                        href={item.secondaryHref}
                        onClick={(e) => {
                          if (!isCenter) e.preventDefault();
                        }}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white font-semibold uppercase tracking-wider px-5 py-2 text-xs sm:text-sm border border-white/30 backdrop-blur-md shadow transition-transform duration-200 hover:scale-105 active:scale-95"
                      >
                        {item.secondaryButtonLabel}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          if (!isCenter) return;
                          e.stopPropagation();
                          if (item.onSecondaryButtonClick) item.onSecondaryButtonClick();
                        }}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white font-semibold uppercase tracking-wider px-5 py-2 text-xs sm:text-sm border border-white/30 backdrop-blur-md shadow transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        {item.secondaryButtonLabel}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Pill Dots */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {items.map((_, dotIdx) => (
          <button
            key={dotIdx}
            type="button"
            onClick={() => setActiveIndex(dotIdx)}
            aria-label={`Go to slide ${dotIdx + 1}`}
            className={cn(
              'h-2.5 rounded-full transition-all duration-300',
              dotIdx === activeIndex
                ? 'w-9 bg-primary'
                : 'w-2.5 bg-primary/25 hover:bg-primary/50'
            )}
          />
        ))}
      </div>
    </div>
  );
}

