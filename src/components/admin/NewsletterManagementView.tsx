'use client';

import React, { useState, useMemo } from 'react';
import { NewsletterSubscriber } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Mail,
  Search,
  Plus,
  Download,
  Trash2,
  CheckCircle2,
  AlertCircle,
  UserCheck,
  UserX,
  Radio,
} from 'lucide-react';

interface NewsletterManagementViewProps {
  initialSubscribers: NewsletterSubscriber[];
}

export function NewsletterManagementView({
  initialSubscribers,
}: NewsletterManagementViewProps) {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>(initialSubscribers);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filteredSubscribers = useMemo(() => {
    return subscribers.filter((s) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        s.email.toLowerCase().includes(q) ||
        (s.fullName && s.fullName.toLowerCase().includes(q));

      const matchesStatus =
        statusFilter === 'all' || s.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [subscribers, searchQuery, statusFilter]);

  const handleToggleStatus = async (s: NewsletterSubscriber) => {
    const action = s.status === 'SUBSCRIBED' ? 'UNSUBSCRIBE' : 'RESUBSCRIBE';
    try {
      const res = await fetch(`/api/v1/admin/newsletter/${s.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (res.ok) {
        setSubscribers((prev) =>
          prev.map((item) => (item.id === s.id ? data.subscriber : item))
        );
        setFeedback(`Updated status for ${s.email}`);
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch {
      alert('Failed to update status');
    }
  };

  const handleDelete = async (id: string, email: string) => {
    if (!confirm(`Are you certain you wish to delete subscriber ${email}?`)) return;
    try {
      await fetch(`/api/v1/admin/newsletter/${id}`, { method: 'DELETE' });
      setSubscribers((prev) => prev.filter((s) => s.id !== id));
      setFeedback(`Subscriber ${email} deleted.`);
      setTimeout(() => setFeedback(null), 3000);
    } catch {
      setSubscribers((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const handleAddSubscriber = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail) return;
    setIsLoading(true);

    try {
      const res = await fetch('/api/v1/admin/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newEmail,
          fullName: newName || undefined,
          source: 'ADMIN_IMPORT',
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setSubscribers((prev) => {
          const exists = prev.some((s) => s.email === data.subscriber.email);
          return exists
            ? prev.map((s) => (s.email === data.subscriber.email ? data.subscriber : s))
            : [data.subscriber, ...prev];
        });
        setFeedback(`Added ${data.subscriber.email} to subscriber roster.`);
        setIsModalOpen(false);
        setNewEmail('');
        setNewName('');
        setTimeout(() => setFeedback(null), 3000);
      } else {
        alert(data.error || 'Failed to add subscriber');
      }
    } catch (err: any) {
      alert(err.message || 'Error adding subscriber');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportCSV = () => {
    const headers = ['Email,Full Name,Status,Source,Subscribed Date'];
    const rows = filteredSubscribers.map(
      (s) =>
        `"${s.email}","${s.fullName || ''}","${s.status}","${s.source}","${new Date(s.subscribedAt).toISOString()}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `newsletter_subscribers_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
                placeholder="Search subscribers by email or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by Status"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Subscription States</option>
              <option value="SUBSCRIBED">Subscribed</option>
              <option value="UNSUBSCRIBED">Unsubscribed</option>
            </select>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCSV}
              className="gap-1.5 text-xs flex-1 sm:flex-none"
            >
              <Download className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Export CSV</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="gap-1.5 text-xs flex-1 sm:flex-none"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Subscriber</span>
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
          <span>
            Active Subscribers: <strong className="text-foreground">{filteredSubscribers.length}</strong>
          </span>
          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            <Radio className="h-3 w-3 text-emerald-500 animate-pulse" />
            <span>Brevo ESP Sync Layer Active</span>
          </div>
        </div>
      </Card>

      {/* Subscribers Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Patron Email & Name</th>
                <th className="py-3 px-4">Acquisition Source</th>
                <th className="py-3 px-4">Subscribed Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredSubscribers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-muted-foreground">
                    No subscribers match the current filter.
                  </td>
                </tr>
              ) : (
                filteredSubscribers.map((s) => (
                  <tr key={s.id} className="hover:bg-muted/20 transition-colors">
                    {/* Email & Name */}
                    <td className="py-3 px-4">
                      <span className="font-semibold text-foreground text-xs block">
                        {s.email}
                      </span>
                      {s.fullName && (
                        <span className="text-[11px] text-muted-foreground">{s.fullName}</span>
                      )}
                    </td>

                    {/* Source */}
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="font-mono text-[10px]">
                        {s.source}
                      </Badge>
                    </td>

                    {/* Date */}
                    <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground">
                      {new Date(s.subscribedAt).toLocaleDateString()}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <Badge
                        variant={s.status === 'SUBSCRIBED' ? 'success' : 'outline'}
                        className="font-mono text-[10px]"
                      >
                        {s.status}
                      </Badge>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleStatus(s)}
                          className="h-7 px-2 text-xs"
                          title="Toggle Status"
                        >
                          {s.status === 'SUBSCRIBED' ? 'Unsubscribe' : 'Resubscribe'}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(s.id, s.email)}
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

      {/* Add Subscriber Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <form
            onSubmit={handleAddSubscriber}
            className="bg-card border border-border rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-serif font-bold text-base text-foreground">
                Add Newsletter Subscriber
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-muted-foreground hover:text-foreground font-bold"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-medium text-foreground">Email Address *</label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  required
                  placeholder="subscriber@example.com"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Full Name (Optional)</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Samuel Adeleke"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" disabled={isLoading}>
                {isLoading ? 'Adding...' : 'Add to List'}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

