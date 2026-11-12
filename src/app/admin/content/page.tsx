import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export const metadata = {
  title: 'Content CMS',
};

export default function AdminContentPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Content Management (CMS)</h1>
        <p className="text-xs text-muted-foreground mt-1">Manage public pages, site banners, and announcements.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Custom Pages</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">Select a page section to edit layout and copy.</p>
        </CardContent>
      </Card>
    </div>
  );
}
