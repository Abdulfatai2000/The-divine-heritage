'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArticleItem } from '@/features/writing/data/articles-data';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  PenTool,
  Plus,
  Search,
  Edit2,
  Trash2,
  ExternalLink,
  BookOpen,
  Clock,
  Calendar,
  CheckCircle2,
  FileText,
} from 'lucide-react';

interface WritingManagementViewProps {
  initialArticles: ArticleItem[];
}

export function WritingManagementView({ initialArticles }: WritingManagementViewProps) {
  const [articles, setArticles] = useState<ArticleItem[]>(initialArticles);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [editingItem, setEditingItem] = useState<{
    id?: string;
    title: string;
    slug?: string;
    category: string;
    excerpt: string;
    content: string; // newline separated paragraphs in modal
    readingTimeMinutes: number;
    publishedDate: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((a) => set.add(a.category));
    return Array.from(set);
  }, [articles]);

  const filteredArticles = useMemo(() => {
    return articles.filter((a) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);

      const matchesCat =
        categoryFilter === 'all' || a.category === categoryFilter;

      return matchesSearch && matchesCat;
    });
  }, [articles, searchQuery, categoryFilter]);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you certain you wish to delete "${title}"?`)) return;
    try {
      await fetch(`/api/v1/admin/content/writing/${id}`, { method: 'DELETE' });
      setArticles((prev) => prev.filter((a) => a.id !== id));
      setFeedback(`"${title}" deleted.`);
      setTimeout(() => setFeedback(null), 3000);
    } catch {
      setArticles((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.title) return;
    setIsLoading(true);

    try {
      const isNew = !editingItem.id;
      const url = isNew
        ? '/api/v1/admin/content/writing'
        : `/api/v1/admin/content/writing/${editingItem.id}`;
      const method = isNew ? 'POST' : 'PUT';

      const paragraphs = editingItem.content
        .split('\n\n')
        .map((p) => p.trim())
        .filter(Boolean);

      const payload = {
        id: editingItem.id,
        title: editingItem.title,
        slug: editingItem.slug || editingItem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: editingItem.category,
        excerpt: editingItem.excerpt,
        content: paragraphs.length > 0 ? paragraphs : ['Draft paragraph.'],
        readingTimeMinutes: editingItem.readingTimeMinutes || 5,
        publishedDate: editingItem.publishedDate || 'March 2026',
        isEditorialFramework: true,
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        if (isNew) {
          setArticles((prev) => [data.article, ...prev]);
        } else {
          setArticles((prev) =>
            prev.map((a) => (a.id === data.article.id ? data.article : a))
          );
        }
        setFeedback(`Essay "${editingItem.title}" saved.`);
        setEditingItem(null);
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to save essay');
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
                placeholder="Search essays by title, theme, or excerpt..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by Theme"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Theological Themes</option>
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
                category: 'Generational Stewardship',
                excerpt: '',
                content: '',
                readingTimeMinutes: 5,
                publishedDate: 'March 2026',
              })
            }
            className="gap-1.5 text-xs w-full md:w-auto"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Author New Essay</span>
          </Button>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
          <span>
            Published Discourse: <strong className="text-foreground">{filteredArticles.length}</strong>{' '}
            essays
          </span>
          <span className="font-mono text-[11px]">Public Archive: /writing</span>
        </div>
      </Card>

      {/* Essays Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Essay Title & Excerpt</th>
                <th className="py-3 px-4">Theological Theme</th>
                <th className="py-3 px-4">Read Time</th>
                <th className="py-3 px-4">Publication Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredArticles.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    No essays match the search criteria.
                  </td>
                </tr>
              ) : (
                filteredArticles.map((art) => (
                  <tr key={art.id} className="hover:bg-muted/20 transition-colors">
                    {/* Title & Excerpt */}
                    <td className="py-3 px-4 max-w-md">
                      <Link
                        href={`/writing/${art.slug}`}
                        target="_blank"
                        className="font-serif font-bold text-foreground text-sm hover:text-primary transition-colors block"
                      >
                        {art.title}
                      </Link>
                      <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">
                        {art.excerpt}
                      </p>
                    </td>

                    {/* Theme */}
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="text-[10px]">
                        {art.category}
                      </Badge>
                    </td>

                    {/* Read Time */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{art.readingTimeMinutes} min</span>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground">
                      {art.publishedDate || 'November 2026'}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <Badge variant="success" className="text-[10px]">
                        Published
                      </Badge>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setEditingItem({
                              id: art.id,
                              title: art.title,
                              slug: art.slug,
                              category: art.category,
                              excerpt: art.excerpt,
                              content: art.content.join('\n\n'),
                              readingTimeMinutes: art.readingTimeMinutes,
                              publishedDate: art.publishedDate || 'March 2026',
                            })
                          }
                          className="h-7 w-7 p-0"
                          title="Edit Essay"
                        >
                          <Edit2 className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                        </Button>
                        <Link href={`/writing/${art.slug}`} target="_blank">
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="Read on Website">
                            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(art.id, art.title)}
                          className="h-7 w-7 p-0 hover:bg-rose-500/10"
                          title="Delete"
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
            className="bg-card border border-border rounded-xl max-w-2xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-serif font-bold text-base text-foreground">
                {editingItem.id ? `Edit: ${editingItem.title}` : 'Author New Essay'}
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
                <label className="font-medium text-foreground">Essay Title *</label>
                <input
                  type="text"
                  value={editingItem.title}
                  onChange={(e) =>
                    setEditingItem((prev) => (prev ? { ...prev, title: e.target.value } : null))
                  }
                  required
                  placeholder="e.g. Principles of Generational Stewardship"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md font-serif text-sm font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-medium text-foreground">Theological Theme *</label>
                  <input
                    type="text"
                    value={editingItem.category}
                    onChange={(e) =>
                      setEditingItem((prev) => (prev ? { ...prev, category: e.target.value } : null))
                    }
                    required
                    placeholder="e.g. Generational Stewardship"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-medium text-foreground">Estimated Read Time (Minutes)</label>
                  <input
                    type="number"
                    value={editingItem.readingTimeMinutes}
                    onChange={(e) =>
                      setEditingItem((prev) =>
                        prev ? { ...prev, readingTimeMinutes: parseInt(e.target.value, 10) || 5 } : null
                      )
                    }
                    min="1"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Editorial Excerpt *</label>
                <textarea
                  value={editingItem.excerpt}
                  onChange={(e) =>
                    setEditingItem((prev) => (prev ? { ...prev, excerpt: e.target.value } : null))
                  }
                  rows={2}
                  required
                  placeholder="Short introductory abstract for archives and preview cards..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">
                  Essay Manuscript Body * (Separate paragraphs with double Enter)
                </label>
                <textarea
                  value={editingItem.content}
                  onChange={(e) =>
                    setEditingItem((prev) => (prev ? { ...prev, content: e.target.value } : null))
                  }
                  rows={8}
                  required
                  placeholder="First paragraph...&#10;&#10;Second paragraph...&#10;&#10;Third paragraph..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-serif leading-relaxed"
                />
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
                {isLoading ? 'Saving...' : 'Publish Essay'}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

