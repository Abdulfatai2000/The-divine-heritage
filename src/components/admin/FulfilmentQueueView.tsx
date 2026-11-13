'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { OrderRecord } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import {
  Truck,
  Package,
  CheckCircle2,
  Clock,
  Printer,
  ChevronRight,
  ExternalLink,
  MapPin,
} from 'lucide-react';
import { naira } from '@/data/catalog';

interface FulfilmentQueueViewProps {
  orders: OrderRecord[];
}

export function FulfilmentQueueView({ orders: initialOrders }: FulfilmentQueueViewProps) {
  const [orders, setOrders] = useState<OrderRecord[]>(initialOrders);
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [trackingInput, setTrackingInput] = useState('');
  const [courierInput, setCourierInput] = useState('GIG Logistics');
  const [isUpdating, setIsUpdating] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Filter orders requiring dispatch (CONFIRMED or PROCESSING) and currently in transit (SHIPPED)
  const pendingPacking = orders.filter(
    (o) => o.orderStatus === 'CONFIRMED' || o.orderStatus === 'PROCESSING'
  );
  const inTransit = orders.filter((o) => o.orderStatus === 'SHIPPED');

  const handleMarkShipped = async (orderId: string) => {
    if (!trackingInput.trim()) {
      alert('Please enter a waybill or tracking reference before marking as shipped.');
      return;
    }
    setIsUpdating(true);

    try {
      const res = await fetch(`/api/v1/admin/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'SHIPPED',
          trackingNumber: trackingInput.trim(),
          courierName: courierInput,
          statusNote: `Parcel dispatched via ${courierInput} (Waybill: ${trackingInput.trim()})`,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? data.order : o))
        );
        setSelectedOrder(null);
        setTrackingInput('');
        setFeedback(`Order ${data.order.orderReference} marked as Shipped via ${courierInput}.`);
        setTimeout(() => setFeedback(null), 4000);
      }
    } catch {
      alert('Failed to update fulfilment status');
    } finally {
      setIsUpdating(false);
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

      {/* Dispatch Queue Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-lg font-bold text-foreground">Packing & Dispatch Queue</h2>
            <p className="text-xs text-muted-foreground">Orders awaiting parcel boxing and courier handover</p>
          </div>
          <Badge variant="warning" className="font-mono text-xs">
            {pendingPacking.length} Pending Boxing
          </Badge>
        </div>

        <Card className="border border-border/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                <tr>
                  <th className="py-3 px-4">Order Ref</th>
                  <th className="py-3 px-4">Customer & Destination</th>
                  <th className="py-3 px-4">Items to Pack</th>
                  <th className="py-3 px-4">Shipping Zone</th>
                  <th className="py-3 px-4">Fulfilment Stage</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {pendingPacking.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-muted-foreground">
                      No orders currently awaiting packing. Dispatch queue is clear.
                    </td>
                  </tr>
                ) : (
                  pendingPacking.map((ord) => (
                    <tr key={ord.id} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-foreground">
                        {ord.orderReference}
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-medium text-foreground">{ord.customerName}</div>
                        <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span>
                            {ord.shippingAddress.city}, {ord.shippingAddress.state}
                          </span>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="space-y-0.5">
                          {ord.items.map((it, idx) => (
                            <div key={idx} className="text-[11px] text-foreground">
                              <span className="font-mono font-semibold">{it.quantity}x</span>{' '}
                              {it.productTitle}
                            </div>
                          ))}
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <Badge variant="outline" className="text-[10px]">
                          {ord.shippingZone}
                        </Badge>
                      </td>

                      <td className="py-3 px-4">
                        <Badge variant="warning" className="font-mono text-[10px]">
                          {ord.orderStatus}
                        </Badge>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            setSelectedOrder(ord);
                            setTrackingInput(ord.trackingNumber || '');
                            setCourierInput(ord.courierName || 'GIG Logistics');
                          }}
                          className="h-7 px-2.5 text-xs gap-1"
                        >
                          <Truck className="h-3 w-3" />
                          <span>Dispatch</span>
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* In Transit Table */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-lg font-bold text-foreground">Active In-Transit Parcels</h2>
            <p className="text-xs text-muted-foreground">Parcels handed over to courier and currently travelling</p>
          </div>
          <Badge variant="secondary" className="font-mono text-xs">
            {inTransit.length} In Transit
          </Badge>
        </div>

        <Card className="border border-border/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
                <tr>
                  <th className="py-3 px-4">Order Ref</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Courier Partner</th>
                  <th className="py-3 px-4">Waybill Number</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {inTransit.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-muted-foreground">
                      No parcels currently in transit.
                    </td>
                  </tr>
                ) : (
                  inTransit.map((ord) => (
                    <tr key={ord.id} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-foreground">
                        {ord.orderReference}
                      </td>
                      <td className="py-3 px-4 font-medium text-foreground">
                        {ord.customerName}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {ord.courierName || 'GIG Logistics'}
                      </td>
                      <td className="py-3 px-4 font-mono font-semibold text-primary">
                        {ord.trackingNumber || 'Pending'}
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="secondary" className="font-mono text-[10px]">
                          SHIPPED
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link href={`/admin/orders/${ord.id}`}>
                          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                            View Order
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

      {/* Dispatch Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-card border border-border rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-serif font-bold text-base text-foreground">
                Dispatch Order: {selectedOrder.orderReference}
              </h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-muted-foreground hover:text-foreground font-bold"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-muted/20 rounded-lg space-y-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer:</span>
                  <span className="font-semibold text-foreground">{selectedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Address:</span>
                  <span className="text-foreground">
                    {selectedOrder.shippingAddress.street}, {selectedOrder.shippingAddress.city}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Courier Partner *</label>
                <select
                  value={courierInput}
                  onChange={(e) => setCourierInput(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                >
                  <option value="GIG Logistics">GIG Logistics</option>
                  <option value="DHL Express">DHL Express</option>
                  <option value="FedEx Nigeria">FedEx Nigeria</option>
                  <option value="Local Courier">Local Lagos Courier</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Waybill / Tracking Number *</label>
                <input
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="e.g. GIG-LOS-99821"
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
              <Button variant="outline" size="sm" onClick={() => setSelectedOrder(null)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={isUpdating || !trackingInput.trim()}
                onClick={() => handleMarkShipped(selectedOrder.id)}
              >
                {isUpdating ? 'Saving...' : 'Confirm Dispatch & Handover'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
