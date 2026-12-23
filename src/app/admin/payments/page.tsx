import { OrderRepository } from '@/lib/database/repositories';
import { PaymentsManagementTable } from '@/components/admin/PaymentsManagementTable';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { CreditCard, CheckCircle, ShieldCheck, Banknote } from 'lucide-react';
import { naira } from '@/data/catalog';

export const metadata = {
  title: 'Payments & Transactions Ledger | The Divine Heritage Admin',
};

export default async function AdminPaymentsPage() {
  const orders = await OrderRepository.getAll();
  const metrics = await OrderRepository.getAnalyticsMetrics();

  const paidTransactions = orders.filter((o) => o.paymentStatus === 'PAID');
  const cardPayments = paidTransactions.filter((o) => o.paymentMethod.toLowerCase().includes('card'));
  const bankTransfers = paidTransactions.filter((o) => o.paymentMethod.toLowerCase().includes('transfer'));

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Financial Ledger & Reconciliation
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Payments Ledger
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Audit settled transactions, verify Paystack gateway webhooks, and reconcile merchant revenue.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Settled Volume
            </span>
            <Banknote className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-primary">
              {naira(metrics.totalRevenue)}
            </div>
            <p className="text-xs text-muted-foreground">Direct Paystack deposits</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Card Payments
            </span>
            <CreditCard className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {cardPayments.length}
            </div>
            <p className="text-xs text-muted-foreground">Mastercard, Visa & Verve</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Direct Bank Transfers
            </span>
            <CheckCircle className="h-4 w-4 text-emerald-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {bankTransfers.length}
            </div>
            <p className="text-xs text-muted-foreground">Virtual account transfers</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Gateway Provider
            </span>
            <ShieldCheck className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-display font-bold text-foreground">
              Paystack PCI-DSS
            </div>
            <p className="text-xs text-muted-foreground">Webhook signature verification</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Table */}
      <PaymentsManagementTable orders={orders} />
    </div>
  );
}

