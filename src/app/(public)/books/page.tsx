import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata = {
  title: 'Books & Publications',
  description: 'Explore books authored by Mr Emmanuel in physical and digital editions.',
};

export default function BooksPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-8">
        <span className="font-serif text-xs font-semibold tracking-widest text-primary uppercase">
          Literary Works
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Books & Publications
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Transformational insights written to enlighten the mind and nourish the spirit.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {/* Placeholder for approved books from database / catalogue */}
        <Card className="flex flex-col">
          <div className="aspect-[3/4] w-full bg-muted flex items-center justify-center p-6 text-center text-muted-foreground">
            <span className="font-serif text-sm tracking-wider uppercase">Book Cover Artwork</span>
          </div>
          <CardHeader className="flex-1">
            <CardTitle>Publications Catalogue</CardTitle>
            <CardDescription>
              Available editions: Hardcover, Paperback, and Instant Digital Download (PDF/EPUB).
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Link href="/store">
              <Button className="w-full">View in Store & Order</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
