import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Product Categories',
};

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight sm:text-3xl">Categories</h1>
          <p className="text-xs text-muted-foreground mt-1">Organise catalogue entries and collections.</p>
        </div>
        <Button>+ New Category</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Existing Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">No categories established.</p>
        </CardContent>
      </Card>
    </div>
  );
}
