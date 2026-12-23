import { OrderRepository } from '@/lib/database/repositories';
import { FulfilmentQueueView } from '@/components/admin/FulfilmentQueueView';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Truck, Package, Clock, CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'Order Fulfilment & Dispatch | The Divine Heritage Admin',
};

export default async function AdminFulfilmentPage() {
  const orders = await OrderRepository.getAll();

  const pendingCount = orders.filter(
    (o) => o.orderStatus === 'CONFIRMED' || o.orderStatus === 'PROCESSING'
  ).length;
  const inTransitCount = orders.filter((o) => o.orderStatus === 'SHIPPED').length;
  const deliveredCount = orders.filter((o) => o.orderStatus === 'DELIVERED').length;

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Logistics & Warehousing Operations
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Physical Order Fulfilment
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage parcel packaging, generate courier waybill references, and record physical dispatches.
          </p>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Awaiting Boxing
            </span>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-amber-500">
              {pendingCount}
            </div>
            <p className="text-xs text-muted-foreground">Confirmed paid orders</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              In Transit
            </span>
            <Truck className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {inTransitCount}
            </div>
            <p className="text-xs text-muted-foreground">Handed over to couriers</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Completed Deliveries
            </span>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-emerald-500">
              {deliveredCount}
            </div>
            <p className="text-xs text-muted-foreground">Signed & delivered</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Packaging Standard
            </span>
            <Package className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-display font-bold text-foreground">
              Gold-Foil Seal
            </div>
            <p className="text-xs text-muted-foreground">With signature ribbon & card</p>
          </CardContent>
        </Card>
      </div>

      {/* Main View */}
      <FulfilmentQueueView orders={orders} />
    </div>
  );
}
