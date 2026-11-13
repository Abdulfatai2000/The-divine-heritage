'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Download,
  Search,
  RefreshCw,
  Ban,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  ShieldCheck,
  Send,
  ExternalLink,
} from 'lucide-react';

export interface DigitalGrant {
  id: string;
  orderReference: string;
  customerName: string;
  customerEmail: string;
  assetTitle: string;
  tokenHashPreview: string;
  downloadsUsed: number;
  maxDownloads: number;
  status: 'ACTIVE' | 'DOWNLOADED' | 'EXPIRED' | 'REVOKED';
  expiresAt: Date;
  issuedAt: Date;
  lastDownloadedAt?: Date;
}

const INITIAL_GRANTS: DigitalGrant[] = [
  {
    id: 'grant-001',
    orderReference: 'TDH-ORD-2026-1001',
    customerName: 'Adebayo Adeleke',
    customerEmail: 'adebayo.adeleke@example.com',
    assetTitle: 'Final Year Chronicles (ePub & PDF Edition)',
    tokenHashPreview: 'tok_sec_99a812b...',
    downloadsUsed: 1,
    maxDownloads: 3,
    status: 'ACTIVE',
    issuedAt: new Date('2026-03-01T09:14:00Z'),
    expiresAt: new Date('2026-03-08T09:14:00Z'),
    lastDownloadedAt: new Date('2026-03-01T10:05:00Z'),
  },
  {
    id: 'grant-002',
    orderReference: 'TDH-ORD-2026-1002',
    customerName: 'Chiamaka Nnamdi',
    customerEmail: 'c.nnamdi@example.com',
    assetTitle: 'Final Year Chronicles (ePub & PDF Edition)',
    tokenHashPreview: 'tok_sec_44c129f...',
    downloadsUsed: 0,
    maxDownloads: 3,
    status: 'ACTIVE',
    issuedAt: new Date('2026-03-04T14:22:00Z'),
    expiresAt: new Date('2026-03-11T14:22:00Z'),
  },
  {
    id: 'grant-003',
    orderReference: 'TDH-ORD-2026-0988',
    customerName: 'Kelechi Amadi',
    customerEmail: 'k.amadi@example.org',
    assetTitle: 'Principles of Generational Stewardship (Monograph)',
    tokenHashPreview: 'tok_sec_11029ab...',
    downloadsUsed: 3,
    maxDownloads: 3,
    status: 'DOWNLOADED',
    issuedAt: new Date('2026-02-15T11:00:00Z'),
    expiresAt: new Date('2026-02-22T11:00:00Z'),
    lastDownloadedAt: new Date('2026-02-17T16:30:00Z'),
  },
  {
    id: 'grant-004',
    orderReference: 'TDH-ORD-2026-0950',
    customerName: 'Obinna Okeke',
    customerEmail: 'obinna@okeke.ng',
    assetTitle: 'The Rich Beggar (Digital Audio Edition)',
    tokenHashPreview: 'tok_sec_77810aa...',
    downloadsUsed: 0,
    maxDownloads: 3,
    status: 'EXPIRED',
    issuedAt: new Date('2026-02-01T08:00:00Z'),
    expiresAt: new Date('2026-02-08T08:00:00Z'),
  },
];

