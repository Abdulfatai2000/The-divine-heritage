import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'Enquiries Inbox',
};

export default function AdminEnquiriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Official Enquiries Inbox</h1>
        <p className="text-xs text-muted-foreground mt-1">Review speaking invitations, media requests, and general messages.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Incoming Messages</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">No enquiries awaiting response.</p>
        </CardContent>
      </Card>
    </div>
  );
}
