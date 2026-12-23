import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getBook, books, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
import { BookActionButtons } from '@/components/site/BookActionButtons';
import { BookCard } from '@/components/site/BookCard';
import { Container } from '@/components/ui/Container';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const book = getBook(slug);

  if (!book) {
    return { title: 'Book Unavailable | The Divine Heritage' };
  }

  return {
    title: `${book.title} — The Divine Heritage`,
    description: book.summary,
  };
}

export default async function BookDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const book = getBook(slug);

  if (!book) {
    notFound();
  }

  const relatedBooks = books
    .filter((b) => b.slug !== book.slug)
    .slice(0, 3);

  return (
    <div className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
      <Container size="wide" className="relative z-[2] py-14 md:py-20">
        {/* Return Link */}
        <Link
          href="/books"
          className="inline-flex min-h-[44px] items-center gap-3 font-sans text-[0.7rem] font-bold uppercase tracking-[0.22em] text-muted-foreground transition duration-300 hover:text-brass"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          All books
        </Link>

        {/* Book Presentation Section */}
        <div className="mt-10 grid gap-14 lg:grid-cols-2">
          <div className="aurora grid-overlay clip-corner relative flex items-center justify-center overflow-hidden px-8 py-16 shadow-editorial sm:px-14">
            <BookCover
              slug={book.slug}
              title={book.title}
              subtitle={book.subtitle}
              category={book.category}
              year={book.year}
              alt={`Cover of ${book.title}`}
              priority
              className="relative z-[2] mx-auto aspect-book w-full max-w-sm"
            />
          </div>

          <div className="rise flex flex-col justify-center">
            <p className="eyebrow">{book.category}</p>
            <h1 className="mt-6 font-display text-h1 font-bold uppercase tracking-tight">{book.title}</h1>
            <p className="mt-4 text-2xl font-medium leading-snug text-brass">
              {book.subtitle}
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/88">
              {book.summary}
            </p>

            <dl className="glass-light clip-tag mt-10 grid grid-cols-1 gap-6 p-7 shadow-card min-[480px]:grid-cols-3">
              <div>
                <dt className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-brass">Format</dt>
                <dd className="mt-2 font-display font-bold uppercase tracking-tight text-xl">{book.format}</dd>
              </div>
              <div>
                <dt className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-brass">Year</dt>
                <dd className="mt-2 font-display font-bold uppercase tracking-tight text-xl tabular-nums">{book.year}</dd>
              </div>
              <div>
                <dt className="font-sans text-[0.65rem] font-bold uppercase tracking-[0.26em] text-brass">Price</dt>
                <dd className="mt-2 font-display font-bold uppercase tracking-tight text-3xl tabular-nums">{naira(book.price)}</dd>
              </div>
            </dl>

            <div className="mt-9">
              <BookActionButtons book={book} />
            </div>
            <p className="mt-7 max-w-xl font-medium leading-relaxed text-muted-foreground">
              Catalogue details are being finalised with Mr Emmanuel and may
              change before the store opens in earnest.
            </p>
          </div>
        </div>

        {/* Recommendations Section */}
        {relatedBooks.length > 0 && (
          <section className="mt-28">
            <p className="eyebrow">From the same shelf</p>
            <h2 className="mt-5 font-display font-bold uppercase tracking-tight text-h2">You may also like</h2>
            <div className="mt-12 grid grid-cols-1 gap-8 min-[480px]:grid-cols-2 lg:grid-cols-3">
              {relatedBooks.map((b, i) => (
                <BookCard key={b.slug} slug={b.slug} title={b.title} subtitle={b.subtitle} category={b.category} format={b.format} year={b.year} priceLabel={naira(b.price)} index={i} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
