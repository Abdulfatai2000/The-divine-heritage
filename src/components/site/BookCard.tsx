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
        <div className="mt-6 border-t border-border pt-5">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-brass">
              {category}
              {format ? ` · ${format}` : ''}
            </p>
            {typeof index === 'number' && (
              <span className="font-serif italic text-brass">
                {String(index + 1).padStart(2, '0')}
              </span>
            )}
          </div>
          <h2 className="mt-2.5 font-serif text-2xl leading-tight transition-colors duration-500 group-hover:text-brass">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 font-reading italic leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          )}
          <p className="mt-3 font-serif text-lg tabular-nums">{priceLabel}</p>
        </div>
      </article>
    </Link>
  );
}
