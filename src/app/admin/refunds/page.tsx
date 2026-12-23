import { RefundsManagementView } from '@/components/admin/RefundsManagementView';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { RefreshCcw, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export const metadata = {
  title: 'Refund Requests & Disputed Transactions | The Divine Heritage Admin',
};

export default function AdminRefundsPage() {
  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Order Governance & Dispute Resolution
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Refunds & Return Requests
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Review customer refund requests against the published Terms of Sale and authorize gateway settlements.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Pending Claims
            </span>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-amber-500">1</div>
            <p className="text-xs text-muted-foreground">Requiring executive review</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Approved / Settled
            </span>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground">Settled via Paystack reversal</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Rejected Claims
            </span>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">1</div>
            <p className="text-xs text-muted-foreground">Policy non-compliant</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Policy Compliance
            </span>
            <RefreshCcw className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-display font-bold text-primary">7-Day Return</div>
            <p className="text-xs text-muted-foreground">Strict zero-return on digital</p>
          </CardContent>
        </Card>
      </div>

      {/* Main View */}
      <RefundsManagementView />
    </div>
  );
}

