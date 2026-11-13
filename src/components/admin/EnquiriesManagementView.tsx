'use client';

import React, { useState, useMemo } from 'react';
import { EnquiryRecord, EnquiryStatus } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Inbox,
  Search,
  Mail,
  Send,
  CheckCircle2,
  Clock,
  Archive,
  MessageSquare,
  User,
  Phone,
  FileText,
} from 'lucide-react';

interface EnquiriesManagementViewProps {
  initialEnquiries: EnquiryRecord[];
}

export function EnquiriesManagementView({
  initialEnquiries,
}: EnquiriesManagementViewProps) {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRecord | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((e) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        e.fullName.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q);

      const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
      const matchesCategory =
        categoryFilter === 'all' || e.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [enquiries, searchQuery, statusFilter, categoryFilter]);

  const handleOpenDetail = async (e: EnquiryRecord) => {
    setSelectedEnquiry(e);
    setAdminNotes(e.adminNotes || '');
    setReplyMessage('');

    if (e.status === 'NEW') {
      try {
        const res = await fetch(`/api/v1/admin/enquiries/${e.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'READ' }),
        });
        const data = await res.json();
        if (res.ok) {
          setEnquiries((prev) =>
            prev.map((item) => (item.id === e.id ? data.enquiry : item))
          );
          setSelectedEnquiry(data.enquiry);
        }
      } catch {
        // silent
      }
    }
  };

  const handleStatusChange = async (id: string, newStatus: EnquiryStatus) => {
    try {
      const res = await fetch(`/api/v1/admin/enquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? data.enquiry : item))
        );
        if (selectedEnquiry && selectedEnquiry.id === id) {
          setSelectedEnquiry(data.enquiry);
        }
        setFeedback(`Enquiry status updated to ${newStatus}.`);
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch {
      alert('Failed to update status');
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnquiry || !replyMessage.trim()) return;
    setIsSending(true);

    try {
      const res = await fetch(`/api/v1/admin/enquiries/${selectedEnquiry.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ replyMessage }),
      });
      const data = await res.json();
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((item) =>
            item.id === selectedEnquiry.id ? data.enquiry : item
          )
        );
        setSelectedEnquiry(data.enquiry);
        setReplyMessage('');
        setFeedback('Official response logged and sent to patron.');
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch {
      alert('Failed to send reply');
    } finally {
      setIsSending(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedEnquiry) return;
    try {
      const res = await fetch(`/api/v1/admin/enquiries/${selectedEnquiry.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminNotes }),
      });
      const data = await res.json();
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((item) =>
            item.id === selectedEnquiry.id ? data.enquiry : item
          )
        );
        setSelectedEnquiry(data.enquiry);
        setFeedback('Internal notes saved.');
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch {
      alert('Failed to save notes');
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
                placeholder="Search by sender, email, subject, or message..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by Status"
                className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              >
                <option value="all">All Statuses</option>
                <option value="NEW">New (Unread)</option>
                <option value="READ">Read</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="ARCHIVED">Archived</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by Category"
                className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              >
                <option value="all">All Categories</option>
                <option value="INVITATION">Speaking Invitation</option>
                <option value="STORE">Store & Book Orders</option>
                <option value="MEDIA">Press & Media</option>
                <option value="GENERAL">General Communication</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
          <span>
            Inbox Messages: <strong className="text-foreground">{filteredEnquiries.length}</strong>
          </span>
          <span className="font-mono text-[11px]">Wired to Public Contact Form (/contact)</span>
        </div>
      </Card>

      {/* Inquiries Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Sender & Date</th>
                <th className="py-3 px-4">Subject & Excerpt</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Thread Replies</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredEnquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    No enquiries match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredEnquiries.map((e) => (
                  <tr
                    key={e.id}
                    className={`hover:bg-muted/20 transition-colors ${
                      e.status === 'NEW' ? 'bg-primary/5 font-medium' : ''
                    }`}
                  >
                    {/* Sender & Date */}
                    <td className="py-3 px-4">
                      <span className="font-semibold text-foreground text-xs block">
                        {e.fullName}
                      </span>
                      <span className="text-[11px] text-muted-foreground">{e.email}</span>
                      <span className="font-mono text-[10px] text-muted-foreground block">
                        {new Date(e.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Subject & Excerpt */}
                    <td className="py-3 px-4 max-w-md">
                      <span className="font-semibold text-foreground text-xs block truncate">
                        {e.subject}
                      </span>
                      <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                        {e.message}
                      </p>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="text-[10px]">
                        {e.category}
                      </Badge>
                    </td>

                    {/* Replies */}
                    <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground">
                      {e.replies.length} {e.replies.length === 1 ? 'reply' : 'replies'}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <Badge
                        variant={
                          e.status === 'NEW'
                            ? 'warning'
                            : e.status === 'RESOLVED'
                            ? 'success'
                            : e.status === 'IN_PROGRESS'
                            ? 'secondary'
                            : 'outline'
                        }
                        className="font-mono text-[10px]"
                      >
                        {e.status}
                      </Badge>
                    </td>

                    {/* Action */}
                    <td className="py-3 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenDetail(e)}
                        className="h-7 px-2.5 text-xs text-primary"
                      >
                        Open Desk
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Inquiry Detail Drawer / Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-card border border-border rounded-xl max-w-2xl w-full p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-mono text-muted-foreground">
                  Enquiry ID: {selectedEnquiry.id}
                </span>
                <h3 className="font-serif font-bold text-lg text-foreground">
                  {selectedEnquiry.subject}
                </h3>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="text-muted-foreground hover:text-foreground font-bold"
              >
                &times;
              </button>
            </div>

            {/* Sender Metadata Bar */}
            <div className="p-3 bg-muted/30 rounded-lg flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="space-y-0.5">
                <span className="font-semibold text-foreground">{selectedEnquiry.fullName}</span>
                <div className="text-[11px] text-muted-foreground">
                  <a href={`mailto:${selectedEnquiry.email}`} className="text-primary hover:underline">
                    {selectedEnquiry.email}
                  </a>
                  {selectedEnquiry.phone && <span> &bull; {selectedEnquiry.phone}</span>}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Badge variant="outline" className="text-[10px]">
                  {selectedEnquiry.category}
                </Badge>
                <select
                  value={selectedEnquiry.status}
                  onChange={(e) =>
                    handleStatusChange(selectedEnquiry.id, e.target.value as EnquiryStatus)
                  }
                  aria-label="Enquiry Status"
                  className="text-[11px] bg-background border border-border rounded px-2 py-1 text-foreground"
                >
                  <option value="NEW">NEW</option>
                  <option value="READ">READ</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="RESOLVED">RESOLVED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </div>
            </div>

            {/* Initial Message */}
            <div className="space-y-1 text-xs">
              <span className="font-semibold text-foreground text-[11px]">Original Message:</span>
              <div className="p-3.5 rounded-lg bg-muted/20 border border-border/60 text-foreground whitespace-pre-wrap leading-relaxed">
                {selectedEnquiry.message}
              </div>
            </div>

            {/* Thread Replies */}
            {selectedEnquiry.replies.length > 0 && (
              <div className="space-y-3 pt-2">
                <span className="font-semibold text-foreground text-xs">
                  Official Communication Thread ({selectedEnquiry.replies.length})
                </span>
                {selectedEnquiry.replies.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-3 rounded-lg border border-primary/20 bg-primary/5 space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-primary">{rep.senderName}</span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {new Date(rep.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-foreground whitespace-pre-wrap">{rep.message}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Send Reply Form */}
            <form onSubmit={handleSendReply} className="space-y-2 pt-2 border-t border-border">
              <label className="font-semibold text-foreground text-xs block">
                Draft Official Email Reply
              </label>
              <textarea
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                rows={3}
                placeholder="Compose reply to patron (sent from office@thedivineheritage.com)..."
                className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
              />
              <div className="flex justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  disabled={isSending || !replyMessage.trim()}
                  className="gap-1.5 text-xs"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{isSending ? 'Sending...' : 'Log & Send Reply'}</span>
                </Button>
              </div>
            </form>

            {/* Internal Notes */}
            <div className="space-y-2 pt-2 border-t border-border">
              <label className="font-semibold text-foreground text-xs block">
                Internal Administrative Notes (Private)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Record internal routing or followup reminder..."
                  className="flex-1 px-3 py-1.5 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
                <Button variant="outline" size="sm" onClick={handleSaveNotes} className="text-xs">
                  Save Notes
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

