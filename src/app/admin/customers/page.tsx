import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'Customer Directory',
};

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Customers</h1>
        <p className="text-xs text-muted-foreground mt-1">Directory of registered purchasers and readers.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Customer Records</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">No customer records found.</p>
        </CardContent>
      </Card>
    </div>
  );
}
