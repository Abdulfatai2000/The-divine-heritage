import { cn } from '@/lib/utils';

interface WorkPlateProps {
  title: string;
  category: string;
  client?: string;
  index?: number;
  className?: string;
}

const PALETTES = [
  'linear-gradient(155deg,#06231b,#0b3d2e 70%,#0f5a43 125%)',
  'linear-gradient(155deg,#0a2f24,#0f5a43 65%,#c6a15b 125%)',
  'linear-gradient(155deg,#423013,#7c5c26 65%,#e8cf9a 125%)',
  'linear-gradient(155deg,#041a13,#0a2f24 70%,#1a7a5c 125%)',
  'linear-gradient(155deg,#0b3d2e,#14532d 70%,#97712f 125%)',
] as const;

/** Bold geometric plate for portfolio pieces whose artwork is still to be supplied. */
export function WorkPlate({ title, category, client, index = 0, className }: WorkPlateProps) {
  const bg = PALETTES[Math.abs(index) % PALETTES.length];
  return (
    <div
      role="img"
      aria-label={`${title} — artwork to be supplied`}
      className={cn('rounded-[44px] relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-7 text-ink-foreground sm:p-8', className)}
      style={{ background: bg }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(232,207,154,.22) 1.5px, transparent 1.6px)',
          backgroundSize: '56px 56px',
        }}
      />
      <span aria-hidden="true" className="watermark absolute -bottom-4 right-1 text-[7rem]">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="relative z-[2] flex items-start justify-between gap-4">
        <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-gold-soft">{category}</p>
        <span aria-hidden="true" className="block h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-gold-soft to-gold shadow-glow" />
      </div>
      <div className="relative z-[2]">
        <p className="font-display text-3xl font-bold uppercase leading-[1.02] tracking-tight sm:text-4xl">{title}</p>
        {client && <p className="mt-4 font-medium text-ink-foreground/80">{client}</p>}
        <p className="mt-6 inline-block border border-gold-soft/60 px-3 py-1 font-sans text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gold-soft">
          Artwork to be supplied
        </p>
      </div>
    </div>
  );
}
