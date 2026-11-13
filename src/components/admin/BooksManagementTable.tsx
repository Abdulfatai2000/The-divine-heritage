'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductItem } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Search,
  Plus,
  BookOpen,
  Edit2,
  Trash2,
  ExternalLink,
  Sparkles,
  Calendar,
  Layers,
} from 'lucide-react';
import { naira } from '@/data/catalog';

interface BooksManagementTableProps {
  initialBooks: ProductItem[];
}

export function BooksManagementTable({ initialBooks }: BooksManagementTableProps) {
  const [books, setBooks] = useState<ProductItem[]>(initialBooks);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [feedback, setFeedback] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    books.forEach((b) => set.add(b.category));
    return Array.from(set);
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        (b.subtitle && b.subtitle.toLowerCase().includes(q)) ||
        (b.isbn && b.isbn.toLowerCase().includes(q)) ||
        b.category.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === 'all' ||
        b.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesFormat =
        selectedFormat === 'all' ||
        (b.format && b.format.toLowerCase().includes(selectedFormat.toLowerCase()));

      return matchesSearch && matchesCategory && matchesFormat;
    });
  }, [books, searchQuery, selectedCategory, selectedFormat]);

  const handleToggleFlagship = async (id: string, current: boolean) => {
    try {
      const res = await fetch(`/api/v1/admin/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFlagship: !current }),
      });
      if (res.ok) {
        setBooks((prev) =>
          prev.map((b) => (b.id === id ? { ...b, isFlagship: !current } : b))
        );
        setFeedback('Flagship publication updated.');
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch {
      // fallback local update
      setBooks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, isFlagship: !current } : b))
      );
    }
  };

  const handleTogglePublished = async (id: string, current: boolean) => {
    try {
      const res = await fetch(`/api/v1/admin/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !current }),
      });
      if (res.ok) {
        setBooks((prev) =>
          prev.map((b) => (b.id === id ? { ...b, isPublished: !current } : b))
        );
      }
    } catch {
      setBooks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, isPublished: !current } : b))
      );
    }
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

      {/* Filter and Search Bar */}
      <Card className="p-4 border border-border/80 bg-card space-y-4">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search books by title, ISBN, or theme..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by Theme"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Literary Themes</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={selectedFormat}
              onChange={(e) => setSelectedFormat(e.target.value)}
              aria-label="Filter by Format"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Formats</option>
              <option value="hardcover">Hardcover</option>
              <option value="paperback">Paperback</option>
              <option value="digital">Digital / eBook</option>
              <option value="devotional">Devotional</option>
            </select>

            {(searchQuery || selectedCategory !== 'all' || selectedFormat !== 'all') && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedFormat('all');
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
            Curated Volumes: <strong className="text-foreground">{filteredBooks.length}</strong> of{' '}
            {books.length} publications
          </span>
          <span className="font-mono text-[11px]">Editorial Imprint: The Divine Heritage</span>
        </div>
      </Card>

      {/* Books Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Publication Details</th>
                <th className="py-3 px-4">Theme & Year</th>
                <th className="py-3 px-4">Binding & ISBN</th>
                <th className="py-3 px-4">Price (NGN)</th>
                <th className="py-3 px-4">Flagship</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredBooks.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground">
                    No books matched your criteria.
                  </td>
                </tr>
              ) : (
                filteredBooks.map((b) => (
                  <tr key={b.id} className="hover:bg-muted/20 transition-colors">
                    {/* Thumbnail & Title */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-14 w-10 rounded overflow-hidden bg-muted border border-border flex-shrink-0 shadow-sm">
                          {b.coverImage ? (
                            <Image
                              src={b.coverImage}
                              alt={b.title}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full w-full">
                              <BookOpen className="h-4 w-4 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="space-y-0.5 max-w-sm">
                          <Link
                            href={`/admin/books/${b.id}`}
                            className="font-serif font-bold text-foreground text-sm hover:text-primary transition-colors block"
                          >
                            {b.title}
                          </Link>
                          {b.subtitle && (
                            <p className="text-[11px] text-muted-foreground line-clamp-1">
                              {b.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Theme & Year */}
                    <td className="py-3 px-4">
                      <div className="font-medium text-foreground">{b.category}</div>
                      <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{b.year || '2026'}</span>
                      </div>
                    </td>

                    {/* Binding & ISBN */}
                    <td className="py-3 px-4">
                      <div className="text-foreground">{b.format}</div>
                      <div className="font-mono text-[10px] text-muted-foreground">
                        {b.isbn || 'Pending ISBN'}
                      </div>
                    </td>

                    {/* Price */}
                    <td className="py-3 px-4">
                      <div className="font-serif font-semibold text-primary text-sm">
                        {naira(b.price)}
                      </div>
                      {b.salePrice && (
                        <div className="text-[10px] text-muted-foreground line-through">
                          {naira(b.salePrice)}
                        </div>
                      )}
                    </td>

                    {/* Flagship Toggle */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleFlagship(b.id, Boolean(b.isFlagship))}
                        className="text-left"
                      >
                        <Badge
                          variant={b.isFlagship ? 'secondary' : 'outline'}
                          className={`cursor-pointer text-[10px] flex items-center gap-1 ${
                            b.isFlagship ? 'border-primary/40 text-primary' : 'text-muted-foreground'
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>{b.isFlagship ? 'Flagship' : 'Standard'}</span>
                        </Badge>
                      </button>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleTogglePublished(b.id, Boolean(b.isPublished))}
                        className="text-left"
                      >
                        <Badge
                          variant={b.isPublished ? 'success' : 'outline'}
                          className="cursor-pointer text-[10px]"
                        >
                          {b.isPublished ? 'Published' : 'Draft'}
                        </Badge>
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link href={`/admin/books/${b.id}`}>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="Edit Book">
                            <Edit2 className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                          </Button>
                        </Link>
                        <Link href={`/books/${b.slug}`} target="_blank">
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="View Book Page">
                            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                          </Button>
                        </Link>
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

