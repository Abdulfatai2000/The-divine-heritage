'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LegalPolicyRecord } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import {
  ShieldAlert,
  Edit2,
  Save,
  CheckCircle2,
  ExternalLink,
  Plus,
  Trash2,
  FileText,
} from 'lucide-react';

interface PoliciesManagementViewProps {
  initialPolicies: LegalPolicyRecord[];
}

export function PoliciesManagementView({ initialPolicies }: PoliciesManagementViewProps) {
  const [policies, setPolicies] = useState<LegalPolicyRecord[]>(initialPolicies);
  const [activePolicyId, setActivePolicyId] = useState<string>(initialPolicies[0]?.id || '');
  const [editingPolicy, setEditingPolicy] = useState<LegalPolicyRecord | null>(
    initialPolicies[0] ? { ...initialPolicies[0] } : null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSelectPolicy = (p: LegalPolicyRecord) => {
    setActivePolicyId(p.id);
    setEditingPolicy({ ...p });
    setFeedback(null);
  };

  const handleSectionChange = (
    index: number,
    field: 'heading' | 'body',
    value: string
  ) => {
    if (!editingPolicy) return;
    const nextSections = [...editingPolicy.sections];
    nextSections[index] = { ...nextSections[index], [field]: value };
    setEditingPolicy({ ...editingPolicy, sections: nextSections });
  };

  const handleAddSection = () => {
    if (!editingPolicy) return;
    setEditingPolicy({
      ...editingPolicy,
      sections: [
        ...editingPolicy.sections,
        { heading: `${editingPolicy.sections.length + 1}. New Clause`, body: 'Clause body statement.' },
      ],
    });
  };

  const handleRemoveSection = (index: number) => {
    if (!editingPolicy) return;
    setEditingPolicy({
      ...editingPolicy,
      sections: editingPolicy.sections.filter((_, i) => i !== index),
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPolicy) return;
    setIsLoading(true);

    try {
      const res = await fetch(`/api/v1/admin/content/policies/${editingPolicy.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingPolicy),
      });

      const data = await res.json();
      if (res.ok) {
        setPolicies((prev) =>
          prev.map((p) => (p.id === data.policy.id ? data.policy : p))
        );
        setFeedback(`Policy "${editingPolicy.title}" successfully updated and published.`);
        setTimeout(() => setFeedback(null), 4000);
      }
    } catch {
      alert('Failed to save policy');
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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left 1 Col: Policy Selection Tabs */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-2">
            Institutional Policies
          </span>
          {policies.map((p) => {
            const isActive = p.id === activePolicyId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPolicy(p)}
                className={`w-full text-left p-3.5 rounded-lg border transition-all ${
                  isActive
                    ? 'bg-card border-primary/60 shadow-xs'
                    : 'bg-muted/20 border-border/60 hover:bg-muted/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-serif font-bold text-sm block ${
                      isActive ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {p.title}
                  </span>
                  <Badge variant={isActive ? 'secondary' : 'outline'} className="text-[9px]">
                    /{p.slug}
                  </Badge>
                </div>
                <p className="text-[11px] text-muted-foreground line-clamp-1 mt-1">
                  {p.summary}
                </p>
                <span className="font-mono text-[10px] text-muted-foreground/80 block mt-2">
                  Updated: {p.lastUpdated}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right 3 Cols: Active Policy Editor */}
        <div className="lg:col-span-3">
          {editingPolicy ? (
            <form onSubmit={handleSave} className="space-y-6">
              <Card className="border border-border/80">
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <CardTitle className="text-lg font-serif">{editingPolicy.title}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      Public path: <strong className="font-mono text-foreground">/{editingPolicy.slug}</strong>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={`/${editingPolicy.slug}`} target="_blank">
                      <Button variant="outline" size="sm" type="button" className="h-8 gap-1.5 text-xs">
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>View Live</span>
                      </Button>
                    </Link>
                    <Button
                      type="submit"
                      variant="primary"
                      size="sm"
                      disabled={isLoading}
                      className="h-8 gap-1.5 text-xs"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{isLoading ? 'Saving...' : 'Save Policy'}</span>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5 pt-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-medium text-foreground">Policy Display Title</label>
                      <input
                        type="text"
                        value={editingPolicy.title}
                        onChange={(e) =>
                          setEditingPolicy({ ...editingPolicy, title: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-medium text-foreground">Last Revised Date</label>
                      <input
                        type="text"
                        value={editingPolicy.lastUpdated}
                        onChange={(e) =>
                          setEditingPolicy({ ...editingPolicy, lastUpdated: e.target.value })
                        }
                        placeholder="March 2026"
                        className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-medium text-foreground">Policy Scope Summary</label>
                    <textarea
                      value={editingPolicy.summary}
                      onChange={(e) =>
                        setEditingPolicy({ ...editingPolicy, summary: e.target.value })
                      }
                      rows={2}
                      className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                    />
                  </div>

                  {/* Sections List */}
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between border-b border-border/60 pb-2">
                      <span className="font-semibold text-foreground text-xs">
                        Legal Clauses & Provisions ({editingPolicy.sections.length})
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleAddSection}
                        className="h-7 text-xs text-primary gap-1"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Add Clause</span>
                      </Button>
                    </div>

                    {editingPolicy.sections.map((sec, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-lg border border-border/60 bg-muted/20 space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <input
                            type="text"
                            value={sec.heading}
                            onChange={(e) => handleSectionChange(idx, 'heading', e.target.value)}
                            className="font-serif font-bold text-xs bg-background border border-border px-2.5 py-1.5 rounded-md text-foreground w-3/4 focus:outline-none focus:ring-1 focus:ring-primary"
                          />
                          {editingPolicy.sections.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveSection(idx)}
                              className="text-muted-foreground hover:text-rose-500"
                              title="Delete Clause"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                        <textarea
                          value={sec.body}
                          onChange={(e) => handleSectionChange(idx, 'body', e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 bg-background border border-border rounded-md text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs leading-relaxed"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </form>
          ) : (
            <Card className="p-8 text-center text-muted-foreground text-xs">
              Select a policy on the left to edit its provisions.
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

