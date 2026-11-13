'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Search,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { naira } from '@/data/catalog';

export type RefundStatus = 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED' | 'PROCESSED';

export interface RefundItem {
  id: string;
  orderReference: string;
  customerName: string;
  customerEmail: string;
  reason: string;
  amount: number;
  status: RefundStatus;
  requestedAt: Date;
  reviewedAt?: Date;
  reviewerNotes?: string;
}

const INITIAL_REFUNDS: RefundItem[] = [
  {
    id: 'ref-001',
    orderReference: 'TDH-ORD-2026-1002',
    customerName: 'Chiamaka Nnamdi',
    customerEmail: 'c.nnamdi@example.com',
    reason: 'Duplicate payment initiated during gateway network timeout.',
    amount: 13000,
    status: 'PENDING_REVIEW',
    requestedAt: new Date('2026-03-05T12:00:00Z'),
  },
  {
    id: 'ref-002',
    orderReference: 'TDH-ORD-2026-1001',
    customerName: 'Adebayo Adeleke',
    customerEmail: 'adebayo.adeleke@example.com',
    reason: 'Customer ordered an additional copy by mistake.',
    amount: 8500,
    status: 'REJECTED',
    requestedAt: new Date('2026-03-02T10:00:00Z'),
    reviewedAt: new Date('2026-03-02T14:00:00Z'),
    reviewerNotes: 'Book was already dispatched and signed for in pristine condition. Offered store credit exchange instead.',
  },
];

export function RefundsManagementView() {
  const [refunds, setRefunds] = useState<RefundItem[]>(INITIAL_REFUNDS);
  const [selectedRefund, setSelectedRefund] = useState<RefundItem | null>(null);
  const [reviewNote, setReviewNote] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleDecision = (status: 'APPROVED' | 'REJECTED') => {
    if (!selectedRefund) return;
    if (!reviewNote.trim()) {
      alert('Please enter an administrative rationale before recording the decision.');
      return;
    }

    setRefunds((prev) =>
      prev.map((r) =>
        r.id === selectedRefund.id
          ? {
              ...r,
              status,
              reviewedAt: new Date(),
              reviewerNotes: reviewNote,
            }
          : r
      )
    );

    setFeedback(`Refund request ${selectedRefund.id} has been marked as ${status}.`);
    setSelectedRefund(null);
    setReviewNote('');
    setTimeout(() => setFeedback(null), 4000);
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

      {/* Refunds Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Claim ID & Date</th>
                <th className="py-3 px-4">Order Reference</th>
                <th className="py-3 px-4">Patron Details</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Reason Statement</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {refunds.map((r) => (
                <tr key={r.id} className="hover:bg-muted/20 transition-colors">
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-foreground text-xs block">
                      {r.id}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {new Date(r.requestedAt).toLocaleDateString()}
                    </span>
                  </td>

                  <td className="py-3 px-4 font-mono text-primary font-medium">
                    {r.orderReference}
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-medium text-foreground">{r.customerName}</div>
                    <div className="text-[11px] text-muted-foreground">{r.customerEmail}</div>
                  </td>

                  <td className="py-3 px-4 font-serif font-bold text-foreground text-sm">
                    {naira(r.amount)}
                  </td>

                  <td className="py-3 px-4 max-w-xs text-muted-foreground truncate">
                    {r.reason}
                  </td>

                  <td className="py-3 px-4">
                    <Badge
                      variant={
                        r.status === 'APPROVED' || r.status === 'PROCESSED'
                          ? 'success'
                          : r.status === 'REJECTED'
                          ? 'destructive'
                          : 'warning'
                      }
                      className="font-mono text-[10px]"
                    >
                      {r.status}
                    </Badge>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedRefund(r);
                        setReviewNote(r.reviewerNotes || '');
                      }}
                      className="h-7 px-2.5 text-xs text-primary"
                    >
                      {r.status === 'PENDING_REVIEW' ? 'Review Claim' : 'View Audit'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Review Modal Dialog */}
      {selectedRefund && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-card border border-border rounded-xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4 text-primary" />
                <h3 className="font-serif font-bold text-base text-foreground">
                  Review Refund Claim ({selectedRefund.id})
                </h3>
              </div>
              <button
                onClick={() => setSelectedRefund(null)}
                className="text-muted-foreground hover:text-foreground font-bold"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-muted/30 rounded-lg space-y-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Order Reference:</span>
                  <span className="font-mono font-bold text-foreground">
                    {selectedRefund.orderReference}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer:</span>
                  <span className="text-foreground">{selectedRefund.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Refund Claim Amount:</span>
                  <span className="font-serif font-bold text-primary">
                    {naira(selectedRefund.amount)}
                  </span>
                </div>
              </div>

              <div>
                <span className="font-semibold text-foreground block mb-1">
                  Customer Reason Statement:
                </span>
                <p className="p-3 rounded-md bg-muted/20 border border-border/60 text-muted-foreground">
                  {selectedRefund.reason}
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="font-medium text-foreground">
                  Administrative Review Rationale *
                </label>
                <textarea
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder="State the justification, return policy compliance check, and gateway action..."
                  rows={3}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedRefund(null)}
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDecision('REJECTED')}
                className="text-rose-500 hover:text-rose-600 border-rose-500/30"
              >
                Reject Request
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleDecision('APPROVED')}
              >
                Approve & Settle
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

