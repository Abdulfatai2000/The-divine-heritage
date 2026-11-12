import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Manage Programmes',
};

export default function AdminProgrammesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Programmes & Mentorship</h1>
          <p className="text-xs text-muted-foreground mt-1">Manage training cohorts, curricula, and waitlists.</p>
        </div>
        <Button>+ New Programme</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Cohort Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">No active cohorts configured.</p>
        </CardContent>
      </Card>
    </div>
  );
}
