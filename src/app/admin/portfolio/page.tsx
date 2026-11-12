import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Manage Portfolio',
};

export default function AdminPortfolioPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Portfolio & Engagements</h1>
          <p className="text-xs text-muted-foreground mt-1">Manage speaking portfolio, events, and initiatives.</p>
        </div>
        <Button>+ Add Engagement</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recorded Engagements</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">No portfolio engagements added.</p>
        </CardContent>
      </Card>
    </div>
  );
}
