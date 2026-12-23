import Link from 'next/link';
import { getCurrentAdminUser } from '@/features/authentication/session';
import { ROLE_LABELS, hasPermission } from '@/features/authentication';
import { checkDatabaseHealth } from '@/lib/database';
import {
  AuditLogRepository,
  AdministratorRepository,
  OrderRepository,
  ProductRepository,
  EnquiryRepository,
} from '@/lib/database/repositories';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Shield,
  Settings,
  FileText,
  ShoppingBag,
  Package,
  Inbox,
  Clock,
  Activity,
  Server,
  Database as DatabaseIcon,
  Lock,
  ArrowUpRight,
  AlertTriangle,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { naira } from '@/data/catalog';

export const metadata = {
  title: 'Dashboard — The Divine Heritage',
};

export default async function AdminDashboardPage() {
  const user = await getCurrentAdminUser();
  const dbHealth = await checkDatabaseHealth();
  const recentLogs = await AuditLogRepository.getRecentLogs(5);
  const adminCount = await AdministratorRepository.count();
  const metrics = await OrderRepository.getAnalyticsMetrics();
  const recentOrders = (await OrderRepository.getAll()).slice(0, 5);
  const allProducts = await ProductRepository.getAll();
  const lowStockProducts = allProducts.filter((p) => p.stockCount <= 80);
  const recentEnquiries = (await EnquiryRepository.getAll()).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl space-y-10">
      {/* Welcome Banner */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            The office · Overview
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight tracking-tight sm:text-5xl">
            Welcome, {user?.fullName || 'Administrator'}
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Role:{' '}
            <span className="font-semibold text-foreground">
              {user ? ROLE_LABELS[user.role] : 'Unauthenticated'}
            </span>
            {user?.lastLoginAt && (
              <span className="ml-3 font-mono text-xs text-muted-foreground">
                Last authenticated: {new Date(user.lastLoginAt).toLocaleString()}
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {user && hasPermission(user.role, 'store:write') && (
            <Link href="/admin/products/new">
              <Button variant="outline" size="sm" className="gap-2">
                <Package className="h-3.5 w-3.5" />
                <span>Add Product</span>
              </Button>
            </Link>
          )}
          {user && hasPermission(user.role, 'settings:update') && (
            <Link href="/admin/settings">
              <Button variant="outline" size="sm" className="gap-2">
                <Settings className="h-3.5 w-3.5" />
                <span>Settings</span>
              </Button>
            </Link>
          )}
          {user && hasPermission(user.role, 'administrators:read') && (
            <Link href="/admin/administrators">
              <Button variant="primary" size="sm" className="gap-2">
                <Shield className="h-3.5 w-3.5" />
                <span>Personnel</span>
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Primary KPI Metrics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="transition duration-300 hover:border-gold/70 hover:shadow-glow">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Settled Revenue
            </span>
            <span className="clip-tag bg-gradient-to-br from-primary to-gold p-2.5 text-white shadow-glow">
              <ShoppingBag className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="font-display font-bold text-3xl tabular-nums">
              {naira(metrics.totalRevenue)}
            </div>
            <p className="text-xs text-muted-foreground">
              Recorded revenue (preview data until payments are connected)
            </p>
          </CardContent>
        </Card>

        <Card className="transition duration-300 hover:border-gold/70 hover:shadow-glow">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Orders
            </span>
            <span className="clip-tag bg-gradient-to-br from-primary to-gold p-2.5 text-white shadow-glow">
              <Package className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="font-display font-bold text-3xl tabular-nums">
              {metrics.totalOrders}
            </div>
            <p className="text-xs text-muted-foreground">
              {metrics.pendingOrders} pending fulfilment &bull; {metrics.fulfilledOrders} delivered
            </p>
          </CardContent>
        </Card>

        <Card className="transition duration-300 hover:border-gold/70 hover:shadow-glow">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Customers
            </span>
            <span className="clip-tag bg-gradient-to-br from-primary to-gold p-2.5 text-white shadow-glow">
              <Users className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="font-display font-bold text-3xl tabular-nums">
              {metrics.totalCustomers}
            </div>
            <p className="text-xs text-muted-foreground">
              Customers on record
            </p>
          </CardContent>
        </Card>

        <Card className="transition duration-300 hover:border-gold/70 hover:shadow-glow">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              System
            </span>
            <span className="h-2 w-2 bg-gold" aria-hidden="true" />
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="font-display font-bold text-3xl">
              {dbHealth.configured ? 'Connected' : 'Preview'}
            </div>
            <p className="text-xs text-muted-foreground">
              {dbHealth.configured ? 'Database connected' : 'Showing preview data — database not connected'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Middle Section: Recent Orders & Inventory Alerts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Orders Ledger (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-2xl">Recent Customer Orders</h2>
              <p className="text-xs text-muted-foreground">Latest orders and fulfilment status</p>
            </div>
            <Link href="/admin/orders">
              <Button variant="ghost" size="sm" className="gap-1 text-primary hover:text-primary/80">
                <span>View All Orders</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          <Card className="border border-border/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-xs tracking-wider font-semibold">
                  <tr>
                    <th className="py-3 px-4">Order Ref</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {recentOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-4 font-mono font-medium text-foreground">
                        {ord.orderReference}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-foreground">{ord.customerName}</div>
                        <div className="text-xs text-muted-foreground">{ord.customerEmail}</div>
                      </td>
                      <td className="py-3 px-4 font-display font-bold font-semibold text-primary">
                        {naira(ord.totalAmount)}
                      </td>
                      <td className="py-3 px-4">
                        <Badge
                          variant={
                            ord.orderStatus === 'DELIVERED'
                              ? 'success'
                              : ord.orderStatus === 'PROCESSING' || ord.orderStatus === 'SHIPPED'
                              ? 'secondary'
                              : 'warning'
                          }
                          className="font-mono text-xs"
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
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Low Stock Alerts & Quick Feed (1 col) */}
        <div className="space-y-4">
          <div>
            <h2 className="font-display font-bold text-2xl">Inventory Alerts</h2>
            <p className="text-xs text-muted-foreground">Publications requiring restock attention</p>
          </div>

          <Card className="border border-border/80 p-4 space-y-3">
            {lowStockProducts.length === 0 ? (
              <div className="flex items-center gap-2 py-4 font-medium text-muted-foreground">
                <CheckCircle2 className="h-4 w-4" />
                <span>All publication stock levels are optimal.</span>
              </div>
            ) : (
              lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between border border-border bg-background/60 p-3.5"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-foreground">{p.title}</p>
                    <p className="text-xs text-muted-foreground">SKU: {p.sku}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 font-sans text-xs font-bold uppercase tracking-[0.14em] text-brass">
                      <AlertTriangle className="h-3 w-3" />
                      {p.stockCount} left
                    </span>
                  </div>
                </div>
              ))
            )}
            <Link href="/admin/products" className="block pt-2">
              <Button variant="outline" size="sm" className="w-full text-xs">
                Manage All Products
              </Button>
            </Link>
          </Card>
        </div>
      </div>

      {/* Bottom Grid: Customer Inquiries & Security Audit Logs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Inquiries */}
        <Card className="border border-border/80">
          <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border/60">
            <div className="flex items-center gap-2">
              <Inbox className="h-4 w-4 text-primary" />
              <CardTitle className="text-base font-sans">Recent Enquiries</CardTitle>
            </div>
            <Link href="/admin/enquiries">
              <Button variant="ghost" size="sm" className="h-7 text-xs text-primary">
                Open Inbox
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-border/60 pt-3">
            {recentEnquiries.map((enq) => (
              <div key={enq.id} className="py-2.5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-foreground">{enq.fullName}</span>
                  <Badge variant={enq.status === 'NEW' ? 'warning' : 'outline'} className="text-xs">
                    {enq.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground truncate">{enq.subject}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Infrastructure & Security Audit */}
        <Card className="border border-border/80">
          <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border/60">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <CardTitle className="text-base font-sans">Security Audit Trail</CardTitle>
            </div>
            <Link href="/admin/audit-logs">
              <Button variant="ghost" size="sm" className="h-7 text-xs text-primary">
                Full Log
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-border/60 pt-3">
            {recentLogs.length === 0 ? (
              <p className="text-xs text-muted-foreground py-4">No audit events recorded yet.</p>
            ) : (
              recentLogs.map((log) => (
                <div key={log.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <span className="font-mono font-medium text-foreground">{log.action}</span>
                    <p className="text-xs text-muted-foreground">Resource: {log.resource}</p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {new Date(log.createdAt).toLocaleTimeString()}
                  </span>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
