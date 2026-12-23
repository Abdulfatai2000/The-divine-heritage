import { NewsletterRepository } from '@/lib/database/repositories';
import { NewsletterManagementView } from '@/components/admin/NewsletterManagementView';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Mail, CheckCircle, UserX, Radio } from 'lucide-react';

export const metadata = {
  title: 'Newsletter Subscribers & Audience | The Divine Heritage Admin',
};

export default async function AdminNewsletterPage() {
  const subscribers = await NewsletterRepository.getAll();

  const activeCount = subscribers.filter((s) => s.status === 'SUBSCRIBED').length;
  const unsubscribedCount = subscribers.filter((s) => s.status === 'UNSUBSCRIBED').length;

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Audience Communication & Broadcast
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Newsletter Subscribers & Audience
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Administer The Heritage Dispatch readership, synchronize contact lists with Brevo ESP, and audit subscriptions.
          </p>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Subscribers
            </span>
            <Mail className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {subscribers.length}
            </div>
            <p className="text-xs text-muted-foreground">Historical opt-ins</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Active Readership
            </span>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-emerald-500">
              {activeCount}
            </div>
            <p className="text-xs text-muted-foreground">Eligible for broadcasts</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Unsubscribed
            </span>
            <UserX className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {unsubscribedCount}
            </div>
            <p className="text-xs text-muted-foreground">Honored opt-out preferences</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              ESP Gateway
            </span>
            <Radio className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-display font-bold text-foreground">
              Brevo REST API
            </div>
            <p className="text-xs text-muted-foreground">Contact list webhooks enabled</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Table */}
      <NewsletterManagementView initialSubscribers={subscribers} />
    </div>
  );
}
