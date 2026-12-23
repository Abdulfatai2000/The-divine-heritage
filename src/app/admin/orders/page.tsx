import { OrderRepository } from '@/lib/database/repositories';
import { OrdersManagementTable } from '@/components/admin/OrdersManagementTable';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { ShoppingBag, CheckCircle, Clock, Truck } from 'lucide-react';
import { naira } from '@/data/catalog';

export const metadata = {
  title: 'Orders & Sales Ledger | The Divine Heritage Admin',
};

export default async function AdminOrdersPage() {
  const orders = await OrderRepository.getAll();
  const metrics = await OrderRepository.getAnalyticsMetrics();

  const inTransitCount = orders.filter((o) => o.orderStatus === 'SHIPPED').length;

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Store Operations & Fulfilment
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Customer Orders & Sales
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Monitor incoming Paystack orders, manage logistics dispatch, and inspect customer transactions.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Settled Sales
            </span>
            <ShoppingBag className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-primary">
              {naira(metrics.totalRevenue)}
            </div>
            <p className="text-xs text-muted-foreground">From verified Paystack payments</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Orders
            </span>
            <span className="font-mono text-xs font-semibold text-muted-foreground">ALL</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {metrics.totalOrders}
            </div>
            <p className="text-xs text-muted-foreground">Customer orders logged</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Awaiting Dispatch
            </span>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-amber-500">
              {metrics.pendingOrders}
            </div>
            <p className="text-xs text-muted-foreground">Confirmed / In packing</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Fulfilled Orders
            </span>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-emerald-500">
              {metrics.fulfilledOrders}
            </div>
            <p className="text-xs text-muted-foreground">Successfully delivered</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Table */}
      <OrdersManagementTable initialOrders={orders} />
    </div>
  );
}
