import React from 'react';
import { cn } from '@/lib/utils';

export interface BookCoverProps {
  /** Legacy image path, kept for API compatibility. Covers are original CSS/SVG. */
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
  accent: string;
  accent2: string;
  motif: 'bolt' | 'rings' | 'grid' | 'peak' | 'orbit' | 'bars';
}

/**
 * Original bold geometric/gradient covers. Each demo title gets a distinct
 * cinematic colourway; unknown titles fall back by hash.
 */
const COLOURWAYS: Record<string, Colourway> = {
  'final-year-chronicles': {
    bg: 'linear-gradient(155deg, #0a1838 0%, #2447e0 58%, #06b6d4 115%)',
    ink: '#f4f8ff', muted: 'rgba(219,231,255,.78)', accent: '#67e8f9', accent2: '#5b83f5', motif: 'peak',
  },
  'the-rich-beggar': {
    bg: 'linear-gradient(155deg, #050b18 0%, #1e1b4b 55%, #4338ca 115%)',
    ink: '#eef2ff', muted: 'rgba(224,231,255,.75)', accent: '#a5b4fc', accent2: '#22d3ee', motif: 'rings',
  },
  'get-out-of-my-head': {
    bg: 'linear-gradient(155deg, #082f49 0%, #0369a1 55%, #22d3ee 120%)',
    ink: '#f0f9ff', muted: 'rgba(224,242,254,.8)', accent: '#a5f3fc', accent2: '#ffffff', motif: 'orbit',
  },
  'a-year-of-positive-thinking': {
    bg: 'linear-gradient(155deg, #e0f2fe 0%, #7dd3fc 55%, #2563eb 125%)',
    ink: '#071633', muted: 'rgba(7,22,51,.72)', accent: '#1d4ed8', accent2: '#ffffff', motif: 'bolt',
  },
  'an-autumn-journey': {
    bg: 'linear-gradient(155deg, #111827 0%, #312e81 60%, #0891b2 120%)',
    ink: '#eef2ff', muted: 'rgba(224,231,255,.75)', accent: '#67e8f9', accent2: '#818cf8', motif: 'bars',
  },
  'sea-witch': {
    bg: 'linear-gradient(155deg, #042f3e 0%, #0e7490 60%, #164e63 115%)',
    ink: '#ecfeff', muted: 'rgba(207,250,254,.78)', accent: '#67e8f9', accent2: '#a5f3fc', motif: 'grid',
  },
  'flying-ant-day': {
    bg: 'linear-gradient(155deg, #f5f8fd 0%, #bcd2ff 60%, #5b83f5 125%)',
    ink: '#0a1838', muted: 'rgba(10,24,56,.7)', accent: '#2447e0', accent2: '#0891b2', motif: 'grid',
  },
};

const FALLBACKS: Colourway[] = Object.values(COLOURWAYS);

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

