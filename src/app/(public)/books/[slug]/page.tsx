import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBook, books, naira } from '@/data/catalog';
import { BookCover } from '@/components/site/BookCover';
import { BookActionButtons } from '@/components/site/BookActionButtons';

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
    <div className="mx-auto max-w-7xl px-6 py-16">
      {/* Return Link */}
      <Link
        href="/books"
        className="text-sm text-muted-foreground hover:text-primary transition-colors inline-block"
      >
        &larr; All books
      </Link>

      {/* Book Presentation Section */}
      <div className="mt-10 grid gap-14 md:grid-cols-2">
        <BookCover
          src={book.cover}
          alt={book.title}
          priority
          className="mx-auto aspect-[2/3] w-full max-w-md shadow-book"
        />

        <div className="rise flex flex-col justify-center">
          <p className="eyebrow">
            {book.category} &bull; {book.year}
          </p>
          <h1 className="mt-4 text-5xl font-serif text-primary md:text-6xl">
            {book.title}
          </h1>
          <p className="mt-3 font-serif text-2xl italic text-muted-foreground">
            {book.subtitle}
          </p>
          <p className="mt-8 text-lg leading-relaxed text-foreground/90">
            {book.summary}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-border py-6 text-sm">
            <div>
              <dt className="text-muted-foreground text-xs uppercase tracking-wider">Format</dt>
              <dd className="font-semibold text-foreground mt-1">{book.format}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-xs uppercase tracking-wider">Price</dt>
              <dd className="font-serif text-3xl text-primary font-bold mt-1">
                {naira(book.price)}
              </dd>
            </div>
          </dl>

          <BookActionButtons book={book} />
        </div>
      </div>

      {/* Recommendations Section */}
      {relatedBooks.length > 0 && (
        <section className="mt-28 border-t border-border pt-16">
          <h2 className="text-3xl font-serif text-primary md:text-4xl">You may also like</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
            {relatedBooks.map((b) => (
              <Link key={b.slug} href={`/books/${b.slug}`} className="group block">
                <BookCover src={b.cover} alt={b.title} className="aspect-[2/3]" />
                <p className="mt-4 font-serif text-xl text-primary group-hover:text-gold transition-colors">
                  {b.title}
                </p>
                <p className="text-sm text-gold mt-1">{naira(b.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

