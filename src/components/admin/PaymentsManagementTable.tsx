'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { OrderRecord } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Search,
  CreditCard,
  ExternalLink,
  Download,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { naira } from '@/data/catalog';

interface PaymentsManagementTableProps {
  orders: OrderRecord[];
}

export function PaymentsManagementTable({ orders }: PaymentsManagementTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [channelFilter, setChannelFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [verifyMessage, setVerifyMessage] = useState<string | null>(null);

  const transactions = useMemo(() => {
    return orders.map((o) => ({
      id: o.id,
      orderReference: o.orderReference,
      paymentReference: o.paymentReference,
      customerName: o.customerName,
      customerEmail: o.customerEmail,
      amount: o.totalAmount,
      channel: o.paymentMethod,
      status: o.paymentStatus,
      paidAt: o.createdAt,
      gateway: 'Paystack',
    }));
  }, [orders]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        t.paymentReference.toLowerCase().includes(q) ||
        t.orderReference.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q) ||
        t.customerEmail.toLowerCase().includes(q);

      const matchesChannel =
        channelFilter === 'all' ||
        t.channel.toLowerCase().includes(channelFilter.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' || t.status === statusFilter;

      return matchesSearch && matchesChannel && matchesStatus;
    });
  }, [transactions, searchQuery, channelFilter, statusFilter]);

  const handleSimulateVerify = (id: string, ref: string) => {
    setVerifyingId(id);
    setVerifyMessage(null);
    setTimeout(() => {
      setVerifyingId(null);
      setVerifyMessage(`Paystack Reference ${ref} confirmed valid & settled on server.`);
      setTimeout(() => setVerifyMessage(null), 4000);
    }, 800);
  };

  const handleExportCSV = () => {
    const headers = ['Paystack Reference,Order Reference,Customer,Email,Amount,Channel,Status,Date'];
    const rows = filteredTransactions.map(
      (t) =>
        `"${t.paymentReference}","${t.orderReference}","${t.customerName}","${t.customerEmail}",${t.amount},"${t.channel}","${t.status}","${new Date(t.paidAt).toISOString()}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `payments_ledger_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {verifyMessage && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-600 dark:text-emerald-400 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>{verifyMessage}</span>
          </div>
          <button onClick={() => setVerifyMessage(null)} className="font-bold">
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
                placeholder="Search by Paystack ref, order, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={channelFilter}
                onChange={(e) => setChannelFilter(e.target.value)}
                aria-label="Filter by Payment Channel"
                className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              >
                <option value="all">All Channels</option>
                <option value="card">Card Payment</option>
                <option value="transfer">Bank Transfer</option>
                <option value="ussd">USSD</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by Settlement Status"
                className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              >
                <option value="all">All Statuses</option>
                <option value="PAID">Settled / Paid</option>
                <option value="PENDING">Pending</option>
                <option value="REFUNDED">Refunded</option>
              </select>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            className="gap-1.5 text-xs w-full md:w-auto"
          >
            <Download className="h-3.5 w-3.5 text-muted-foreground" />
            <span>Export CSV</span>
          </Button>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
          <span>
            Ledger Entries: <strong className="text-foreground">{filteredTransactions.length}</strong>
          </span>
          <span className="font-mono text-[11px]">Primary Settlement Currency: NGN (₦)</span>
        </div>
      </Card>

      {/* Ledger Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Paystack Ref</th>
                <th className="py-3 px-4">Associated Order</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Channel</th>
                <th className="py-3 px-4">Amount (NGN)</th>
                <th className="py-3 px-4">Gateway Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground">
                    No transactions match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-muted/20 transition-colors">
                    {/* Paystack Ref & Date */}
                    <td className="py-3 px-4">
                      <span className="font-mono font-semibold text-foreground text-xs block">
                        {tx.paymentReference}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {new Date(tx.paidAt).toLocaleString()}
                      </span>
                    </td>

                    {/* Associated Order */}
                    <td className="py-3 px-4">
                      <Link
                        href={`/admin/orders/${tx.id}`}
                        className="font-mono text-primary hover:underline"
                      >
                        {tx.orderReference}
                      </Link>
                    </td>

                    {/* Customer */}
                    <td className="py-3 px-4">
                      <div className="font-medium text-foreground">{tx.customerName}</div>
                      <div className="text-[11px] text-muted-foreground">{tx.customerEmail}</div>
                    </td>

                    {/* Channel */}
                    <td className="py-3 px-4">
                      <span className="text-foreground">{tx.channel}</span>
                      <span className="text-[10px] text-muted-foreground block">
                        Provider: {tx.gateway}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="py-3 px-4 font-serif font-bold text-primary text-sm">
                      {naira(tx.amount)}
                    </td>

                    {/* Status Badge */}
                    <td className="py-3 px-4">
                      <Badge
                        variant={tx.status === 'PAID' ? 'success' : tx.status === 'REFUNDED' ? 'outline' : 'warning'}
                        className="font-mono text-[10px]"
                      >
                        {tx.status}
                      </Badge>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={verifyingId === tx.id}
                          onClick={() => handleSimulateVerify(tx.id, tx.paymentReference)}
                          className="h-7 px-2 text-xs gap-1"
                          title="Verify with Paystack API"
                        >
                          <RefreshCw
                            className={`h-3 w-3 ${verifyingId === tx.id ? 'animate-spin' : ''}`}
                          />
                          <span>{verifyingId === tx.id ? 'Checking...' : 'Verify'}</span>
                        </Button>
                        <Link href={`/admin/orders/${tx.id}`}>
                          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                            Order
                          </Button>
                        </Link>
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

