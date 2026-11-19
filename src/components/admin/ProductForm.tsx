'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ProductItem } from '@/lib/database/repositories';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import {
  ArrowLeft,
  Save,
  Trash2,
  BookOpen,
  Image as ImageIcon,
  DollarSign,
  Layers,
  FileCheck,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';

interface ProductFormProps {
  initialData?: ProductItem;
  categories: string[];
}

export function ProductForm({ initialData, categories }: ProductFormProps) {
  const router = useRouter();
  const isEditing = Boolean(initialData);

  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    subtitle: initialData?.subtitle || '',
    slug: initialData?.slug || '',
    category: initialData?.category || categories[0] || 'Purpose & Leadership',
    productType: initialData?.productType || 'PHYSICAL',
    price: initialData?.price ? String(initialData.price) : '',
    salePrice: initialData?.salePrice ? String(initialData.salePrice) : '',
    sku: initialData?.sku || '',
    stockCount: initialData?.stockCount !== undefined ? String(initialData.stockCount) : '100',
    isFlagship: initialData?.isFlagship || false,
    isPublished: initialData?.isPublished !== undefined ? initialData.isPublished : true,
    coverImage: initialData?.coverImage || '/images/books-cover/final-year-chronicles.jpg',
    format: initialData?.format || 'Hardcover & Digital',
    year: initialData?.year || '2026',
    isbn: initialData?.isbn || '978-978-000-000-0',
    summary: initialData?.summary || '',
    description: initialData?.description || '',
    digitalDownloadUrl: initialData?.digitalDownloadUrl || '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData((prev) => {
      const next = { ...prev, title };
      if (!isEditing && !prev.slug) {
        next.slug = title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '');
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setFieldErrors({});

    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price) || 0,
        salePrice: formData.salePrice ? parseFloat(formData.salePrice) : undefined,
        stockCount: parseInt(formData.stockCount, 10) || 0,
      };

      const url = isEditing
        ? `/api/v1/admin/products/${initialData?.id}`
        : '/api/v1/admin/products';

      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
          setError('Please resolve the validation errors below.');
        } else {
          setError(data.error || 'Failed to save product.');
        }
        setIsLoading(false);
        return;
      }

      router.push('/admin/products');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!initialData) return;
    if (!confirm(`Are you certain you wish to delete "${initialData.title}"?`)) return;

    setIsLoading(true);
    try {
      const res = await fetch(`/api/v1/admin/products/${initialData.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        router.push('/admin/products');
        router.refresh();
      } else {
        const d = await res.json();
        setError(d.error || 'Failed to delete product.');
        setIsLoading(false);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete product.');
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      {/* Top Bar Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-5">
        <div className="flex items-center gap-3">
          <Link href="/admin/products">
            <Button variant="ghost" size="sm" type="button" className="gap-1.5 text-muted-foreground">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Catalogue</span>
            </Button>
          </Link>
          <span className="text-border">|</span>
          <h1 className="font-serif text-xl font-bold text-foreground">
            {isEditing ? `Edit: ${initialData?.title}` : 'Create New Product'}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {isEditing && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDelete}
              disabled={isLoading}
              className="text-rose-500 hover:text-rose-600 hover:bg-rose-500/10 border-rose-500/30 gap-1.5"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete</span>
            </Button>
          )}

          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={isLoading}
            className="gap-1.5"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{isLoading ? 'Saving...' : isEditing ? 'Update Product' : 'Publish Product'}</span>
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-lg text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Main Product Data */}
        <div className="lg:col-span-2 space-y-6">
          {/* General Information */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                General Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Product Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleTitleChange}
                  placeholder="e.g. Final Year Chronicles"
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {fieldErrors.title && (
                  <p className="text-rose-500 text-[11px]">{fieldErrors.title[0]}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Subtitle / Edition Subtitle</label>
                <input
                  type="text"
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleChange}
                  placeholder="e.g. Navigating the Defining Season with Purpose, Faith, and Excellence"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">URL Slug</label>
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    placeholder="final-year-chronicles"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-[11px] text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                    <option value="General Merchandise">General Merchandise</option>
                    <option value="Study Guides">Study Guides</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Editorial Summary *</label>
                <textarea
                  name="summary"
                  value={formData.summary}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Concise overview presented on catalog cards and previews..."
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {fieldErrors.summary && (
                  <p className="text-rose-500 text-[11px]">{fieldErrors.summary[0]}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Comprehensive Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Full literary exposition, chapter highlights, and endorsement excerpts..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </CardContent>
          </Card>

          {/* Pricing & Stock Details */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-primary" />
                Pricing & Inventory
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Regular Price (NGN ₦) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="8500"
                    min="0"
                    step="100"
                    required
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  {fieldErrors.price && (
                    <p className="text-rose-500 text-[11px]">{fieldErrors.price[0]}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Sale / Discount Price (NGN ₦)</label>
                  <input
                    type="number"
                    name="salePrice"
                    value={formData.salePrice}
                    onChange={handleChange}
                    placeholder="Optional promo price"
                    min="0"
                    step="100"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Stock Keeping Unit (SKU)</label>
                  <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    placeholder="e.g. TDH-BK-101"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Available Quantity in Stock *</label>
                  <input
                    type="number"
                    name="stockCount"
                    value={formData.stockCount}
                    onChange={handleChange}
                    min="0"
                    required
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right 1 Col: Publishing Settings & Metadata */}
        <div className="space-y-6">
          {/* Status & Classification */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <Layers className="h-4 w-4 text-primary" />
                Product Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Product Type</label>
                <select
                  name="productType"
                  value={formData.productType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="PHYSICAL">Physical Edition (Printed Book)</option>
                  <option value="DIGITAL">Digital Resource (PDF/ePub)</option>
                  <option value="BUNDLE">Bundle (Print + Instant Download)</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/20">
                <div className="space-y-0.5">
                  <span className="font-semibold text-foreground">Publish to Store</span>
                  <p className="text-[11px] text-muted-foreground">Visible to public patrons</p>
                </div>
                <input
                  type="checkbox"
                  name="isPublished"
                  checked={formData.isPublished}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/20">
                <div className="space-y-0.5">
                  <span className="font-semibold text-foreground">Flagship Publication</span>
                  <p className="text-[11px] text-muted-foreground">Featured prominently on homepage</p>
                </div>
                <input
                  type="checkbox"
                  name="isFlagship"
                  checked={formData.isFlagship}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                />
              </div>
            </CardContent>
          </Card>

          {/* Book / Asset Metadata */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <FileCheck className="h-4 w-4 text-primary" />
                Metadata & Assets
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Cover Image Path</label>
                <input
                  type="text"
                  name="coverImage"
                  value={formData.coverImage}
                  onChange={handleChange}
                  placeholder="/images/books-cover/final-year-chronicles.jpg"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-[11px] text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Binding Format</label>
                <input
                  type="text"
                  name="format"
                  value={formData.format}
                  onChange={handleChange}
                  placeholder="Hardcover & Digital"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-foreground">ISBN Identifier</label>
                <input
                  type="text"
                  name="isbn"
                  value={formData.isbn}
                  onChange={handleChange}
                  placeholder="978-978-980-01-2"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-[11px] text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Publication Year</label>
                <input
                  type="text"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  placeholder="2026"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-[11px] text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {(formData.productType === 'DIGITAL' || formData.productType === 'BUNDLE') && (
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Digital Download File URL</label>
                  <input
                    type="text"
                    name="digitalDownloadUrl"
                    value={formData.digitalDownloadUrl}
                    onChange={handleChange}
                    placeholder="/assets/downloads/sample.epub"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-[11px] text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <p className="text-[10px] text-muted-foreground">
                    Served securely through signed tokens upon payment confirmation.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}

