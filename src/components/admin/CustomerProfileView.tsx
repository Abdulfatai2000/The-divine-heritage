'use client';

import React from 'react';
import Link from 'next/link';
import { OrderRecord } from '@/lib/database/repositories';
import { CustomerSummary } from './CustomersManagementTable';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import {
  ArrowLeft,
  User,
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle,
  ExternalLink,
} from 'lucide-react';
import { naira } from '@/data/catalog';

interface CustomerProfileViewProps {
  customer: CustomerSummary;
  orders: OrderRecord[];
}

export function CustomerProfileView({ customer, orders }: CustomerProfileViewProps) {
  const avgOrderValue = customer.totalOrders > 0 ? customer.totalSpend / customer.totalOrders : 0;

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-5">
        <div className="flex items-center gap-3">
          <Link href="/admin/customers">
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
              <ArrowLeft className="h-4 w-4" />
              <span>Patron Directory</span>
            </Button>
          </Link>
          <span className="text-border">|</span>
          <div>
            <h1 className="font-display font-bold text-xl font-bold text-foreground">
              {customer.name}
            </h1>
            <p className="text-xs text-muted-foreground">
              Patron Profile &bull; ID: <span className="font-mono">{customer.id}</span>
            </p>
          </div>
        </div>

        <Badge
          variant={customer.isNewsletterSubscribed ? 'secondary' : 'outline'}
          className="text-xs"
        >
          {customer.isNewsletterSubscribed ? 'Newsletter Subscribed' : 'Store Purchaser'}
        </Badge>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Lifetime Spend
            </span>
            <CardTitle className="text-2xl font-bold font-display font-bold text-primary">
              {naira(customer.totalSpend)}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            Cumulative store purchases
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Placed Orders
            </span>
            <CardTitle className="text-2xl font-bold font-display font-bold text-foreground">
              {customer.totalOrders}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            Successful checkouts
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Average Order Value
            </span>
            <CardTitle className="text-2xl font-bold font-display font-bold text-foreground">
              {naira(avgOrderValue)}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            Per checkout average
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 1 Col: Contact Info */}
        <div className="space-y-6">
          <Card className="border border-border/80">
            <CardHeader>
              <CardTitle className="text-base font-sans flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                Contact Coordinates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <div>
                  <span className="text-muted-foreground block text-xs">Email Address</span>
                  <a href={`mailto:${customer.email}`} className="text-primary hover:underline font-medium">
                    {customer.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <div>
                  <span className="text-muted-foreground block text-xs">Telephone</span>
                  <span className="font-mono text-foreground">{customer.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <div>
                  <span className="text-muted-foreground block text-xs">Primary City</span>
                  <span className="text-foreground">{customer.city}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right 2 Cols: Order History */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border border-border/80 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-base font-sans flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-primary" />
                Order Transaction History ({orders.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/40 border-y border-border text-muted-foreground uppercase text-xs tracking-wider font-semibold">
                    <tr>
                      <th className="py-2.5 px-4">Order Ref</th>
                      <th className="py-2.5 px-4">Date</th>
                      <th className="py-2.5 px-4">Items</th>
                      <th className="py-2.5 px-4">Amount</th>
                      <th className="py-2.5 px-4">Status</th>
                      <th className="py-2.5 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-6 text-center text-muted-foreground">
                          No order history on record.
                        </td>
                      </tr>
                    ) : (
                      orders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-muted/10">
                          <td className="py-3 px-4 font-mono font-medium text-foreground">
                            {ord.orderReference}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-muted-foreground">
                            {new Date(ord.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4 text-muted-foreground">
                            {ord.items.length} {ord.items.length === 1 ? 'item' : 'items'}
                          </td>
                          <td className="py-3 px-4 font-display font-bold font-bold text-primary">
                            {naira(ord.totalAmount)}
                          </td>
                          <td className="py-3 px-4">
                            <Badge
                              variant={ord.orderStatus === 'DELIVERED' ? 'success' : 'secondary'}
                              className="text-xs font-mono"
                            >
                              {ord.orderStatus}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Link href={`/admin/orders/${ord.id}`}>
                              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                                Review
                              </Button>
                            </Link>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

