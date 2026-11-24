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
        className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-40 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#001d23]/80 text-[#33a9c1] border border-[#0093b1]/40 backdrop-blur-md shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#0093b1] hover:text-white hover:border-[#0093b1] hover:shadow-[0_0_20px_rgba(0,147,177,0.5)] cursor-pointer"
      >
        <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7 stroke-[2.5]" />
      </button>

      {/* Navigation Arrow: Right (>) */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next Slide"
        className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-40 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#001d23]/80 text-[#33a9c1] border border-[#0093b1]/40 backdrop-blur-md shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#0093b1] hover:text-white hover:border-[#0093b1] hover:shadow-[0_0_20px_rgba(0,147,177,0.5)] cursor-pointer"
      >
        <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7 stroke-[2.5]" />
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
                'absolute w-[72%] sm:w-[58%] md:w-[48%] max-w-[480px] h-[88%] rounded-2xl overflow-hidden shadow-2xl cursor-pointer will-change-transform bg-[#001d23]',
                isCenter && 'z-30 scale-100 sm:scale-105 opacity-100 shadow-[0_25px_60px_-10px_rgba(0,29,35,0.9),0_0_25px_rgba(0,147,177,0.35)] border-2 border-[#0093b1]/70 animate-float-subtle',
                isLeft && 'z-10 -translate-x-[52%] sm:-translate-x-[62%] scale-80 sm:scale-85 opacity-60 hover:opacity-85 filter blur-[0.2px] brightness-90 border border-[#b3dfe8]/25',
                isRight && 'z-10 translate-x-[52%] sm:translate-x-[62%] scale-80 sm:scale-85 opacity-60 hover:opacity-85 filter blur-[0.2px] brightness-90 border border-[#b3dfe8]/25',
                status === 'hidden' && 'opacity-0 scale-75 pointer-events-none'
              )}
            >
              {/* Card Background Image with Robust Hardware-Decoded Image & Fallback */}
              <div className="absolute inset-0 bg-[#001d23] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105 select-none pointer-events-none"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.src = '/images/general/heritage-study-bg.jpg';
                  }}
                />
              </div>

              {/* Cinematic Bottom Gradient Overlay (Leaves top scenic region open and vibrant like IMUN showcase) */}
              <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#001d23] via-[#001d23]/60 via-45% to-transparent pointer-events-none" />

              {/* Top Badges (Category & Year / Price) */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-20 pointer-events-none">
                {item.categoryBadge && (
                  <span className="rounded-full bg-[#001d23]/80 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[#99d4e0] border border-[#0093b1]/30 backdrop-blur-md">
                    {item.categoryBadge}
                  </span>
                )}
                {item.extraBadge && (
                  <span className="rounded-full bg-[#0093b1] text-white px-3.5 py-1 text-[11px] font-mono font-bold tracking-wider shadow-md backdrop-blur-sm">
                    {item.extraBadge}
                  </span>
                )}
              </div>

              {/* Center Content: Title, Subtitle, and Pill Action Button */}
              <div className="absolute inset-x-4 bottom-6 flex flex-col items-center text-center z-20">
                {item.subtitle && (
                  <p className="text-xs sm:text-sm text-[#cce9ef] font-sans font-medium line-clamp-1 mb-1 tracking-wide">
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
                      className="shimmer-btn inline-flex min-h-[42px] items-center justify-center rounded-full bg-gradient-to-r from-[#0093b1] to-[#00768e] hover:from-[#33a9c1] hover:to-[#0093b1] px-7 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(0,147,177,0.45)] transition-all hover:scale-105 active:scale-95"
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
                      className="shimmer-btn inline-flex min-h-[42px] items-center justify-center rounded-full bg-gradient-to-r from-[#0093b1] to-[#00768e] hover:from-[#33a9c1] hover:to-[#0093b1] px-7 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(0,147,177,0.45)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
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
                        className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#001d23]/70 hover:bg-[#003b47]/85 text-[#f2fafc] hover:text-[#33a9c1] font-semibold uppercase tracking-wider px-6 py-2.5 text-xs sm:text-sm border border-[#0093b1]/40 hover:border-[#0093b1] backdrop-blur-md shadow transition-all hover:scale-105 active:scale-95"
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
                        className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#001d23]/70 hover:bg-[#003b47]/85 text-[#f2fafc] hover:text-[#33a9c1] font-semibold uppercase tracking-wider px-6 py-2.5 text-xs sm:text-sm border border-[#0093b1]/40 hover:border-[#0093b1] backdrop-blur-md shadow transition-all hover:scale-105 active:scale-95 cursor-pointer"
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
                ? 'w-8 bg-[#0093b1] shadow-[0_0_10px_rgba(0,147,177,0.6)]'
                : 'w-2.5 bg-[#0093b1]/25 hover:bg-[#0093b1]/50'
            )}
          />
        ))}
      </div>
    </div>
  );
}

