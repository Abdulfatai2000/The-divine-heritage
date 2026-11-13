'use client';

import React, { useState, useMemo } from 'react';
import { DiscountRecord } from '@/lib/database/repositories';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Percent,
  Search,
  Plus,
  Trash2,
  CheckCircle2,
  Calendar,
  DollarSign,
  AlertCircle,
  Tag,
} from 'lucide-react';
import { naira } from '@/data/catalog';

interface DiscountsManagementViewProps {
  initialDiscounts: DiscountRecord[];
}

export function DiscountsManagementView({
  initialDiscounts,
}: DiscountsManagementViewProps) {
  const [discounts, setDiscounts] = useState<DiscountRecord[]>(initialDiscounts);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    type: 'PERCENTAGE' as 'PERCENTAGE' | 'FIXED',
    value: '',
    minOrderAmount: '',
    maxDiscountAmount: '',
    usageLimit: '',
    expiresAt: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filteredDiscounts = useMemo(() => {
    return discounts.filter((d) => {
      const q = searchQuery.toUpperCase();
      const matchesSearch = !q || d.code.toUpperCase().includes(q);

      let matchesStatus = true;
      if (statusFilter === 'active') matchesStatus = d.isActive;
      if (statusFilter === 'paused') matchesStatus = !d.isActive;

      return matchesSearch && matchesStatus;
    });
  }, [discounts, searchQuery, statusFilter]);

  const handleToggleActive = async (id: string) => {
    try {
      const res = await fetch(`/api/v1/admin/discounts/${id}`, { method: 'PUT' });
      const data = await res.json();
      if (res.ok) {
        setDiscounts((prev) =>
          prev.map((item) => (item.id === id ? data.discount : item))
        );
        setFeedback(`Discount code status toggled.`);
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch {
      alert('Failed to toggle discount');
    }
  };

  const handleDelete = async (id: string, code: string) => {
    if (!confirm(`Are you certain you wish to delete promo code "${code}"?`)) return;
    try {
      await fetch(`/api/v1/admin/discounts/${id}`, { method: 'DELETE' });
      setDiscounts((prev) => prev.filter((d) => d.id !== id));
      setFeedback(`Discount code ${code} deleted.`);
      setTimeout(() => setFeedback(null), 3000);
    } catch {
      setDiscounts((prev) => prev.filter((d) => d.id !== id));
    }
  };

  const handleCreateDiscount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.code || !formData.value) return;
    setIsLoading(true);

    try {
      const payload = {
        code: formData.code.trim().toUpperCase(),
        type: formData.type,
        value: parseFloat(formData.value) || 0,
        minOrderAmount: formData.minOrderAmount ? parseFloat(formData.minOrderAmount) : 0,
        maxDiscountAmount: formData.maxDiscountAmount ? parseFloat(formData.maxDiscountAmount) : undefined,
        usageLimit: formData.usageLimit ? parseInt(formData.usageLimit, 10) : undefined,
        expiresAt: formData.expiresAt || undefined,
        isActive: true,
      };

      const res = await fetch('/api/v1/admin/discounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        setDiscounts((prev) => [data.discount, ...prev]);
        setFeedback(`Discount code ${data.discount.code} created successfully.`);
        setIsModalOpen(false);
        setFormData({
          code: '',
          type: 'PERCENTAGE',
          value: '',
          minOrderAmount: '',
          maxDiscountAmount: '',
          usageLimit: '',
          expiresAt: '',
        });
        setTimeout(() => setFeedback(null), 3000);
      } else {
        alert(data.error || 'Failed to create discount code');
      }
    } catch (err: any) {
      alert(err.message || 'Error creating discount code');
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

      {/* Toolbar */}
      <Card className="p-4 border border-border/80 bg-card space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search discount code (e.g. WELCOME10)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary uppercase text-foreground"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by Status"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Promotions</option>
              <option value="active">Active Codes</option>
              <option value="paused">Paused / Inactive</option>
            </select>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsModalOpen(true)}
            className="gap-1.5 text-xs w-full md:w-auto"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Create Promo Code</span>
          </Button>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
          <span>
            Configured Codes: <strong className="text-foreground">{filteredDiscounts.length}</strong>
          </span>
          <span className="font-mono text-[11px]">Applied During Server-Side Checkout</span>
        </div>
      </Card>

      {/* Discounts Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Coupon Code</th>
                <th className="py-3 px-4">Discount Value</th>
                <th className="py-3 px-4">Minimum Spend</th>
                <th className="py-3 px-4">Redemptions</th>
                <th className="py-3 px-4">Validity Period</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredDiscounts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground">
                    No discount codes match the query.
                  </td>
                </tr>
              ) : (
                filteredDiscounts.map((d) => (
                  <tr key={d.id} className="hover:bg-muted/20 transition-colors">
                    {/* Code */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Tag className="h-3.5 w-3.5 text-primary" />
                        <span className="font-mono font-bold text-foreground text-xs">
                          {d.code}
                        </span>
                      </div>
                    </td>

                    {/* Value */}
                    <td className="py-3 px-4 font-serif font-bold text-primary text-sm">
                      {d.type === 'PERCENTAGE' ? `${d.value}% OFF` : `${naira(d.value)} OFF`}
                    </td>

                    {/* Min Spend */}
                    <td className="py-3 px-4 font-mono text-muted-foreground">
                      {d.minOrderAmount > 0 ? naira(d.minOrderAmount) : 'No Minimum'}
                    </td>

                    {/* Redemptions */}
                    <td className="py-3 px-4 font-mono">
                      <span className="font-semibold text-foreground">{d.usageCount}</span>
                      <span className="text-muted-foreground">
                        {' '}
                        / {d.usageLimit !== undefined ? d.usageLimit : '∞'} used
                      </span>
                    </td>

                    {/* Validity Period */}
                    <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground">
                      {d.expiresAt ? (
                        <span>Expires {new Date(d.expiresAt).toLocaleDateString()}</span>
                      ) : (
                        <span>Lifetime Valid</span>
                      )}
                    </td>

                    {/* Status Toggle */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleActive(d.id)}
                        className="text-left"
                      >
                        <Badge
                          variant={d.isActive ? 'success' : 'outline'}
                          className="cursor-pointer text-[10px]"
                        >
                          {d.isActive ? 'Active' : 'Paused'}
                        </Badge>
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(d.id, d.code)}
                        className="h-7 w-7 p-0 hover:bg-rose-500/10"
                        title="Delete Code"
                      >
                        <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-rose-500" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Create Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <form
            onSubmit={handleCreateDiscount}
            className="bg-card border border-border rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-serif font-bold text-base text-foreground">
                Create Promotion Coupon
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
                <label className="font-medium text-foreground">Promo Code Name *</label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, code: e.target.value.toUpperCase() }))
                  }
                  required
                  placeholder="e.g. HERITAGE20"
                  className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono uppercase text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-medium text-foreground">Discount Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        type: e.target.value as 'PERCENTAGE' | 'FIXED',
                      }))
                    }
                    className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="PERCENTAGE">Percentage (%)</option>
                    <option value="FIXED">Fixed Amount (₦)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-medium text-foreground">Discount Value *</label>
                  <input
                    type="number"
                    value={formData.value}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, value: e.target.value }))
                    }
                    required
                    min="1"
                    placeholder={formData.type === 'PERCENTAGE' ? '10' : '2000'}
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-medium text-foreground">Min. Order Spend (₦)</label>
                  <input
                    type="number"
                    value={formData.minOrderAmount}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, minOrderAmount: e.target.value }))
                    }
                    min="0"
                    placeholder="0"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-medium text-foreground">Usage Limit (Max Uses)</label>
                  <input
                    type="number"
                    value={formData.usageLimit}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, usageLimit: e.target.value }))
                    }
                    min="1"
                    placeholder="Leave empty for unlimited"
                    className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-medium text-foreground">Expiration Date (Optional)</label>
                <input
                  type="date"
                  value={formData.expiresAt}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, expiresAt: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-background border border-border rounded-md font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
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
                {isLoading ? 'Creating...' : 'Activate Coupon'}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
