import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'Newsletter Subscribers',
};

export default function AdminNewsletterPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Newsletter Subscribers</h1>
        <p className="text-xs text-muted-foreground mt-1">Brevo contact list synchronization and audience metrics.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Subscribers List</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">No subscribers recorded.</p>
        </CardContent>
      </Card>
    </div>
  );
}
