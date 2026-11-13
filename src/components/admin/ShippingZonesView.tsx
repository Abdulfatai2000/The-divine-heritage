'use client';

import React, { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import {
  MapPin,
  Truck,
  Edit2,
  Save,
  CheckCircle2,
  DollarSign,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { naira } from '@/data/catalog';

interface ShippingZone {
  id: string;
  name: string;
  rate: number;
  estimatedDays: string;
  coverage: string;
  isActive: boolean;
}

const INITIAL_ZONES: ShippingZone[] = [
  {
    id: 'zone-lagos',
    name: 'Lagos Standard Delivery',
    rate: 2000,
    estimatedDays: '1–3 business days',
    coverage: 'Lagos Island, Mainland, Lekki, Ikeja, Surulere, Epe, Ikorodu',
    isActive: true,
  },
  {
    id: 'zone-nationwide',
    name: 'Nationwide Standard Shipping',
    rate: 4500,
    estimatedDays: '3–5 business days',
    coverage: 'All 36 States & Federal Capital Territory (Abuja)',
    isActive: true,
  },
  {
    id: 'zone-digital',
    name: 'Digital Instant Delivery',
    rate: 0,
    estimatedDays: 'Instantaneous (Cryptographic signed token)',
    coverage: 'Global / Worldwide Electronic Access',
    isActive: true,
  },
  {
    id: 'zone-vip',
    name: 'Executive Priority Courier',
    rate: 5000,
    estimatedDays: 'Same-day / 24-hour delivery',
    coverage: 'Lagos Metropolitan Central Districts Only',
    isActive: true,
  },
];

export function ShippingZonesView() {
  const [zones, setZones] = useState<ShippingZone[]>(INITIAL_ZONES);
  const [editingZone, setEditingZone] = useState<ShippingZone | null>(null);
  const [freeShippingThreshold, setFreeShippingThreshold] = useState('50000');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSaveZone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingZone) return;

    setZones((prev) =>
      prev.map((z) => (z.id === editingZone.id ? editingZone : z))
    );
    setFeedback(`Zone "${editingZone.name}" updated successfully.`);
    setEditingZone(null);
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleSaveThreshold = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('Free shipping threshold updated.');
    setTimeout(() => setFeedback(null), 3000);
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

      {/* Free Shipping Settings Card */}
      <Card className="border border-border/80 p-5 bg-card">
        <form onSubmit={handleSaveThreshold} className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-serif font-bold text-foreground text-sm flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-primary" />
              Storewide Free Shipping Rule
            </span>
            <p className="text-xs text-muted-foreground">
              Automatically waive shipping fees on checkout when merchandise subtotal exceeds this amount.
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-xs">
                ₦
              </span>
              <input
                type="number"
                value={freeShippingThreshold}
                onChange={(e) => setFreeShippingThreshold(e.target.value)}
                className="w-36 pl-7 pr-3 py-1.5 text-xs bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <Button type="submit" variant="primary" size="sm" className="text-xs">
              Save Rule
            </Button>
          </div>
        </form>
      </Card>

      {/* Zones Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {zones.map((z) => (
          <Card key={z.id} className="border border-border/80 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-serif font-bold text-base text-foreground">
                  {z.name}
                </span>
                <Badge variant={z.isActive ? 'success' : 'outline'} className="text-[10px]">
                  {z.isActive ? 'Active Zone' : 'Disabled'}
                </Badge>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-serif font-bold text-2xl text-primary">
                  {z.rate === 0 ? 'FREE' : naira(z.rate)}
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  &bull; {z.estimatedDays}
                </span>
              </div>

              <div className="space-y-1 pt-1 border-t border-border/60">
                <span className="text-[11px] font-semibold text-foreground block">
                  Coverage Area:
                </span>
                <p className="text-xs text-muted-foreground">{z.coverage}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-border/60 flex items-center justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditingZone({ ...z })}
                className="h-7 px-2.5 text-xs gap-1"
              >
                <Edit2 className="h-3 w-3" />
                <span>Edit Zone</span>
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Edit Zone Modal */}
      {editingZone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSaveZone}
            className="bg-card border border-border rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-serif font-bold text-base text-foreground">
                Edit Zone: {editingZone.name}
              </h3>
              <button
                type="button"
                onClick={() => setEditingZone(null)}
                className="text-muted-foreground hover:text-foreground font-bold"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-medium text-foreground">Zone Title *</label>
                <input
                  type="text"
                  value={editingZone.name}
                  onChange={(e) =>
                    setEditingZone((prev) => (prev ? { ...prev, name: e.target.value } : null))
                  }
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-medium text-foreground">Delivery Fee (₦) *</label>
                  <input
                    type="number"
                    value={editingZone.rate}
                    onChange={(e) =>
                      setEditingZone((prev) =>
                        prev ? { ...prev, rate: parseFloat(e.target.value) || 0 } : null
                      )
                    }
                    min="0"
                    required
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-medium text-foreground">Estimated Timeframe *</label>
                  <input
                    type="text"
                    value={editingZone.estimatedDays}
                    onChange={(e) =>
                      setEditingZone((prev) =>
                        prev ? { ...prev, estimatedDays: e.target.value } : null
                      )
                    }
                    required
                    placeholder="e.g. 1-3 business days"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Coverage Geographical Description</label>
                <textarea
                  value={editingZone.coverage}
                  onChange={(e) =>
                    setEditingZone((prev) =>
                      prev ? { ...prev, coverage: e.target.value } : null
                    )
                  }
                  rows={2}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditingZone(null)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save Zone Changes
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
