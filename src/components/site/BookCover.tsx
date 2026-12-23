import React from 'react';
import { cn } from '@/lib/utils';

export interface BookCoverProps {
  /** Legacy image path, kept for API compatibility. Covers are now typographic. */
  src?: string;
  alt: string;
  title?: string;
  subtitle?: string;
  category?: string;
  year?: string;
  author?: string;
  slug?: string;
  className?: string;
  priority?: boolean;
  floatIndex?: number;
}

interface Colourway {
  bg: string;
  ink: string;
  muted: string;
  rule: string;
  motif: 'arch' | 'sun' | 'columns' | 'diamond' | 'wave' | 'moon' | 'key';
}

/**
 * Original typographic cover designs. Each demo title gets a refined,
 * cloth-bound colourway; unknown titles fall back by hash so new books
 * added to the catalogue still receive a deliberate-looking cover.
 */
const COLOURWAYS: Record<string, Colourway> = {
  'final-year-chronicles': {
    bg: 'linear-gradient(160deg, #1a1d24 0%, #0d0f12 58%, #241a0e 100%)',
    ink: '#f4efe4',
    muted: 'rgba(244,239,228,0.72)',
    rule: '#c6a15b',
    motif: 'arch',
  },
  'the-rich-beggar': {
    bg: 'linear-gradient(165deg, #3d2c14 0%, #241a0c 55%, #171106 100%)',
    ink: '#f7ecd2',
    muted: 'rgba(247,236,210,0.72)',
    rule: '#d8c08a',
    motif: 'sun',
  },
  'get-out-of-my-head': {
    bg: 'linear-gradient(165deg, #23302e 0%, #131d1b 58%, #0b1211 100%)',
    ink: '#eef0e4',
    muted: 'rgba(238,240,228,0.7)',
    rule: '#c6a15b',
    motif: 'moon',
  },
  'a-year-of-positive-thinking': {
    bg: 'linear-gradient(165deg, #f1e7d0 0%, #e4d5b4 58%, #d3bd8d 100%)',
    ink: '#2b2110',
    muted: 'rgba(43,33,16,0.68)',
    rule: '#8a6d35',
    motif: 'sun',
  },
  'an-autumn-journey': {
    bg: 'linear-gradient(165deg, #4a241c 0%, #2e1510 58%, #1c0d0a 100%)',
    ink: '#f6e8d8',
    muted: 'rgba(246,232,216,0.72)',
    rule: '#c99a63',
    motif: 'wave',
  },
  'sea-witch': {
    bg: 'linear-gradient(165deg, #16232e 0%, #0d161f 58%, #081017 100%)',
    ink: '#e8eee9',
    muted: 'rgba(232,238,233,0.7)',
    rule: '#a8b8a4',
    motif: 'wave',
  },
  'flying-ant-day': {
    bg: 'linear-gradient(165deg, #e9e2d2 0%, #d9cdb2 58%, #c4b28c 100%)',
    ink: '#33241a',
    muted: 'rgba(51,36,26,0.68)',
    rule: '#7a3b2e',
    motif: 'diamond',
  },
};

const FALLBACKS: Colourway[] = [
  COLOURWAYS['final-year-chronicles'],
  COLOURWAYS['the-rich-beggar'],
  COLOURWAYS['get-out-of-my-head'],
  COLOURWAYS['an-autumn-journey'],
  COLOURWAYS['a-year-of-positive-thinking'],
];

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function colourwayFor(slug: string): Colourway {
  const known = COLOURWAYS[slug];
  if (known) return known;
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  return FALLBACKS[hash % FALLBACKS.length];
}