export function DigitalDeliveryManagementView() {
  const [grants, setGrants] = useState<DigitalGrant[]>(INITIAL_GRANTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [feedback, setFeedback] = useState<string | null>(null);

  const filteredGrants = grants.filter((g) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      g.orderReference.toLowerCase().includes(q) ||
      g.customerName.toLowerCase().includes(q) ||
      g.customerEmail.toLowerCase().includes(q) ||
      g.assetTitle.toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'all' || g.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleRegenerate = (id: string, email: string) => {
    setGrants((prev) =>
      prev.map((g) =>
        g.id === id
          ? {
              ...g,
              tokenHashPreview: `tok_sec_${Math.random().toString(36).substring(2, 9)}...`,
              downloadsUsed: 0,
              status: 'ACTIVE',
              expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            }
          : g
      )
    );
    setFeedback(`New signed download token dispatched to ${email}. Valid for 7 days.`);
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleRevoke = (id: string) => {
    setGrants((prev) =>
      prev.map((g) => (g.id === id ? { ...g, status: 'REVOKED' } : g))
    );
    setFeedback('Digital grant entitlement has been revoked.');
    setTimeout(() => setFeedback(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Zero Trust Notice */}
      <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary">
            Protected Digital Asset Architecture
          </h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Raw file assets (.epub, .pdf, audio) are never exposed via public URLs. Digital delivery
            is secured through single-use, time-limited cryptographic tokens with attempt tracking and IP logging.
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
      <Card className="p-4 border border-border/80 bg-card space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by order ref, patron, or asset..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by Token Status"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Token States</option>
              <option value="ACTIVE">Active & Valid</option>
              <option value="DOWNLOADED">Fully Downloaded</option>
              <option value="EXPIRED">Expired</option>
              <option value="REVOKED">Revoked</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
          <span>
            Active Grants: <strong className="text-foreground">{filteredGrants.length}</strong>
          </span>
          <span className="font-mono text-[11px]">Endpoint: /api/v1/downloads/[token]</span>
        </div>
      </Card>

      {/* Grants Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Order Ref & Token</th>
                <th className="py-3 px-4">Patron Recipient</th>
                <th className="py-3 px-4">Digital Resource</th>
                <th className="py-3 px-4">Download Quota</th>
                <th className="py-3 px-4">Token Expiration</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredGrants.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground">
                    No digital delivery grants matched your criteria.
                  </td>
                </tr>
              ) : (
                filteredGrants.map((g) => (
                  <tr key={g.id} className="hover:bg-muted/20 transition-colors">
                    {/* Order & Token */}
                    <td className="py-3 px-4">
                      <span className="font-mono font-bold text-foreground text-xs block">
                        {g.orderReference}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {g.tokenHashPreview}
                      </span>
                    </td>

                    {/* Patron */}
                    <td className="py-3 px-4">
                      <div className="font-medium text-foreground">{g.customerName}</div>
                      <div className="text-[11px] text-muted-foreground">{g.customerEmail}</div>
                    </td>

                    {/* Asset */}
                    <td className="py-3 px-4 max-w-xs">
                      <span className="font-medium text-foreground block truncate">
                        {g.assetTitle}
                      </span>
                      {g.lastDownloadedAt && (
                        <span className="text-[10px] text-muted-foreground">
                          Last claimed: {new Date(g.lastDownloadedAt).toLocaleDateString()}
                        </span>
                      )}
                    </td>

                    {/* Quota */}
                    <td className="py-3 px-4 font-mono">
                      <span className="font-semibold text-foreground">{g.downloadsUsed}</span>
                      <span className="text-muted-foreground"> / {g.maxDownloads} attempts</span>
                    </td>

                    {/* Expiration */}
                    <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground">
                      {new Date(g.expiresAt).toLocaleDateString()}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <Badge
                        variant={
                          g.status === 'ACTIVE'
                            ? 'success'
                            : g.status === 'DOWNLOADED'
                            ? 'secondary'
                            : g.status === 'REVOKED'
                            ? 'destructive'
                            : 'warning'
                        }
                        className="text-[10px] font-mono"
                      >
                        {g.status}
                      </Badge>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRegenerate(g.id, g.customerEmail)}
                          className="h-7 px-2 text-xs gap-1"
                          title="Generate fresh link and resend email"
                        >
                          <RefreshCw className="h-3 w-3" />
                          <span>Resend</span>
                        </Button>
                        {g.status !== 'REVOKED' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRevoke(g.id)}
                            className="h-7 w-7 p-0 hover:bg-rose-500/10 text-muted-foreground hover:text-rose-500"
                            title="Revoke Token Access"
                          >
                            <Ban className="h-3.5 w-3.5" />
                          </Button>
                        )}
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
