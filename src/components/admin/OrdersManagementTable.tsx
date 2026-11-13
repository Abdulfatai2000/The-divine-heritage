'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { OrderRecord, OrderStatus, PaymentStatus } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Search,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  Filter,
  Download,
  CheckCircle2,
  Clock,
  Truck,
  RotateCcw,
} from 'lucide-react';
import { naira } from '@/data/catalog';

interface OrdersManagementTableProps {
  initialOrders: OrderRecord[];
}

export function OrdersManagementTable({ initialOrders }: OrdersManagementTableProps) {
  const [orders, setOrders] = useState<OrderRecord[]>(initialOrders);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        o.orderReference.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q) ||
        (o.trackingNumber && o.trackingNumber.toLowerCase().includes(q));

      const matchesStatus =
        statusFilter === 'all' || o.orderStatus === statusFilter;

      const matchesPayment =
        paymentFilter === 'all' || o.paymentStatus === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [orders, searchQuery, statusFilter, paymentFilter]);

  const handleExportCSV = () => {
    const headers = ['Order Reference,Customer Name,Customer Email,Total Amount,Order Status,Payment Status,Date'];
    const rows = filteredOrders.map(
      (o) =>
        `"${o.orderReference}","${o.customerName}","${o.customerEmail}",${o.totalAmount},"${o.orderStatus}","${o.paymentStatus}","${new Date(o.createdAt).toISOString()}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `orders_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Toolbar */}
      <Card className="p-4 border border-border/80 bg-card space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by order ref, patron name, or tracking..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by Order Status"
                className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              >
                <option value="all">All Order Statuses</option>
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="PROCESSING">Processing / Packing</option>
                <option value="SHIPPED">Shipped / In Transit</option>
                <option value="DELIVERED">Delivered</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="REFUNDED">Refunded</option>
              </select>

              <select
                value={paymentFilter}
                onChange={(e) => setPaymentFilter(e.target.value)}
                aria-label="Filter by Payment Status"
                className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              >
                <option value="all">All Payments</option>
                <option value="PAID">Paid / Verified</option>
                <option value="PENDING">Pending Payment</option>
                <option value="FAILED">Failed</option>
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
            Displaying <strong className="text-foreground">{filteredOrders.length}</strong> of{' '}
            {orders.length} total orders
          </span>
          <span className="font-mono text-[11px]">Payment Gateway: Paystack</span>
        </div>
      </Card>

      {/* Orders Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Order Reference</th>
                <th className="py-3 px-4">Customer Details</th>
                <th className="py-3 px-4">Purchased Items</th>
                <th className="py-3 px-4">Total Amount</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Fulfilment Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground">
                    No orders matched the selected criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-muted/20 transition-colors">
                    {/* Order Reference & Date */}
                    <td className="py-3 px-4">
                      <Link
                        href={`/admin/orders/${ord.id}`}
                        className="font-mono font-bold text-foreground text-xs hover:text-primary transition-colors block"
                      >
                        {ord.orderReference}
                      </Link>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {new Date(ord.createdAt).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="py-3 px-4">
                      <div className="font-medium text-foreground">{ord.customerName}</div>
                      <div className="text-[11px] text-muted-foreground">{ord.customerEmail}</div>
                      <div className="font-mono text-[10px] text-muted-foreground">{ord.customerPhone}</div>
                    </td>

                    {/* Items */}
                    <td className="py-3 px-4">
                      <div className="space-y-0.5 max-w-xs">
                        {ord.items.map((item, idx) => (
                          <div key={idx} className="text-[11px] text-foreground truncate">
                            <span className="font-mono font-semibold">{item.quantity}x</span>{' '}
                            {item.productTitle}
                          </div>
                        ))}
                      </div>
                    </td>

                    {/* Total Amount */}
                    <td className="py-3 px-4">
                      <div className="font-serif font-bold text-primary text-sm">
                        {naira(ord.totalAmount)}
                      </div>
                      {ord.discountAmount > 0 && (
                        <div className="text-[10px] text-emerald-600 dark:text-emerald-400">
                          - {naira(ord.discountAmount)} discount
                        </div>
                      )}
                    </td>

                    {/* Payment Status */}
                    <td className="py-3 px-4">
                      <Badge
                        variant={
                          ord.paymentStatus === 'PAID'
                            ? 'success'
                            : ord.paymentStatus === 'REFUNDED'
                            ? 'outline'
                            : 'warning'
                        }
                        className="text-[10px] font-mono"
                      >
                        {ord.paymentStatus}
                      </Badge>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        {ord.paymentMethod}
                      </div>
                    </td>

                    {/* Order Status */}
                    <td className="py-3 px-4">
                      <Badge
                        variant={
                          ord.orderStatus === 'DELIVERED'
                            ? 'success'
                            : ord.orderStatus === 'PROCESSING' || ord.orderStatus === 'SHIPPED'
                            ? 'secondary'
                            : ord.orderStatus === 'CANCELLED' || ord.orderStatus === 'REFUNDED'
                            ? 'destructive'
                            : 'warning'
                        }
                        className="text-[10px] font-mono"
                      >
                        {ord.orderStatus}
                      </Badge>
                      {ord.trackingNumber && (
                        <div className="text-[10px] font-mono text-muted-foreground mt-0.5">
                          {ord.trackingNumber}
                        </div>
                      )}
                    </td>

                    {/* Action Button */}
                    <td className="py-3 px-4 text-right">
                      <Link href={`/admin/orders/${ord.id}`}>
                        <Button variant="ghost" size="sm" className="h-7 px-2.5 text-xs gap-1">
                          <span>Details</span>
                          <ChevronRight className="h-3 w-3 text-muted-foreground" />
                        </Button>
                      </Link>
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
