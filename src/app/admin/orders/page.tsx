import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'Order Management',
};

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Orders & Fulfilment</h1>
        <p className="text-xs text-muted-foreground mt-1">
          Monitor incoming Paystack orders, manage physical dispatches, and review digital download entitlements.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Customer Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">No customer orders recorded.</p>
        </CardContent>
      </Card>
    </div>
  );
}
