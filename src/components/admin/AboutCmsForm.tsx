'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AboutContent } from '@/lib/database/repositories';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import {
  Save,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  BookOpen,
  Sparkles,
  Layers,
  Plus,
  Trash2,
} from 'lucide-react';

interface AboutCmsFormProps {
  initialContent: AboutContent;
}

export function AboutCmsForm({ initialContent }: AboutCmsFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState(initialContent);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleMandateChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, mandateStatement: e.target.value }));
  };

  const handleParagraphChange = (index: number, value: string) => {
    setFormData((prev) => {
      const nextNarrative = [...prev.biographyNarrative];
      nextNarrative[index] = value;
      return { ...prev, biographyNarrative: nextNarrative };
    });
  };

  const handleAddParagraph = () => {
    setFormData((prev) => ({
      ...prev,
      biographyNarrative: [...prev.biographyNarrative, ''],
    }));
  };

  const handleRemoveParagraph = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      biographyNarrative: prev.biographyNarrative.filter((_, i) => i !== index),
    }));
  };

  const handlePillarChange = (index: number, field: 'title' | 'summary', value: string) => {
    setFormData((prev) => {
      const nextPillars = [...prev.pillars];
      nextPillars[index] = { ...nextPillars[index], [field]: value };
      return { ...prev, pillars: nextPillars };
    });
  };

  const handleValueChange = (index: number, field: 'title' | 'description', value: string) => {
    setFormData((prev) => {
      const nextValues = [...prev.values];
      nextValues[index] = { ...nextValues[index], [field]: value };
      return { ...prev, values: nextValues };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/v1/admin/content/about', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', message: data.error || 'Failed to update About content.' });
      } else {
        setFormData(data.about);
        setFeedback({ type: 'success', message: 'Biographical narrative and Core Values successfully updated.' });
        router.refresh();
      }
    } catch (err: any) {
      setFeedback({ type: 'error', message: err.message || 'Error updating About content.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
              CMS Editor
            </span>
            <span className="text-border">|</span>
            <span className="text-xs text-muted-foreground font-mono">
              Last saved: {new Date(formData.updatedAt).toLocaleTimeString()}
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            About Mr Emmanuel & Leadership Pillars
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/about" target="_blank">
            <Button variant="outline" size="sm" type="button" className="gap-1.5 text-xs">
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Preview About</span>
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

      {/* Mandate Statement */}
      <Card className="border border-border/80">
        <CardHeader>
          <CardTitle className="text-base font-serif flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Core Mandate Statement
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs">
          <textarea
            value={formData.mandateStatement}
            onChange={handleMandateChange}
            rows={3}
            required
            placeholder="To inspire, equip, and anchor leaders in eternal truth..."
            className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs italic font-serif text-sm"
          />
          <p className="text-[10px] text-muted-foreground">
            Featured at the top of the About page under the editorial portrait.
          </p>
        </CardContent>
      </Card>

      {/* Biography Paragraphs */}
      <Card className="border border-border/80">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-base font-serif flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-primary" />
            Biographical Exposition
          </CardTitle>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleAddParagraph}
            className="text-xs text-primary gap-1"
          >
            <Plus className="h-3 w-3" />
            <span>Add Paragraph</span>
          </Button>
        </CardHeader>
        <CardContent className="space-y-4 text-xs">
          {formData.biographyNarrative.map((para, idx) => (
            <div key={idx} className="space-y-1.5 p-3 rounded-lg border border-border/60 bg-muted/10">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">Paragraph {idx + 1}</span>
                {formData.biographyNarrative.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveParagraph(idx)}
                    className="text-muted-foreground hover:text-rose-500"
                    title="Remove Paragraph"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <textarea
                value={para}
                onChange={(e) => handleParagraphChange(idx, e.target.value)}
                rows={3}
                required
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* The 3 Ministerial Pillars */}
      <Card className="border border-border/80">
        <CardHeader>
          <CardTitle className="text-base font-serif flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary" />
            The 3 Pillars of Stewardship
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {formData.pillars.map((pillar, idx) => (
            <div key={pillar.number} className="p-4 rounded-lg border border-border/60 bg-muted/20 space-y-3">
              <span className="font-serif text-lg font-bold text-primary block">
                {pillar.number}
              </span>
              <div className="space-y-1">
                <label className="font-medium text-foreground block text-[11px]">Title</label>
                <input
                  type="text"
                  value={pillar.title}
                  onChange={(e) => handlePillarChange(idx, 'title', e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="font-medium text-foreground block text-[11px]">Summary</label>
                <textarea
                  value={pillar.summary}
                  onChange={(e) => handlePillarChange(idx, 'summary', e.target.value)}
                  rows={3}
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* The 4 Core Values */}
      <Card className="border border-border/80">
        <CardHeader>
          <CardTitle className="text-base font-serif flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary" />
            The 4 Core Values
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {formData.values.map((val, idx) => (
            <div key={idx} className="p-3.5 rounded-lg border border-border/60 bg-muted/20 space-y-2.5">
              <div className="space-y-1">
                <label className="font-medium text-foreground block text-[11px]">Value {idx + 1} Name</label>
                <input
                  type="text"
                  value={val.title}
                  onChange={(e) => handleValueChange(idx, 'title', e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded-md font-serif font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="font-medium text-foreground block text-[11px]">Description & Philosophy</label>
                <textarea
                  value={val.description}
                  onChange={(e) => handleValueChange(idx, 'description', e.target.value)}
                  rows={2}
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded-md text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </form>
  );
}

