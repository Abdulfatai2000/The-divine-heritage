import { DigitalDeliveryManagementView } from '@/components/admin/DigitalDeliveryManagementView';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Download, ShieldCheck, CheckCircle, Clock } from 'lucide-react';

export const metadata = {
  title: 'Digital Delivery & Download Tokens | The Divine Heritage Admin',
};

export default function AdminDigitalDeliveryPage() {
  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Digital Asset Security & Delivery
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Digital Delivery Administration
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Monitor digital book entitlements, audit cryptographic token usage, and reissue download keys.
          </p>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Issued Grants
            </span>
            <Download className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">4</div>
            <p className="text-xs text-muted-foreground">Digital edition purchasers</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Active Tokens
            </span>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-emerald-500">2</div>
            <p className="text-xs text-muted-foreground">Currently valid for download</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Fully Claimed
            </span>
            <ShieldCheck className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">1</div>
            <p className="text-xs text-muted-foreground">All 3 attempts executed</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Token TTL
            </span>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-display font-bold text-foreground">7 Calendar Days</div>
            <p className="text-xs text-muted-foreground">Auto-revocation window</p>
          </CardContent>
        </Card>
      </div>

      {/* Main View */}
      <DigitalDeliveryManagementView />
    </div>
  );
}
