import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { PUBLICATIONS_CATALOGUE } from '@/features/products/data/books-data';

export const metadata = {
  title: 'Books & Publications',
  description: 'Literary publications and prospective book releases by Mr Emmanuel.',
};

export default function BooksPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container size="wide">
        {/* Breadcrumbs Navigation */}
        <Breadcrumbs items={[{ label: 'Books' }]} className="mb-8" />

        {/* Page Header */}
        <div className="border-b border-border pb-10">
          <SectionHeading
            eyebrow="Literary Works"
            title="Books & Publications"
            description="Transformational volumes, study guides, and prospective literary publications authored by Mr Emmanuel."
            align="left"
            size="lg"
            as="h1"
          />
        </div>

        {/* Transparency Notice regarding Launch Status */}
        <div className="mt-8">
          <Alert variant="info">
            <AlertTitle>Publication Catalogue Notice</AlertTitle>
            <AlertDescription>
              Launch timelines, format options, and retail arrangements for forthcoming publications
              are subject to final stakeholder confirmation with Mr Emmanuel. Publications will open
              for ordering upon official announcement.
            </AlertDescription>
          </Alert>
        </div>

        {/* Catalogue Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PUBLICATIONS_CATALOGUE.map((book) => (
            <Card key={book.id} className="flex flex-col justify-between overflow-hidden">
              {/* Cover Artwork Placeholder */}
              <div className="relative aspect-[3/4] w-full bg-heritage-navy-950 text-white flex flex-col items-center justify-center p-6 text-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(197,160,89,0.2),transparent_70%)]" />
                <span className="relative font-serif text-xs font-semibold tracking-brand text-heritage-gold-400 uppercase">
                  Prospective Publication
                </span>
                <h3 className="relative mt-3 font-serif text-xl font-bold tracking-tight">
                  {book.title}
                </h3>
                <span className="relative mt-2 text-xs text-heritage-navy-200">
                  By Mr Emmanuel
                </span>
                <div className="relative mt-6 rounded border border-heritage-gold-500/40 bg-heritage-navy-900/80 px-2.5 py-1 text-[10px] text-heritage-gold-300">
                  {book.status === 'IN_PREPARATION' ? 'In Editorial Preparation' : 'Upcoming'}
                </div>
              </div>

              {/* Publication Details */}
              <div className="flex-1 flex flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {book.formats.map((fmt) => (
                      <Badge key={fmt} variant="outline" className="text-[10px]">
                        {fmt}
                      </Badge>
                    ))}
                  </div>
                  <h4 className="font-serif text-lg font-bold text-foreground">
                    {book.title}
                  </h4>
                  {book.subtitle && (
                    <p className="text-xs text-primary font-medium mt-0.5">
                      {book.subtitle}
                    </p>
                  )}
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {book.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/60">
                  <p className="text-[11px] text-muted-foreground italic mb-4">
                    {book.notes}
                  </p>
                  <Link href="/contact?subject=Publication+Waitlist">
                    <Button variant="outline" size="sm" className="w-full">
                      Register Interest / Enquire
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
