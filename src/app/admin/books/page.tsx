import Link from 'next/link';
import { ProductRepository } from '@/lib/database/repositories';
import { BooksManagementTable } from '@/components/admin/BooksManagementTable';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, BookOpen, Sparkles, Bookmark, Award } from 'lucide-react';

export const metadata = {
  title: 'Books Catalogue | The Divine Heritage Admin',
};

export default async function AdminBooksPage() {
  const allProducts = await ProductRepository.getAll();
  // Filter for publications (items with ISBN, format, or year, or category that isn't general merchandise)
  const books = allProducts.filter(
    (p) => p.isbn || p.category !== 'General Merchandise' && p.category !== 'Study Guides'
  );

  const totalVolumes = books.length;
  const flagshipBook = books.find((b) => b.isFlagship);
  const digitalEditions = books.filter((b) => b.productType === 'DIGITAL' || b.productType === 'BUNDLE').length;
  const publishedCount = books.filter((b) => b.isPublished).length;

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Literary Works & Imprint
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Books & Publications
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Curate Mr Emmanuel’s authored volumes, ISBN registrations, formats, and flagship featured titles.
          </p>
        </div>

        <Link href="/admin/books/new">
          <Button variant="primary" size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            <span>Add New Book</span>
          </Button>
        </Link>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Authored Titles
            </span>
            <BookOpen className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">{totalVolumes}</div>
            <p className="text-xs text-muted-foreground">In active circulation & archives</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Flagship Title
            </span>
            <Sparkles className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-base font-bold font-sans text-primary truncate">
              {flagshipBook?.title || 'None designated'}
            </div>
            <p className="text-xs text-muted-foreground">Featured on hero storefront</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Digital / eBooks
            </span>
            <Bookmark className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">{digitalEditions}</div>
            <p className="text-xs text-muted-foreground">PDF & ePub editions ready</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Publicly Live
            </span>
            <Award className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-emerald-500">{publishedCount}</div>
            <p className="text-xs text-muted-foreground">Live on public bookstore</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Table */}
      <BooksManagementTable initialBooks={books} />
    </div>
  );
}

