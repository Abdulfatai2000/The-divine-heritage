import { cn } from '@/lib/utils';

/**
 * Quiet symbolic motif: a row of small vertical marks, the final one
 * taller and gold — legacy carried forward, without claiming any count.
 */
export function HeritageMarks({
  label = 'A legacy that speaks',
  light = false,
  className,
}: {
  label?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div aria-hidden="true" className={cn('heritage-marks', light && 'heritage-marks-light')}>
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
      <p className="text-[0.68rem] font-bold uppercase tracking-[0.3em] opacity-80">{label}</p>
    </div>
  );
}
