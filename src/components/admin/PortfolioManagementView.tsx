'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PortfolioWorkRecord } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Briefcase,
  Plus,
  Search,
  Edit2,
  Trash2,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Save,
} from 'lucide-react';

interface PortfolioManagementViewProps {
  initialWorks: PortfolioWorkRecord[];
}

export function PortfolioManagementView({ initialWorks }: PortfolioManagementViewProps) {
  const [works, setWorks] = useState<PortfolioWorkRecord[]>(initialWorks);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [editingItem, setEditingItem] = useState<Partial<PortfolioWorkRecord> | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    works.forEach((w) => set.add(w.category));
    return Array.from(set);
  }, [works]);

  const filteredWorks = useMemo(() => {
    return works.filter((w) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.client.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q);

      const matchesCat =
        selectedCategory === 'all' ||
        w.category.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesCat;
    });
  }, [works, searchQuery, selectedCategory]);

  const handleToggleFeatured = async (id: string, current: boolean) => {
    try {
      const res = await fetch(`/api/v1/admin/content/portfolio/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFeatured: !current }),
      });
      if (res.ok) {
        setWorks((prev) =>
          prev.map((w) => (w.id === id ? { ...w, isFeatured: !current } : w))
        );
        setFeedback('Featured status updated.');
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch {
      setWorks((prev) =>
        prev.map((w) => (w.id === id ? { ...w, isFeatured: !current } : w))
      );
    }
  };

  const handleToggleStatus = async (id: string, current: 'PUBLISHED' | 'DRAFT') => {
    const next = current === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    try {
      const res = await fetch(`/api/v1/admin/content/portfolio/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: next }),
      });
      if (res.ok) {
        setWorks((prev) =>
          prev.map((w) => (w.id === id ? { ...w, status: next } : w))
        );
      }
    } catch {
      setWorks((prev) =>
        prev.map((w) => (w.id === id ? { ...w, status: next } : w))
      );
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you wish to delete "${title}"?`)) return;
    try {
      await fetch(`/api/v1/admin/content/portfolio/${id}`, { method: 'DELETE' });
      setWorks((prev) => prev.filter((w) => w.id !== id));
      setFeedback(`"${title}" deleted.`);
      setTimeout(() => setFeedback(null), 3000);
    } catch {
      setWorks((prev) => prev.filter((w) => w.id !== id));
    }
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.title) return;
    setIsLoading(true);

    try {
      const isNew = !editingItem.id;
      const url = isNew
        ? '/api/v1/admin/content/portfolio'
        : `/api/v1/admin/content/portfolio/${editingItem.id}`;
      const method = isNew ? 'POST' : 'PUT';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingItem),
      });

      const data = await res.json();
      if (res.ok) {
        if (isNew) {
          setWorks((prev) => [data.portfolio, ...prev]);
        } else {
          setWorks((prev) =>
            prev.map((w) => (w.id === data.project.id ? data.project : w))
          );
        }
        setFeedback(`Project "${editingItem.title}" saved.`);
        setEditingItem(null);
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to save project');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {feedback && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-600 dark:text-emerald-400 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>{feedback}</span>
          </div>
          <button onClick={() => setFeedback(null)} className="font-bold">
            &times;
          </button>
        </div>
      )}

      {/* Toolbar */}
      <Card className="p-4 border border-border/80 bg-card space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search works by title, client, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by Category"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Creative Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() =>
              setEditingItem({
                title: '',
                category: 'Publishing',
                client: '',
                summary: '',
                description: '',
                cover: '/images/books-cover/final-year-chronicles.jpg',
                isFeatured: false,
                status: 'PUBLISHED',
              })
            }
            className="gap-1.5 text-xs w-full md:w-auto"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Portfolio Work</span>
          </Button>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
          <span>
            Creative Works: <strong className="text-foreground">{filteredWorks.length}</strong> of{' '}
            {works.length} items
          </span>
          <span className="font-mono text-[11px]">Public Route: /portfolio</span>
        </div>
      </Card>

      {/* Projects Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Project & Visual</th>
                <th className="py-3 px-4">Client / Organization</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Featured</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredWorks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    No portfolio works found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredWorks.map((w) => (
                  <tr key={w.id} className="hover:bg-muted/20 transition-colors">
                    {/* Cover & Title */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 rounded overflow-hidden bg-muted border border-border flex-shrink-0">
                          <Image src={w.cover} alt={w.title} fill className="object-cover" />
                        </div>
                        <div className="space-y-0.5 max-w-xs">
                          <span className="font-semibold text-foreground text-xs block">
                            {w.title}
                          </span>
                          <p className="text-[11px] text-muted-foreground line-clamp-1">
                            {w.summary}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Client */}
                    <td className="py-3 px-4 text-foreground font-medium">
                      {w.client}
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="text-[10px]">
                        {w.category}
                      </Badge>
                    </td>

                    {/* Featured Toggle */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleFeatured(w.id, w.isFeatured)}
                        className="text-left"
                      >
                        <Badge
                          variant={w.isFeatured ? 'secondary' : 'outline'}
                          className={`cursor-pointer text-[10px] flex items-center gap-1 ${
                            w.isFeatured ? 'border-primary/40 text-primary' : 'text-muted-foreground'
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>{w.isFeatured ? 'Featured' : 'Standard'}</span>
                        </Badge>
                      </button>
                    </td>

                    {/* Status Toggle */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleStatus(w.id, w.status)}
                        className="text-left"
                      >
                        <Badge
                          variant={w.status === 'PUBLISHED' ? 'success' : 'outline'}
                          className="cursor-pointer text-[10px]"
                        >
                          {w.status}
                        </Badge>
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingItem({ ...w })}
                          className="h-7 w-7 p-0"
                          title="Edit Project"
                        >
                          <Edit2 className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                        </Button>
                        <Link href={`/portfolio/${w.slug}`} target="_blank">
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="View Public Page">
                            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(w.id, w.title)}
                          className="h-7 w-7 p-0 hover:bg-rose-500/10"
                          title="Delete Project"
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

      {/* Edit / Create Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSaveModal}
            className="bg-card border border-border rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-serif font-bold text-base text-foreground">
                {editingItem.id ? `Edit: ${editingItem.title}` : 'Add New Portfolio Project'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="text-muted-foreground hover:text-foreground font-bold"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-medium text-foreground">Project Title *</label>
                <input
                  type="text"
                  value={editingItem.title || ''}
                  onChange={(e) =>
                    setEditingItem((prev) => ({ ...prev, title: e.target.value }))
                  }
                  required
                  placeholder="e.g. Sunday Service Campaign"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-medium text-foreground">Client Name *</label>
                  <input
                    type="text"
                    value={editingItem.client || ''}
                    onChange={(e) =>
                      setEditingItem((prev) => ({ ...prev, client: e.target.value }))
                    }
                    required
                    placeholder="e.g. Church ministry"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-medium text-foreground">Category *</label>
                  <input
                    type="text"
                    value={editingItem.category || ''}
                    onChange={(e) =>
                      setEditingItem((prev) => ({ ...prev, category: e.target.value }))
                    }
                    required
                    placeholder="e.g. Faith & Community"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Cover Image Path</label>
                <input
                  type="text"
                  value={editingItem.cover || ''}
                  onChange={(e) =>
                    setEditingItem((prev) => ({ ...prev, cover: e.target.value }))
                  }
                  placeholder="/images/profile/hero-study.jpg"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-[11px] text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Summary Overview *</label>
                <textarea
                  value={editingItem.summary || ''}
                  onChange={(e) =>
                    setEditingItem((prev) => ({ ...prev, summary: e.target.value }))
                  }
                  rows={2}
                  required
                  placeholder="Concise overview for catalog grid..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingItem.isFeatured || false}
                    onChange={(e) =>
                      setEditingItem((prev) => ({ ...prev, isFeatured: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                  />
                  <span className="text-foreground">Feature on Homepage</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingItem.status === 'PUBLISHED'}
                    onChange={(e) =>
                      setEditingItem((prev) => ({
                        ...prev,
                        status: e.target.checked ? 'PUBLISHED' : 'DRAFT',
                      }))
                    }
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                  />
                  <span className="text-foreground">Published Live</span>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditingItem(null)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" disabled={isLoading}>
                {isLoading ? 'Saving...' : 'Save Project'}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

