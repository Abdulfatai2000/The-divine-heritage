import Link from 'next/link';
import { ProductRepository } from '@/lib/database/repositories';
import { ProductManagementTable } from '@/components/admin/ProductManagementTable';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, Package, BookOpen, Download, AlertTriangle } from 'lucide-react';
import { naira } from '@/data/catalog';

export const metadata = {
  title: 'Products & Store Inventory | The Divine Heritage',
};

export default async function AdminProductsPage() {
  const products = await ProductRepository.getAll();
  const categories = await ProductRepository.getCategories();

  // Metrics
  const totalProducts = products.length;
  const physicalItems = products.filter((p) => p.productType === 'PHYSICAL' || p.productType === 'BUNDLE').length;
  const digitalItems = products.filter((p) => p.productType === 'DIGITAL' || p.productType === 'BUNDLE').length;
  const lowStockCount = products.filter((p) => p.stockCount <= 80).length;

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Store & Merchandise
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Product Catalogue & Stock
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage literary publications, study companions, digital editions, pricing, and stock levels.
          </p>
        </div>

        <Link href="/admin/products/new">
          <Button variant="primary" size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            <span>Create New Product</span>
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Listed
            </span>
            <Package className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">Active store merchandise</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Physical Editions
            </span>
            <BookOpen className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">{physicalItems}</div>
            <p className="text-xs text-muted-foreground">Hardcover & paperbacks</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Digital Resources
            </span>
            <Download className="h-4 w-4 text-emerald-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">{digitalItems}</div>
            <p className="text-xs text-muted-foreground">PDFs, ePubs & bundles</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Low Stock Alerts
            </span>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-amber-500">{lowStockCount}</div>
            <p className="text-xs text-muted-foreground">Publications &le; 80 units</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Interactive Table */}
      <ProductManagementTable
        initialProducts={products}
        categories={categories}
      />
    </div>
  );
}
