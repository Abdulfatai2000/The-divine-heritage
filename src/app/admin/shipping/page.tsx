import { ShippingZonesView } from '@/components/admin/ShippingZonesView';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { MapPin, Truck, ShieldCheck, DollarSign } from 'lucide-react';

export const metadata = {
  title: 'Shipping Zones & Logistics Rates | The Divine Heritage Admin',
};

export default function AdminShippingPage() {
  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Logistics Parameters & Rates
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Shipping Zones & Delivery Rates
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Configure geographic delivery tariffs, courier timeframes, and checkout free-shipping waivers.
          </p>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Active Zones
            </span>
            <MapPin className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">4</div>
            <p className="text-xs text-muted-foreground">Domestic & digital regions</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Lagos Base Rate
            </span>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-primary">₦2,000</div>
            <p className="text-xs text-muted-foreground">1-3 business days standard</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Nationwide Rate
            </span>
            <Truck className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">₦4,500</div>
            <p className="text-xs text-muted-foreground">3-5 business days across states</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Couriers Integrated
            </span>
            <ShieldCheck className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-display font-bold text-foreground">
              GIG &bull; DHL &bull; FedEx
            </div>
            <p className="text-xs text-muted-foreground">Waybill tracking enabled</p>
          </CardContent>
        </Card>
      </div>

      {/* Main View */}
      <ShippingZonesView />
    </div>
  );
}
