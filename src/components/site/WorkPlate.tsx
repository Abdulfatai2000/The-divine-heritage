import { cn } from '@/lib/utils';

interface WorkPlateProps {
  title: string;
  category: string;
  client?: string;
  index?: number;
  className?: string;
}

const PALETTES = [
  'linear-gradient(155deg,#0a1838,#2447e0 70%,#06b6d4 125%)',
  'linear-gradient(155deg,#050b18,#312e81 65%,#0891b2 125%)',
  'linear-gradient(155deg,#082f49,#0369a1 65%,#22d3ee 125%)',
  'linear-gradient(155deg,#111827,#1b35b4 70%,#4338ca 125%)',
  'linear-gradient(155deg,#042f3e,#0e7490 70%,#2563eb 125%)',
] as const;

/** Bold geometric plate for portfolio pieces whose artwork is still to be supplied. */
export function WorkPlate({ title, category, client, index = 0, className }: WorkPlateProps) {
  const bg = PALETTES[Math.abs(index) % PALETTES.length];
  return (
    <div
      role="img"
      aria-label={`${title} — artwork to be supplied`}
      className={cn('clip-corner relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-7 text-white sm:p-8', className)}
      style={{ background: bg }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <span aria-hidden="true" className="watermark absolute -bottom-4 right-1 text-[7rem]">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="relative z-[2] flex items-start justify-between gap-4">
        <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-gold-soft">{category}</p>
        <span aria-hidden="true" className="block h-8 w-8 shrink-0 bg-gradient-to-br from-gold-soft to-gold" style={{ clipPath: 'polygon(0 0,100% 0,100% 68%,68% 100%,0 100%)' }} />
      </div>
      <div className="relative z-[2]">
        <p className="font-display text-3xl font-bold uppercase leading-[1.02] tracking-tight sm:text-4xl">{title}</p>
        {client && <p className="mt-4 font-medium text-white/80">{client}</p>}
        <p className="mt-6 inline-block border border-gold-soft/60 px-3 py-1 font-sans text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold-soft">
          Artwork to be supplied
        </p>
      </div>
    </div>
  );
}
