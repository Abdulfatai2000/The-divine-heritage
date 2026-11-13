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
  title: 'Executive Dashboard | The Divine Heritage',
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
    <div className="space-y-8 max-w-7xl">
      {/* Welcome Banner */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
            Executive Operations Center
          </span>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Welcome, {user?.fullName || 'Administrator'}
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Role:{' '}
            <span className="font-semibold text-foreground">
              {user ? ROLE_LABELS[user.role] : 'Unauthenticated'}
            </span>
            {user?.lastLoginAt && (
              <span className="ml-3 font-mono text-[11px] text-muted-foreground">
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
        <Card className="border border-border/80 bg-card hover:border-primary/40 transition-colors">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Settled Revenue
            </span>
            <span className="p-2 rounded-lg bg-primary/10 text-primary">
              <ShoppingBag className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="text-2xl font-bold font-serif text-primary">
              {naira(metrics.totalRevenue)}
            </div>
            <p className="text-[11px] text-muted-foreground">
              From verified Paystack transactions
            </p>
          </CardContent>
        </Card>

        <Card className="border border-border/80 bg-card hover:border-primary/40 transition-colors">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Orders
            </span>
            <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <Package className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="text-2xl font-bold font-serif text-foreground">
              {metrics.totalOrders}
            </div>
            <p className="text-[11px] text-muted-foreground">
              {metrics.pendingOrders} pending fulfilment &bull; {metrics.fulfilledOrders} delivered
            </p>
          </CardContent>
        </Card>

        <Card className="border border-border/80 bg-card hover:border-primary/40 transition-colors">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Active Patrons
            </span>
            <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Users className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="text-2xl font-bold font-serif text-foreground">
              {metrics.totalCustomers}
            </div>
            <p className="text-[11px] text-muted-foreground">
              Registered customers & purchasers
            </p>
          </CardContent>
        </Card>

        <Card className="border border-border/80 bg-card hover:border-primary/40 transition-colors">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              System Core
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="text-2xl font-bold font-serif text-emerald-500">
              Healthy
            </div>
            <p className="text-[11px] text-muted-foreground">
              {dbHealth.configured ? 'Neon PostgreSQL connected' : 'Local preview engine active'}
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
              <h2 className="font-serif text-lg font-semibold text-foreground">Recent Customer Orders</h2>
              <p className="text-xs text-muted-foreground">Real-time store transactions and fulfilment statuses</p>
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
                <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider font-semibold">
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
                        <div className="text-[11px] text-muted-foreground">{ord.customerEmail}</div>
                      </td>
                      <td className="py-3 px-4 font-serif font-semibold text-primary">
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
                          className="font-mono text-[10px]"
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
            <h2 className="font-serif text-lg font-semibold text-foreground">Inventory Alerts</h2>
            <p className="text-xs text-muted-foreground">Publications requiring restock attention</p>
          </div>

          <Card className="border border-border/80 p-4 space-y-3">
            {lowStockProducts.length === 0 ? (
              <div className="flex items-center gap-2 text-emerald-500 text-xs py-4">
                <CheckCircle2 className="h-4 w-4" />
                <span>All publication stock levels are optimal.</span>
              </div>
            ) : (
              lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-2.5 rounded-lg border border-border/60 bg-muted/20"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-foreground">{p.title}</p>
                    <p className="text-[11px] text-muted-foreground">SKU: {p.sku}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-amber-500">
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
              <CardTitle className="text-base font-serif">Recent Enquiries</CardTitle>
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
                  <Badge variant={enq.status === 'NEW' ? 'warning' : 'outline'} className="text-[10px]">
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
              <CardTitle className="text-base font-serif">Security Audit Trail</CardTitle>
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
                    <p className="text-[11px] text-muted-foreground">Resource: {log.resource}</p>
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">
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
