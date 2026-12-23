import { DiscountRepository } from '@/lib/database/repositories';
import { DiscountsManagementView } from '@/components/admin/DiscountsManagementView';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Percent, CheckCircle, Tag, Clock } from 'lucide-react';

export const metadata = {
  title: 'Discount Codes & Promotions | The Divine Heritage Admin',
};

export default async function AdminDiscountsPage() {
  const discounts = await DiscountRepository.getAll();

  const activeCount = discounts.filter((d) => d.isActive).length;
  const totalRedemptions = discounts.reduce((acc, d) => acc + d.usageCount, 0);

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Store Marketing & Promotions
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Discount Codes & Coupons
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Administer percentage and fixed promotions, redemptions, minimum spend thresholds, and expiration dates.
          </p>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Configured
            </span>
            <Tag className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {discounts.length}
            </div>
            <p className="text-xs text-muted-foreground">Promo codes created</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Active Promos
            </span>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-emerald-500">
              {activeCount}
            </div>
            <p className="text-xs text-muted-foreground">Currently valid at checkout</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Redemptions
            </span>
            <Percent className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {totalRedemptions}
            </div>
            <p className="text-xs text-muted-foreground">Checkout discount uses</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Verification Mode
            </span>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-display font-bold text-foreground">
              Zero-Trust Server
            </div>
            <p className="text-xs text-muted-foreground">Evaluated strictly on backend</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Table */}
      <DiscountsManagementView initialDiscounts={discounts} />
    </div>
  );
}
