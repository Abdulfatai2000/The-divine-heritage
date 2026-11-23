import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBook, books, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
import { BookActionButtons } from '@/components/site/BookActionButtons';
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
    <div className="section bg-background font-sans">
      <Container size="wide">
        {/* Return Link */}
        <Link
          href="/books"
          className="inline-flex min-h-[44px] items-center text-sm font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
        >
          &larr; All books
        </Link>

        {/* Book Presentation Section */}
        <div className="mt-8 grid gap-14 md:grid-cols-2">
          <BookCover
            src={book.cover}
            alt={book.title}
            priority
            className="mx-auto aspect-book w-full max-w-md shadow-book rounded-none"
          />

          <div className="rise flex flex-col justify-center">
            <p className="eyebrow">
              {book.category} &bull; {book.year}
            </p>
            <h1 className="mt-4 font-serif text-h1 text-primary">
              {book.title}
            </h1>
            <p className="mt-3 font-serif text-2xl italic text-muted-foreground">
              {book.subtitle}
            </p>
            <p className="mt-8 text-lead leading-relaxed text-foreground/90">
              {book.summary}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-border py-6 text-sm">
              <div>
                <dt className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">Format</dt>
                <dd className="font-semibold text-foreground mt-1">{book.format}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">Price</dt>
                <dd className="price font-serif text-3xl text-primary font-bold mt-1 lining-nums tabular-nums">
                  <span className="font-sans font-normal mr-0.5">₦</span>{book.price.toLocaleString('en-NG')}
                </dd>
              </div>
            </dl>

            <BookActionButtons book={book} />
          </div>
        </div>

        {/* Recommendations Section */}
        {relatedBooks.length > 0 && (
          <section className="mt-28 border-t border-border pt-16">
            <h2 className="font-serif text-h2 text-primary">You may also like</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
              {relatedBooks.map((b) => (
                <Link key={b.slug} href={`/books/${b.slug}`} className="group block">
                  <BookCover src={b.cover} alt={b.title} className="aspect-book rounded-none" />
                  <p className="mt-4 font-serif text-h3 text-primary group-hover:text-brass transition-colors line-clamp-2">
                    {b.title}
                  </p>
                  <p className="price text-sm text-gold mt-1 font-sans font-medium lining-nums tabular-nums">{naira(b.price)}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
