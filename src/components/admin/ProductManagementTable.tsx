'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductItem } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import {
  Search,
  Plus,
  Filter,
  Eye,
  Edit2,
  Trash2,
  ExternalLink,
  Package,
  Sparkles,
  BookOpen,
  Download,
  AlertCircle,
} from 'lucide-react';
import { naira } from '@/data/catalog';

interface ProductManagementTableProps {
  initialProducts: ProductItem[];
  categories: string[];
}

export function ProductManagementTable({
  initialProducts,
  categories,
}: ProductManagementTableProps) {
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [feedback, setFeedback] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.subtitle && p.subtitle.toLowerCase().includes(q));

      // Category
      const matchesCategory =
        selectedCategory === 'all' ||
        p.category.toLowerCase() === selectedCategory.toLowerCase();

      // Type
      const matchesType =
        selectedType === 'all' || p.productType === selectedType;

      // Stock
      let matchesStock = true;
      if (stockFilter === 'in_stock') matchesStock = p.stockCount > 80;
      if (stockFilter === 'low_stock') matchesStock = p.stockCount > 0 && p.stockCount <= 80;
      if (stockFilter === 'out_of_stock') matchesStock = p.stockCount === 0;

      return matchesSearch && matchesCategory && matchesType && matchesStock;
    });
  }, [products, searchQuery, selectedCategory, selectedType, stockFilter]);

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Are you sure you wish to archive "${title}"?`)) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setFeedback(`"${title}" has been archived from the catalogue.`);
      setTimeout(() => setFeedback(null), 4000);
    }
  };

  const handleTogglePublished = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isPublished: !p.isPublished } : p
      )
    );
  };

  return (
    <div className="space-y-6">
      {feedback && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-600 dark:text-emerald-400 text-xs flex items-center justify-between">
          <span>{feedback}</span>
          <button onClick={() => setFeedback(null)} className="font-bold ml-2">
            &times;
          </button>
        </div>
      )}

      {/* Filter and Search Controls */}
      <Card className="p-4 border border-border/80 bg-card space-y-4">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by title, SKU, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by Category"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              aria-label="Filter by Product Type"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Types</option>
              <option value="PHYSICAL">Physical Edition</option>
              <option value="DIGITAL">Digital Resource</option>
              <option value="BUNDLE">Bundle (Print + Digital)</option>
            </select>

            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              aria-label="Filter by Stock Status"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Stock Statuses</option>
              <option value="in_stock">In Stock (&gt;80)</option>
              <option value="low_stock">Low Stock (1-80)</option>
              <option value="out_of_stock">Out of Stock</option>
            </select>

            {(searchQuery || selectedCategory !== 'all' || selectedType !== 'all' || stockFilter !== 'all') && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedType('all');
                  setStockFilter('all');
                }}
                className="text-xs text-muted-foreground hover:text-foreground h-8"
              >
                Reset Filters
              </Button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
          <span>
            Showing <strong className="text-foreground">{filteredProducts.length}</strong> of{' '}
            {products.length} products
          </span>
          <span className="font-mono text-[11px]">
            Pricing Currency: NGN (₦)
          </span>
        </div>
      </Card>

      {/* Products Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Publication / Item</th>
                <th className="py-3 px-4">SKU & Category</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Price (NGN)</th>
                <th className="py-3 px-4">Inventory</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground">
                    No products matched your search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                    {/* Thumbnail & Title */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-9 rounded overflow-hidden bg-muted border border-border flex-shrink-0">
                          {p.coverImage ? (
                            <Image
                              src={p.coverImage}
                              alt={p.title}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full w-full">
                              <BookOpen className="h-4 w-4 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="space-y-0.5 max-w-xs">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-foreground text-xs hover:text-primary transition-colors">
                              <Link href={`/admin/products/${p.id}`}>{p.title}</Link>
                            </span>
                            {p.isFlagship && (
                              <Badge variant="outline" className="text-[9px] px-1 py-0 text-amber-500 border-amber-500/40">
                                Flagship
                              </Badge>
                            )}
                          </div>
                          {p.subtitle && (
                            <p className="text-[11px] text-muted-foreground truncate">
                              {p.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* SKU & Category */}
                    <td className="py-3 px-4">
                      <div className="font-mono text-[11px] text-foreground">{p.sku}</div>
                      <div className="text-[11px] text-muted-foreground">{p.category}</div>
                    </td>

                    {/* Type Badge */}
                    <td className="py-3 px-4">
                      <Badge
                        variant={
                          p.productType === 'BUNDLE'
                            ? 'secondary'
                            : p.productType === 'DIGITAL'
                            ? 'outline'
                            : 'default'
                        }
                        className="text-[10px]"
                      >
                        {p.productType}
                      </Badge>
                    </td>

                    {/* Price */}
                    <td className="py-3 px-4">
                      <div className="font-serif font-semibold text-primary text-sm">
                        {naira(p.price)}
                      </div>
                      {p.salePrice && (
                        <div className="text-[10px] text-muted-foreground line-through">
                          {naira(p.salePrice)}
                        </div>
                      )}
                    </td>

                    {/* Stock */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            p.stockCount === 0
                              ? 'bg-rose-500'
                              : p.stockCount <= 80
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                          }`}
                        />
                        <span className="font-mono font-medium text-foreground">
                          {p.stockCount} units
                        </span>
                      </div>
                      <span className="text-[10px] text-muted-foreground">
                        {p.stockCount === 0
                          ? 'Out of stock'
                          : p.stockCount <= 80
                          ? 'Low stock warning'
                          : 'Available'}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleTogglePublished(p.id)}
                        className="text-left"
                      >
                        <Badge
                          variant={p.isPublished ? 'success' : 'outline'}
                          className="cursor-pointer text-[10px]"
                        >
                          {p.isPublished ? 'Live on Store' : 'Draft'}
                        </Badge>
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link href={`/admin/products/${p.id}`}>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="Edit Product">
                            <Edit2 className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                          </Button>
                        </Link>
                        <Link href={`/books/${p.slug}`} target="_blank">
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="Preview Public Page">
                            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0 hover:bg-rose-500/10"
                          onClick={() => handleDelete(p.id, p.title)}
                          title="Archive Product"
                        >
                          <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-rose-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

