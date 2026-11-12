import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Manage Products',
};

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Products & Inventory</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Manage physical publications, digital assets, variants, and stock.
          </p>
        </div>
        <Button>+ New Product</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Product Catalogue</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">
            No products configured. Add your first publication or resource.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
