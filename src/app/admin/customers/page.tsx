import { OrderRepository, NewsletterRepository } from '@/lib/database/repositories';
import { CustomersManagementTable, CustomerSummary } from '@/components/admin/CustomersManagementTable';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Users, UserCheck, ShoppingBag, Award } from 'lucide-react';
import { naira } from '@/data/catalog';

export const metadata = {
  title: 'Customer Directory & Patrons | The Divine Heritage Admin',
};

export default async function AdminCustomersPage() {
  const orders = await OrderRepository.getAll();
  const subscribers = await NewsletterRepository.getAll();

  // Aggregate patrons by email
  const customerMap = new Map<string, CustomerSummary>();

  orders.forEach((o) => {
    const emailKey = o.customerEmail.toLowerCase().trim();
    const existing = customerMap.get(emailKey);
    const isSubscribed = subscribers.some(
      (s) => s.email.toLowerCase() === emailKey && s.status === 'SUBSCRIBED'
    );

    if (existing) {
      existing.totalOrders += 1;
      existing.totalSpend += o.totalAmount;
      if (o.createdAt > existing.lastOrderDate) {
        existing.lastOrderDate = o.createdAt;
      }
    } else {
      customerMap.set(emailKey, {
        id: `cust-${emailKey.replace(/[^a-z0-9]/g, '')}`,
        name: o.customerName,
        email: o.customerEmail,
        phone: o.customerPhone,
        city: o.shippingAddress.city,
        totalOrders: 1,
        totalSpend: o.totalAmount,
        isNewsletterSubscribed: isSubscribed,
        lastOrderDate: o.createdAt,
      });
    }
  });

  const customerList = Array.from(customerMap.values());
  const repeatPurchasers = customerList.filter((c) => c.totalOrders > 1).length;
  const totalSpendAll = customerList.reduce((acc, c) => acc + c.totalSpend, 0);

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Audience & Reader Community
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Customer & Patron Directory
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Maintain relationship records with readers, book purchasers, and newsletter subscribers.
          </p>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Patrons
            </span>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {customerList.length}
            </div>
            <p className="text-xs text-muted-foreground">Unique verified purchasers</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Repeat Patrons
            </span>
            <UserCheck className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {repeatPurchasers}
            </div>
            <p className="text-xs text-muted-foreground">Multiple book orders</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Lifetime Patron Value
            </span>
            <ShoppingBag className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-primary">
              {naira(totalSpendAll)}
            </div>
            <p className="text-xs text-muted-foreground">Across all store checkouts</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Subscribed Audience
            </span>
            <Award className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {subscribers.length}
            </div>
            <p className="text-xs text-muted-foreground">Active newsletter readers</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Table */}
      <CustomersManagementTable initialCustomers={customerList} />
    </div>
  );
}
