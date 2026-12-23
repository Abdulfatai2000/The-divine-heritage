import { EnquiryRepository } from '@/lib/database/repositories';
import { EnquiriesManagementView } from '@/components/admin/EnquiriesManagementView';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Inbox, Mail, Clock, CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'Official Enquiries Desk | The Divine Heritage Admin',
};

export default async function AdminEnquiriesPage() {
  const enquiries = await EnquiryRepository.getAll();

  const newCount = enquiries.filter((e) => e.status === 'NEW').length;
  const inProgressCount = enquiries.filter((e) => e.status === 'IN_PROGRESS').length;
  const resolvedCount = enquiries.filter((e) => e.status === 'RESOLVED').length;

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Official Communications Desk
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Enquiries & Invitations Inbox
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Process speaking invitations, bulk bookstore orders, media interview requests, and ministerial correspondence.
          </p>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Inquiries
            </span>
            <Inbox className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {enquiries.length}
            </div>
            <p className="text-xs text-muted-foreground">Logged communications</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Unread / New
            </span>
            <Mail className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-amber-500">
              {newCount}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting initial review</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              In Progress
            </span>
            <Clock className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-foreground">
              {inProgressCount}
            </div>
            <p className="text-xs text-muted-foreground">Active email threads</p>
          </CardContent>
        </Card>

        <Card className="border border-border/80">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Resolved Desk
            </span>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-display font-bold text-emerald-500">
              {resolvedCount}
            </div>
            <p className="text-xs text-muted-foreground">Completed correspondence</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Table */}
      <EnquiriesManagementView initialEnquiries={enquiries} />
    </div>
  );
}
