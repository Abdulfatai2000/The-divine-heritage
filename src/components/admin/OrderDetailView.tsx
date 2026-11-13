'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { OrderRecord, OrderStatus } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import {
  ArrowLeft,
  Truck,
  CheckCircle,
  Clock,
  Package,
  ShoppingBag,
  CreditCard,
  User,
  MapPin,
  FileText,
  RotateCcw,
  Save,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { naira } from '@/data/catalog';

interface OrderDetailViewProps {
  order: OrderRecord;
}

const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['PROCESSING', 'CANCELLED'],
  PROCESSING: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['DELIVERED', 'REFUNDED'],
  DELIVERED: ['REFUNDED'],
  CANCELLED: [],
  REFUNDED: [],
};

export function OrderDetailView({ order: initialOrder }: OrderDetailViewProps) {
  const router = useRouter();
  const [order, setOrder] = useState<OrderRecord>(initialOrder);
  const [selectedNextStatus, setSelectedNextStatus] = useState<OrderStatus | ''>('');
  const [transitionNote, setTransitionNote] = useState('');
  const [trackingNumber, setTrackingNumber] = useState(order.trackingNumber || '');
  const [courierName, setCourierName] = useState(order.courierName || 'GIG Logistics');
  const [adminNotes, setAdminNotes] = useState(order.adminNotes || '');
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const allowedNextStatuses = ALLOWED_TRANSITIONS[order.orderStatus] || [];

  const handleStatusTransition = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedNextStatus) return;

    setIsLoading(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/v1/admin/orders/${order.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: selectedNextStatus,
          statusNote: transitionNote || `Status updated to ${selectedNextStatus}`,
          actor: 'Order Administrator',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', message: data.error || 'Failed to update order status.' });
      } else {
        setOrder(data.order);
        setSelectedNextStatus('');
        setTransitionNote('');
        setFeedback({ type: 'success', message: `Order transitioned to ${data.order.orderStatus}.` });
        router.refresh();
      }
    } catch (err: any) {
      setFeedback({ type: 'error', message: err.message || 'Transition error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateLogistics = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/v1/admin/orders/${order.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trackingNumber,
          courierName,
          adminNotes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', message: data.error || 'Failed to save logistics details.' });
      } else {
        setOrder(data.order);
        setFeedback({ type: 'success', message: 'Logistics and notes successfully updated.' });
        router.refresh();
      }
    } catch (err: any) {
      setFeedback({ type: 'error', message: err.message || 'Logistics error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Top Banner Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-5">
        <div className="flex items-center gap-3">
          <Link href="/admin/orders">
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
              <ArrowLeft className="h-4 w-4" />
              <span>Orders List</span>
            </Button>
          </Link>
          <span className="text-border">|</span>
          <div>
            <h1 className="font-mono text-xl font-bold text-foreground">
              {order.orderReference}
            </h1>
            <p className="text-[11px] text-muted-foreground">
              Placed on {new Date(order.createdAt).toLocaleString()} &bull; Gateway Ref:{' '}
              <span className="font-mono">{order.paymentReference}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            variant={
              order.paymentStatus === 'PAID'
                ? 'success'
                : order.paymentStatus === 'REFUNDED'
                ? 'outline'
                : 'warning'
            }
            className="font-mono text-xs"
          >
            Payment: {order.paymentStatus}
          </Badge>
          <Badge
            variant={
              order.orderStatus === 'DELIVERED'
                ? 'success'
                : order.orderStatus === 'PROCESSING' || order.orderStatus === 'SHIPPED'
                ? 'secondary'
                : order.orderStatus === 'CANCELLED' || order.orderStatus === 'REFUNDED'
                ? 'destructive'
                : 'warning'
            }
            className="font-mono text-xs"
          >
            Order: {order.orderStatus}
          </Badge>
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
          <span>{feedback.message}</span>
          <button onClick={() => setFeedback(null)} className="font-bold ml-2">
            &times;
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Items, Customer, Costing */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items Table */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <Package className="h-4 w-4 text-primary" />
                Purchased Publications & Resources
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/40 border-y border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                    <tr>
                      <th className="py-2.5 px-4">Item</th>
                      <th className="py-2.5 px-4">Type</th>
                      <th className="py-2.5 px-4">Qty</th>
                      <th className="py-2.5 px-4">Unit Price</th>
                      <th className="py-2.5 px-4 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {order.items.map((item, idx) => (
                      <tr key={idx} className="hover:bg-muted/10">
                        <td className="py-3 px-4 font-medium text-foreground">
                          {item.productTitle}
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant="outline" className="text-[10px]">
                            {item.productType}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 font-mono">{item.quantity}</td>
                        <td className="py-3 px-4 font-mono">{naira(item.unitPrice)}</td>
                        <td className="py-3 px-4 font-serif font-semibold text-foreground text-right">
                          {naira(item.subtotal)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Financial Calculation Breakdown */}
              <div className="p-4 bg-muted/20 border-t border-border space-y-2 text-xs">
                <div className="flex justify-between text-muted-foreground">
                  <span>Items Subtotal</span>
                  <span className="font-mono">{naira(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping Fee ({order.shippingZone})</span>
                  <span className="font-mono">{naira(order.shippingFee)}</span>
                </div>
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                    <span>Discount ({order.discountCode || 'Promo'})</span>
                    <span className="font-mono">- {naira(order.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold font-serif text-foreground pt-2 border-t border-border/60">
                  <span>Total Amount Billed</span>
                  <span className="text-primary">{naira(order.totalAmount)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer & Shipping Address Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="border border-border/80">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-serif flex items-center gap-2">
                  <User className="h-4 w-4 text-primary" />
                  Patron Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                <div>
                  <span className="text-muted-foreground block text-[11px]">Full Name</span>
                  <span className="font-semibold text-foreground">{order.customerName}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">Email Address</span>
                  <a href={`mailto:${order.customerEmail}`} className="text-primary hover:underline">
                    {order.customerEmail}
                  </a>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">Phone Number</span>
                  <span className="font-mono text-foreground">{order.customerPhone}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">Payment Method</span>
                  <span className="text-foreground">{order.paymentMethod}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/80">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-serif flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Delivery Destination
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                <div>
                  <span className="text-muted-foreground block text-[11px]">Street Address</span>
                  <span className="text-foreground font-medium">{order.shippingAddress.street}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">City & State</span>
                  <span className="text-foreground">
                    {order.shippingAddress.city}, {order.shippingAddress.state}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">Country</span>
                  <span className="text-foreground">{order.shippingAddress.country}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">Shipping Zone</span>
                  <Badge variant="outline" className="text-[10px] mt-0.5">
                    {order.shippingZone}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Audit Timeline */}
          <Card className="border border-border/80">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-serif flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Order Audit Trail & History
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              {order.timeline.map((event, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 relative pb-3 last:pb-0 border-l border-border/80 pl-4 ml-2"
                >
                  <span className="absolute -left-1.5 top-0.5 h-3 w-3 rounded-full bg-primary/20 border-2 border-primary" />
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold font-mono text-foreground text-[11px]">
                        {event.status}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-mono">
                        {new Date(event.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{event.note}</p>
                    <span className="text-[10px] text-muted-foreground/70 block">
                      Actor: {event.actor}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right 1 Column: Status Transition & Courier Management */}
        <div className="space-y-6">
          {/* Status Transition Control */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <RotateCcw className="h-4 w-4 text-primary" />
                Status Transition
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div>
                <span className="text-muted-foreground block text-[11px]">Current Status</span>
                <Badge variant="secondary" className="font-mono text-xs mt-1">
                  {order.orderStatus}
                </Badge>
              </div>

              {allowedNextStatuses.length === 0 ? (
                <p className="text-muted-foreground text-[11px]">
                  This order is in a terminal state ({order.orderStatus}). No further transitions permitted.
                </p>
              ) : (
                <form onSubmit={handleStatusTransition} className="space-y-3 pt-2">
                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Next Permitted Status</label>
                    <select
                      value={selectedNextStatus}
                      onChange={(e) => setSelectedNextStatus(e.target.value as OrderStatus)}
                      required
                      className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                    >
                      <option value="">Select next status...</option>
                      {allowedNextStatuses.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-foreground">Administrative Transition Note</label>
                    <textarea
                      value={transitionNote}
                      onChange={(e) => setTransitionNote(e.target.value)}
                      placeholder="e.g. Dispatched with courier manifest..."
                      rows={2}
                      className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    disabled={isLoading || !selectedNextStatus}
                    className="w-full text-xs"
                  >
                    Execute Transition
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Courier & Logistics Tracking */}
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-serif flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary" />
                Logistics & Dispatch
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateLogistics} className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Logistics Courier</label>
                  <select
                    value={courierName}
                    onChange={(e) => setCourierName(e.target.value)}
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="GIG Logistics">GIG Logistics</option>
                    <option value="DHL Express">DHL Express</option>
                    <option value="FedEx Nigeria">FedEx Nigeria</option>
                    <option value="Internal Messenger">Internal Messenger</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Waybill / Tracking Reference</label>
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="e.g. GIG-LOS-10293"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-medium text-foreground">Internal Order Notes</label>
                  <textarea
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="Packaging instructions, special requests..."
                    rows={3}
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>

                <Button
                  type="submit"
                  variant="outline"
                  size="sm"
                  disabled={isLoading}
                  className="w-full gap-1.5 text-xs"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Update Logistics</span>
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

