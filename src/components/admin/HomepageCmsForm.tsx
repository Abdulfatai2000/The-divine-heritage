'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { HomepageContent, ProductItem, PortfolioWorkRecord } from '@/lib/database/repositories';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import {
  Save,
  Home,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  BookOpen,
  Briefcase,
  Quote,
  Megaphone,
} from 'lucide-react';

interface HomepageCmsFormProps {
  initialContent: HomepageContent;
  availableBooks: ProductItem[];
  availableWorks: PortfolioWorkRecord[];
}

export function HomepageCmsForm({
  initialContent,
  availableBooks,
  availableWorks,
}: HomepageCmsFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState(initialContent);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleProject = (slug: string) => {
    setFormData((prev) => {
      const current = prev.featuredProjectSlugs || [];
      const exists = current.includes(slug);
      const next = exists ? current.filter((s) => s !== slug) : [...current, slug];
      return { ...prev, featuredProjectSlugs: next };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/v1/admin/content/homepage', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', message: data.error || 'Failed to save homepage settings.' });
      } else {
        setFormData(data.homepage);
        setFeedback({ type: 'success', message: 'Homepage copy and featured selections updated.' });
        router.refresh();
      }
    } catch (err: any) {
      setFeedback({ type: 'error', message: err.message || 'Error updating homepage.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
              CMS Editor
            </span>
            <span className="text-border">|</span>
            <span className="text-xs text-muted-foreground font-mono">
              Last modified: {new Date(formData.updatedAt).toLocaleTimeString()}
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Homepage Hero & Featured Content
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/" target="_blank">
            <Button variant="outline" size="sm" type="button" className="gap-1.5 text-xs">
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Preview Live</span>
            </Button>
          </Link>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={isLoading}
            className="gap-1.5 text-xs"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{isLoading ? 'Saving...' : 'Publish Changes'}</span>
          </Button>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-lg border text-xs flex items-center justify-between ${
            feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400'
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button type="button" onClick={() => setFeedback(null)} className="font-bold">
            &times;
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Hero Copy, Quotes & Announcements */}
        <div className="lg:col-span-2 space-y-6">
          {/* Top Banner Notice */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <Megaphone className="h-4 w-4 text-primary" />
                Site-Wide Announcement Banner
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Top Header Notice Bar</label>
                <input
                  type="text"
                  name="bannerNotice"
                  value={formData.bannerNotice || ''}
                  onChange={handleChange}
                  placeholder="e.g. Pre-orders for Final Year Chronicles (Hardcover & Digital) are now open."
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
                <p className="text-[10px] text-muted-foreground">
                  Displays in the golden announcement strip across top of the public website. Leave empty to hide.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Hero Section Copy */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <Home className="h-4 w-4 text-primary" />
                Hero Section Copy & Positioning
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Eyebrow Brand Tag</label>
                <input
                  type="text"
                  name="eyebrow"
                  value={formData.eyebrow}
                  onChange={handleChange}
                  placeholder="THE DIVINE HERITAGE"
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary uppercase tracking-wider text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Main Hero Heading *</label>
                <input
                  type="text"
                  name="heroHeading"
                  value={formData.heroHeading}
                  onChange={handleChange}
                  placeholder="Architecting Generational Legacy & Divine Purpose"
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-md font-serif text-sm font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Hero Subtitle Exposition *</label>
                <textarea
                  name="heroSubtitle"
                  value={formData.heroSubtitle}
                  onChange={handleChange}
                  rows={3}
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>
            </CardContent>
          </Card>

          {/* Central Featured Quote */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <Quote className="h-4 w-4 text-primary" />
                Featured Editorial Statement / Quote
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Featured Quote Statement *</label>
                <textarea
                  name="heroQuote"
                  value={formData.heroQuote}
                  onChange={handleChange}
                  rows={3}
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-md italic text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Quote Attributed Author *</label>
                <input
                  type="text"
                  name="heroQuoteAuthor"
                  value={formData.heroQuoteAuthor}
                  onChange={handleChange}
                  placeholder="Mr Emmanuel"
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right 1 Col: Featured Literary Title & Featured Projects */}
        <div className="space-y-6">
          {/* Featured Flagship Book */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                Flagship Book Spotlight
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="space-y-1.5">
                <label className="font-medium text-foreground">Select Highlighted Publication</label>
                <select
                  name="featuredBookSlug"
                  value={formData.featuredBookSlug}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                >
                  {availableBooks.map((b) => (
                    <option key={b.slug} value={b.slug}>
                      {b.title} ({b.year || '2026'})
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-muted-foreground">
                  Rendered prominently in the Hero 3D Book Presentation and direct pre-order CTA.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Featured Works Checklist */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" />
                Featured Creative Works
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <p className="text-[11px] text-muted-foreground">
                Select projects to appear in the Homepage Selected Works carousel:
              </p>
              <div className="space-y-2">
                {availableWorks.map((w) => {
                  const isChecked = (formData.featuredProjectSlugs || []).includes(w.slug);
                  return (
                    <label
                      key={w.slug}
                      className="flex items-center gap-2.5 p-2 rounded-lg border border-border/60 hover:bg-muted/30 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleProject(w.slug)}
                        className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                      />
                      <div className="space-y-0.5">
                        <span className="font-medium text-foreground block">{w.title}</span>
                        <span className="text-[10px] text-muted-foreground">{w.category}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}

