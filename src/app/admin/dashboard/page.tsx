import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'Executive Dashboard',
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Executive Dashboard
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          High-level operational overview, revenue tracking, and order fulfilment metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase">Total Revenue</span>
            <CardTitle className="text-2xl font-bold text-primary">₦0.00</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            Processed via Paystack
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase">Orders</span>
            <CardTitle className="text-2xl font-bold">0</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            Lifetime orders
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase">Subscribers</span>
            <CardTitle className="text-2xl font-bold">0</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            Brevo synchronized
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase">Enquiries</span>
            <CardTitle className="text-2xl font-bold">0</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            Pending response
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              No orders have been recorded yet.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">System Health & Services</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-border/50 pb-2">
              <span className="text-muted-foreground">Database Engine</span>
              <span className="font-mono text-emerald-600">PostgreSQL (Pending Confirmation)</span>
            </div>
            <div className="flex items-center justify-between border-b border-border/50 pb-2">
              <span className="text-muted-foreground">Payment Gateway</span>
              <span className="font-mono text-emerald-600">Paystack (Ready)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Email Service</span>
              <span className="font-mono text-emerald-600">Brevo (Ready)</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
