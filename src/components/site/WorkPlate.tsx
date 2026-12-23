import { cn } from '@/lib/utils';

interface WorkPlateProps {
  title: string;
  category: string;
  client?: string;
  index?: number;
  className?: string;
}

const PALETTES = [
  { bg: 'bg-[#14161a]', fg: 'text-[#f0e7d3]', accent: 'text-[#d8c08a]', rule: 'border-[#b08d4f]/60' },
  { bg: 'bg-[#f1ead9]', fg: 'text-[#1c1a16]', accent: 'text-[#7d6231]', rule: 'border-[#7d6231]/50' },
  { bg: 'bg-[#17352f]', fg: 'text-[#e9e2cf]', accent: 'text-[#c9a86a]', rule: 'border-[#c9a86a]/50' },
  { bg: 'bg-[#3d1d1d]', fg: 'text-[#f0e3d2]', accent: 'text-[#d8b98a]', rule: 'border-[#b08d4f]/55' },
  { bg: 'bg-[#232830]', fg: 'text-[#ece5d4]', accent: 'text-[#cbb27c]', rule: 'border-[#b08d4f]/50' },
] as const;

/**
 * Typographic plate for portfolio pieces whose artwork is still to be
 * supplied. Keeps the gallery premium without reusing book-cover imagery.
 */
export function WorkPlate({ title, category, client, index = 0, className }: WorkPlateProps) {
  const palette = PALETTES[Math.abs(index) % PALETTES.length];
  return (
    <div
      role="img"
      aria-label={`${title} — artwork to be supplied`}
      className={cn(
        'grain relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-7 sm:p-8',
        palette.bg,
        palette.fg,
        className
      )}
    >
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-3 border', palette.rule)}
      />
      <div className="relative z-[2] flex items-start justify-between gap-4">
        <p className={cn('font-sans text-[0.62rem] font-semibold uppercase tracking-[0.28em]', palette.accent)}>
          {category}
        </p>
        <span className={cn('font-serif text-lg italic', palette.accent)}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="relative z-[2]">
        <p className={cn('mb-5 h-px w-12', 'bg-current opacity-50')} aria-hidden="true" />
        <p className="font-serif text-3xl leading-tight sm:text-4xl">{title}</p>
        {client && (
          <p className="mt-4 font-reading italic opacity-75">{client}</p>
        )}
        <p className={cn('mt-6 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.28em]', palette.accent)}>
          Artwork to be supplied
        </p>
      </div>
    </div>
  );
}
