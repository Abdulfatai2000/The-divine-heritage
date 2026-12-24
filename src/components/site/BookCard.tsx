import Link from 'next/link';
import { BookCover } from './BookCover';

interface BookCardProps {
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  format?: string;
  year?: string | number;
  priceLabel: string;
  index?: number;
}

export function BookCard({
  slug,
  title,
  subtitle,
  category,
  format,
  year,
  priceLabel,
  index,
}: BookCardProps) {
  return (
    <Link href={`/books/${slug}`} className="group block">
      <article>
        <BookCover
          slug={slug}
          title={title}
          subtitle={subtitle}
          category={category}
          year={year === undefined ? undefined : String(year)}
          alt={`Cover of ${title}`}
          className="aspect-book"
        />
        <div className="rounded-[36px] mt-5 border border-border/70 bg-card p-6 shadow-card transition duration-300 group-hover:-translate-y-1 group-hover:border-gold/60">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.22em] text-brass">
              {category}
              {format ? ` · ${format}` : ''}
            </p>
            {typeof index === 'number' && (
              <span className="font-display text-sm font-bold text-brass">
                {String(index + 1).padStart(2, '0')}
              </span>
            )}
          </div>
          <h2 className="mt-2.5 font-display text-2xl font-bold uppercase leading-tight tracking-tight transition duration-300 group-hover:text-primary">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          )}
          <p className="mt-4 inline-block rounded-full bg-gradient-to-r from-primary to-gold px-4 py-1.5 font-display text-base tabular-nums text-primary-foreground">{priceLabel}</p>
        </div>
      </article>
    </Link>
  );
}
