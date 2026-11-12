import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Discount Codes',
};

export default function AdminDiscountsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Discount Codes</h1>
          <p className="text-xs text-muted-foreground mt-1">Configure percentage or fixed coupon redemptions.</p>
        </div>
        <Button>+ Create Discount</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Active Promotions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">No active discount codes configured.</p>
        </CardContent>
      </Card>
    </div>
  );
}
