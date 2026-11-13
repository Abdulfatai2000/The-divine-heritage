'use client';

import React, { useState } from 'react';
import { ProgrammeStagingRecord } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import {
  Calendar,
  Plus,
  ShieldAlert,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Lock,
} from 'lucide-react';

interface ProgrammesStagingViewProps {
  initialProgrammes: ProgrammeStagingRecord[];
}

export function ProgrammesStagingView({ initialProgrammes }: ProgrammesStagingViewProps) {
  const [programmes, setProgrammes] = useState<ProgrammeStagingRecord[]>(initialProgrammes);
  const [editingItem, setEditingItem] = useState<{
    id?: string;
    title: string;
    cohort: string;
    targetAudience: string;
    duration: string;
    status: 'INTERNAL_STAGING' | 'CURRICULUM_DRAFT' | 'ON_HOLD';
    summary: string;
    curriculumModules: string; // newline separated
    internalNotes: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you certain you wish to delete staged programme "${title}"?`)) return;
    try {
      await fetch(`/api/v1/admin/content/programmes/${id}`, { method: 'DELETE' });
      setProgrammes((prev) => prev.filter((p) => p.id !== id));
      setFeedback(`Staged programme "${title}" deleted.`);
      setTimeout(() => setFeedback(null), 3000);
    } catch {
      setProgrammes((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.title) return;
    setIsLoading(true);

    try {
      const isNew = !editingItem.id;
      const url = isNew
        ? '/api/v1/admin/content/programmes'
        : `/api/v1/admin/content/programmes/${editingItem.id}`;
      const method = isNew ? 'POST' : 'PUT';

      const modules = editingItem.curriculumModules
        .split('\n')
        .map((m) => m.trim())
        .filter(Boolean);

      const payload = {
        id: editingItem.id,
        title: editingItem.title,
        cohort: editingItem.cohort,
        targetAudience: editingItem.targetAudience,
        duration: editingItem.duration,
        status: editingItem.status,
        summary: editingItem.summary,
        curriculumModules: modules,
        internalNotes: editingItem.internalNotes,
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        if (isNew) {
          setProgrammes((prev) => [data.programme, ...prev]);
        } else {
          setProgrammes((prev) =>
            prev.map((p) => (p.id === data.programme.id ? data.programme : p))
          );
        }
        setFeedback(`Staged curriculum "${editingItem.title}" saved.`);
        setEditingItem(null);
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to save programme');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Strict Internal Warning Banner */}
      <div className="p-4 rounded-xl border border-amber-500/40 bg-amber-500/10 flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500">
            Internal Staging Environment Only
          </h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Per PRD and Core Directives, mentorship programmes and fellowships are strictly
            internal preparation. This module is <strong>never displayed on the public website</strong>.
            Curricula and cohorts prepared here remain confidential until authorized by Mr Emmanuel.
          </p>
        </div>
      </div>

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
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs text-muted-foreground font-mono">
            Staged Cohorts: <strong className="text-foreground">{programmes.length}</strong>
          </span>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() =>
            setEditingItem({
              title: '',
              cohort: 'Fall 2026 (Staging)',
              targetAudience: 'Emerging Leaders & Scholars',
              duration: '8 Weeks',
              status: 'INTERNAL_STAGING',
              summary: '',
              curriculumModules: '',
              internalNotes: 'Internal preparation notes...',
            })
          }
          className="gap-1.5 text-xs"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Stage New Cohort</span>
        </Button>
      </div>

      {/* Cohorts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {programmes.map((p) => (
          <Card key={p.id} className="border border-border/80 flex flex-col justify-between p-5 space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="font-mono text-[10px] text-amber-500 border-amber-500/40">
                  <Lock className="h-2.5 w-2.5 mr-1" />
                  {p.status}
                </Badge>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {p.duration}
                </span>
              </div>

              <div>
                <h3 className="font-serif font-bold text-lg text-foreground">{p.title}</h3>
                <p className="text-xs text-primary font-medium mt-0.5">{p.cohort}</p>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{p.summary}</p>
              </div>

              {p.curriculumModules.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-border/60">
                  <span className="text-[11px] font-semibold text-foreground block">
                    Curriculum Modules:
                  </span>
                  <ul className="space-y-1">
                    {p.curriculumModules.map((mod, idx) => (
                      <li key={idx} className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {p.internalNotes && (
                <div className="p-2.5 bg-muted/20 rounded-md border border-border/40 text-[11px] text-muted-foreground italic">
                  <strong>Notes:</strong> {p.internalNotes}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-border/60 flex items-center justify-end gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  setEditingItem({
                    id: p.id,
                    title: p.title,
                    cohort: p.cohort,
                    targetAudience: p.targetAudience,
                    duration: p.duration,
                    status: p.status,
                    summary: p.summary,
                    curriculumModules: p.curriculumModules.join('\n'),
                    internalNotes: p.internalNotes,
                  })
                }
                className="h-7 px-2.5 text-xs gap-1"
              >
                <Edit2 className="h-3 w-3" />
                <span>Edit</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(p.id, p.title)}
                className="h-7 px-2 text-xs text-muted-foreground hover:text-rose-500"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Edit / Create Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSaveModal}
            className="bg-card border border-border rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-serif font-bold text-base text-foreground">
                {editingItem.id ? `Edit: ${editingItem.title}` : 'Stage New Cohort / Masterclass'}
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
                <label className="font-medium text-foreground">Programme Title *</label>
                <input
                  type="text"
                  value={editingItem.title}
                  onChange={(e) =>
                    setEditingItem((prev) => (prev ? { ...prev, title: e.target.value } : null))
                  }
                  required
                  placeholder="e.g. Generational Leaders Fellowship"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md font-serif text-sm font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-medium text-foreground">Cohort Label *</label>
                  <input
                    type="text"
                    value={editingItem.cohort}
                    onChange={(e) =>
                      setEditingItem((prev) => (prev ? { ...prev, cohort: e.target.value } : null))
                    }
                    required
                    placeholder="e.g. Cohort IV (Staging)"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-medium text-foreground">Duration *</label>
                  <input
                    type="text"
                    value={editingItem.duration}
                    onChange={(e) =>
                      setEditingItem((prev) => (prev ? { ...prev, duration: e.target.value } : null))
                    }
                    required
                    placeholder="e.g. 12 Weeks"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Target Audience</label>
                <input
                  type="text"
                  value={editingItem.targetAudience}
                  onChange={(e) =>
                    setEditingItem((prev) => (prev ? { ...prev, targetAudience: e.target.value } : null))
                  }
                  placeholder="e.g. Graduating Scholars & Emerging Executives"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Curriculum Summary *</label>
                <textarea
                  value={editingItem.summary}
                  onChange={(e) =>
                    setEditingItem((prev) => (prev ? { ...prev, summary: e.target.value } : null))
                  }
                  rows={2}
                  required
                  placeholder="Scope, objectives, and theological emphasis..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">
                  Curriculum Modules (One module per line)
                </label>
                <textarea
                  value={editingItem.curriculumModules}
                  onChange={(e) =>
                    setEditingItem((prev) => (prev ? { ...prev, curriculumModules: e.target.value } : null))
                  }
                  rows={3}
                  placeholder="Module 1: The Architecture of Moral Authority&#10;Module 2: Generational Wealth vs Consumer Mindset"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Internal Administrative Notes</label>
                <textarea
                  value={editingItem.internalNotes}
                  onChange={(e) =>
                    setEditingItem((prev) => (prev ? { ...prev, internalNotes: e.target.value } : null))
                  }
                  rows={2}
                  placeholder="Internal review status, faculty assignments..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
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
                {isLoading ? 'Saving...' : 'Save Staged Cohort'}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