function Motif({ kind, accent, accent2 }: { kind: Colourway['motif']; accent: string; accent2: string }) {
  const common = { fill: 'none', 'aria-hidden': true } as const;
  switch (kind) {
    case 'bolt':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" {...common}>
          <path d="M46 4 L16 46 H36 L30 76 L64 32 H43 Z" fill={accent} opacity="0.92" />
          <path d="M46 4 L16 46 H36 L30 76 L64 32 H43 Z" stroke={accent2} strokeWidth="1.5" transform="translate(5 0)" opacity="0.55" />
        </svg>
      );
    case 'rings':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" {...common}>
          {[34, 25, 16].map((r, i) => (
            <circle key={r} cx="40" cy="40" r={r} stroke={i === 1 ? accent2 : accent} strokeWidth="2.5" opacity={0.95 - i * 0.22} strokeDasharray={i === 0 ? '10 7' : undefined} />
          ))}
          <circle cx="40" cy="40" r="5" fill={accent} />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" {...common}>
          {Array.from({ length: 16 }).map((_, i) => {
            const x = 8 + (i % 4) * 18; const y = 8 + Math.floor(i / 4) * 18;
            const filled = [0, 5, 6, 10, 15].includes(i);
            return <rect key={i} x={x} y={y} width="12" height="12" fill={filled ? accent : 'none'} stroke={accent} strokeWidth="1.6" opacity={filled ? 0.95 : 0.55} />;
          })}
        </svg>
      );
    case 'peak':
      return (
        <svg viewBox="0 0 96 64" className="h-full w-full" {...common}>
          <path d="M4 60 L34 14 L50 38 L62 20 L92 60 Z" fill={accent} opacity="0.28" />
          <path d="M4 60 L34 14 L50 38 L62 20 L92 60" stroke={accent} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="76" cy="12" r="6" fill={accent2} />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" {...common}>
          <circle cx="40" cy="40" r="11" fill={accent} />
          <ellipse cx="40" cy="40" rx="34" ry="14" stroke={accent2} strokeWidth="2.2" transform="rotate(-24 40 40)" />
          <ellipse cx="40" cy="40" rx="34" ry="14" stroke={accent} strokeWidth="1.6" opacity="0.6" transform="rotate(32 40 40)" />
          <circle cx="68" cy="24" r="3.5" fill={accent2} />
        </svg>
      );
    case 'bars':
    default:
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full" {...common}>
          {[22, 44, 62, 36, 54].map((h, i) => (
            <rect key={i} x={8 + i * 14} y={72 - h} width="9" height={h} fill={i % 2 ? accent2 : accent} opacity={0.65 + i * 0.08} />
          ))}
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
  const titleSize = displayTitle.length > 24 ? '11cqw' : displayTitle.length > 16 ? '13cqw' : '15.5cqw';

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn('book-cover clip-tag relative aspect-book w-full overflow-hidden [container-type:inline-size]', className)}
      style={{ background: c.bg, color: c.ink }}
    >
      {/* diagonal light sweep + grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(115deg, transparent 30%, rgba(255,255,255,.16) 45%, transparent 60%), linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 12.5% 8.33%, 12.5% 8.33%',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-[18%] -top-[12%] h-[55%] w-[70%] rounded-full opacity-40 blur-2xl" style={{ background: c.accent }} />
      <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3.5%]" style={{ background: `linear-gradient(180deg, ${c.accent}, ${c.accent2})` }} />

      <div className="relative flex h-full flex-col px-[11%] py-[10%]">
        <div className="flex items-start justify-between gap-3">
          <p className="font-sans font-bold uppercase" style={{ color: c.muted, fontSize: '3.5cqw', letterSpacing: '0.3em' }}>
            The Divine
            <br />
            Heritage
          </p>
          <span aria-hidden="true" className="block h-[7cqw] w-[7cqw] shrink-0" style={{ background: c.accent, clipPath: 'polygon(0 0,100% 0,100% 68%,68% 100%,0 100%)' }} />
        </div>

        <div aria-hidden="true" className="mt-[10%] h-[24%] w-[58%]">
          <Motif kind={c.motif} accent={c.accent} accent2={c.accent2} />
        </div>

        <p className="mt-auto font-display font-bold uppercase" style={{ fontSize: titleSize, lineHeight: 0.98, letterSpacing: '-0.02em' }}>
          {displayTitle}
        </p>
        {subtitle ? (
          <p className="mt-[4%] font-sans font-medium" style={{ color: c.muted, fontSize: '4.2cqw', lineHeight: 1.4 }}>
            {subtitle}
          </p>
        ) : null}

        <div className="mt-[9%] flex items-end justify-between gap-3 border-t pt-[6%]" style={{ borderColor: c.accent }}>
          <p className="font-sans font-bold uppercase" style={{ fontSize: '4.4cqw', letterSpacing: '0.22em' }}>
            {author}
          </p>
          {(category || year) && (
            <p className="text-right font-sans font-semibold uppercase" style={{ color: c.muted, fontSize: '3.2cqw', letterSpacing: '0.18em' }}>
              {[category, year].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