function Motif({ kind, colour }: { kind: Colourway['motif']; colour: string }) {
  const common = {
    fill: 'none',
    stroke: colour,
    strokeWidth: 1,
    'aria-hidden': true,
  } as const;
  switch (kind) {
    case 'arch':
      return (
        <svg viewBox="0 0 80 96" className="h-full w-full" {...common}>
          <path d="M14 92 V42 a26 26 0 0 1 52 0 V92" opacity="0.9" />
          <path d="M24 92 V44 a16 16 0 0 1 32 0 V92" opacity="0.55" />
          <line x1="8" y1="92" x2="72" y2="92" />
          <circle cx="40" cy="34" r="3" fill={colour} stroke="none" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" {...common}>
          <circle cx="40" cy="40" r="13" />
          <circle cx="40" cy="40" r="20" opacity="0.5" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6;
            return (
              <line
                key={i}
                x1={40 + Math.cos(a) * 25}
                y1={40 + Math.sin(a) * 25}
                x2={40 + Math.cos(a) * 32}
                y2={40 + Math.sin(a) * 32}
                opacity="0.75"
              />
            );
          })}
        </svg>
      );
    case 'columns':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" {...common}>
          <line x1="10" y1="16" x2="70" y2="16" />
          <line x1="10" y1="64" x2="70" y2="64" />
          {[20, 33, 47, 60].map((x) => (
            <line key={x} x1={x} y1="22" x2={x} y2="58" opacity="0.8" />
          ))}
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" {...common}>
          <path d="M40 8 L68 40 L40 72 L12 40 Z" />
          <path d="M40 22 L54 40 L40 58 L26 40 Z" opacity="0.55" />
          <circle cx="40" cy="40" r="2.5" fill={colour} stroke="none" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 96 56" className="h-full w-full" {...common}>
          {[10, 24, 38].map((y, i) => (
            <path
              key={y}
              d={`M4 ${y} q12 -10 24 0 t24 0 t24 0 t16 0`}
              opacity={0.9 - i * 0.25}
            />
          ))}
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" {...common}>
          <path d="M54 12 a30 30 0 1 0 14 42 A24 24 0 0 1 54 12 Z" />
          <circle cx="58" cy="22" r="2" fill={colour} stroke="none" />
          <circle cx="66" cy="34" r="1.4" fill={colour} stroke="none" opacity="0.7" />
        </svg>
      );
    case 'key':
    default:
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" {...common}>
          <circle cx="40" cy="30" r="14" />
          <line x1="40" y1="44" x2="40" y2="70" />
          <line x1="40" y1="60" x2="52" y2="60" />
          <line x1="40" y1="70" x2="50" y2="70" />
        </svg>
      );
  }
}

export function BookCover({
  alt,
  title,
  subtitle,
  category,
  year,
  author = 'Mr Emmanuel',
  slug,
  className = '',
}: BookCoverProps) {
  const displayTitle = title ?? alt;
  const key = slug ?? slugify(displayTitle);
  const c = colourwayFor(key);
  const words = displayTitle.split(' ');
  const titleSize =
    displayTitle.length > 24 ? '10.5cqw' : displayTitle.length > 16 ? '12cqw' : '14cqw';

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        'book-cover relative aspect-book w-full overflow-hidden shadow-[var(--shadow-book)] [container-type:inline-size]',
        className
      )}
      style={{ background: c.bg, color: c.ink }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'120\' height=\'120\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'120\' height=\'120\' filter=\'url(%23n)\' opacity=\'0.12\'/%3E%3C/svg%3E")',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[5.5%] border"
        style={{ borderColor: c.rule, opacity: 0.55 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[7.5%] border"
        style={{ borderColor: c.rule, opacity: 0.28 }}
      />

      <div className="relative flex h-full flex-col items-center px-[13%] py-[11%] text-center">
        <p
          className="font-sans font-semibold uppercase"
          style={{ color: c.muted, fontSize: '3.4cqw', letterSpacing: '0.34em' }}
        >
          The Divine Heritage
        </p>
        <span
          aria-hidden="true"
          className="mt-[6%] block h-px w-[34%]"
          style={{ background: c.rule }}
        />

        <div aria-hidden="true" className="mt-[8%] h-[18%] w-[46%]" style={{ color: c.rule }}>
          <Motif kind={c.motif} colour={c.rule} />
        </div>

        <p
          className="mt-auto font-serif font-medium"
          style={{ fontSize: titleSize, lineHeight: 1.04, letterSpacing: '-0.01em' }}
        >
          {words.map((word, i) => (
            <span key={`${word}-${i}`} className={i % 2 === 1 ? 'italic' : undefined}>
              {word}
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>

        {subtitle ? (
          <p
            className="mt-[5%] font-reading italic"
            style={{ color: c.muted, fontSize: '4.1cqw', lineHeight: 1.45 }}
          >
            {subtitle}
          </p>
        ) : null}

        <div className="mt-auto w-full pt-[8%]">
          <span
            aria-hidden="true"
            className="mx-auto mb-[7%] block h-px w-[34%]"
            style={{ background: c.rule }}
          />
          <p
            className="font-sans font-semibold uppercase"
            style={{ fontSize: '4.2cqw', letterSpacing: '0.3em' }}
          >
            {author}
          </p>
          {(category || year) && (
            <p
              className="mt-[3%] font-sans uppercase"
              style={{ color: c.muted, fontSize: '3.2cqw', letterSpacing: '0.24em' }}
            >
              {[category, year].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
