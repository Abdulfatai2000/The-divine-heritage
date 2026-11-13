'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Users,
  Search,
  Mail,
  Phone,
  ShoppingBag,
  ChevronRight,
  Download,
  Calendar,
} from 'lucide-react';
import { naira } from '@/data/catalog';

export interface CustomerSummary {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  totalOrders: number;
  totalSpend: number;
  isNewsletterSubscribed: boolean;
  lastOrderDate: Date;
}

interface CustomersManagementTableProps {
  initialCustomers: CustomerSummary[];
}

export function CustomersManagementTable({
  initialCustomers,
}: CustomersManagementTableProps) {
  const [customers, setCustomers] = useState<CustomerSummary[]>(initialCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  const [audienceFilter, setAudienceFilter] = useState('all');

  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q);

      const matchesAudience =
        audienceFilter === 'all' ||
        (audienceFilter === 'newsletter' && c.isNewsletterSubscribed) ||
        (audienceFilter === 'repeat' && c.totalOrders > 1);

      return matchesSearch && matchesAudience;
    });
  }, [customers, searchQuery, audienceFilter]);

  const handleExportCSV = () => {
    const headers = ['Name,Email,Phone,City,Orders Count,Total Spend (NGN),Newsletter Subscribed'];
    const rows = filteredCustomers.map(
      (c) =>
        `"${c.name}","${c.email}","${c.phone}","${c.city}",${c.totalOrders},${c.totalSpend},${c.isNewsletterSubscribed}`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `customers_directory_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <Card className="p-4 border border-border/80 bg-card space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search patrons by name, email, or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-md bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
              />
            </div>

            <select
              value={audienceFilter}
              onChange={(e) => setAudienceFilter(e.target.value)}
              aria-label="Filter Patrons"
              className="text-xs bg-background border border-border rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            >
              <option value="all">All Patrons</option>
              <option value="repeat">Repeat Purchasers (&gt;1 order)</option>
              <option value="newsletter">Newsletter Subscribers</option>
            </select>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            className="gap-1.5 text-xs w-full md:w-auto"
          >
            <Download className="h-3.5 w-3.5 text-muted-foreground" />
            <span>Export Roster (CSV)</span>
          </Button>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
          <span>
            Registered Patrons: <strong className="text-foreground">{filteredCustomers.length}</strong>
          </span>
          <span className="font-mono text-[11px]">Strict Data Privacy Standard Active</span>
        </div>
      </Card>

      {/* Patrons Table */}
      <Card className="border border-border/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Patron Name</th>
                <th className="py-3 px-4">Contact Coordinates</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Total Orders</th>
                <th className="py-3 px-4">Lifetime Spend</th>
                <th className="py-3 px-4">Audience</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground">
                    No patrons match the search criteria.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((c) => (
                  <tr key={c.id} className="hover:bg-muted/20 transition-colors">
                    {/* Name */}
                    <td className="py-3 px-4">
                      <Link
                        href={`/admin/customers/${c.id}`}
                        className="font-serif font-bold text-foreground text-sm hover:text-primary transition-colors block"
                      >
                        {c.name}
                      </Link>
                      <span className="text-[10px] text-muted-foreground">
                        Last order: {new Date(c.lastOrderDate).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Contact Coordinates */}
                    <td className="py-3 px-4">
                      <div className="text-foreground">{c.email}</div>
                      <div className="font-mono text-[10px] text-muted-foreground">{c.phone}</div>
                    </td>

                    {/* Location */}
                    <td className="py-3 px-4 text-muted-foreground">
                      {c.city}
                    </td>

                    {/* Total Orders */}
                    <td className="py-3 px-4 font-mono font-medium text-foreground">
                      {c.totalOrders} {c.totalOrders === 1 ? 'order' : 'orders'}
                    </td>

                    {/* Lifetime Spend */}
                    <td className="py-3 px-4 font-serif font-bold text-primary text-sm">
                      {naira(c.totalSpend)}
                    </td>

                    {/* Audience */}
                    <td className="py-3 px-4">
                      <Badge
                        variant={c.isNewsletterSubscribed ? 'secondary' : 'outline'}
                        className="text-[10px]"
                      >
                        {c.isNewsletterSubscribed ? 'Newsletter Subscriber' : 'Store Purchaser'}
                      </Badge>
                    </td>

                    {/* Action */}
                    <td className="py-3 px-4 text-right">
                      <Link href={`/admin/customers/${c.id}`}>
                        <Button variant="ghost" size="sm" className="h-7 px-2.5 text-xs gap-1">
                          <span>Profile</span>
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

