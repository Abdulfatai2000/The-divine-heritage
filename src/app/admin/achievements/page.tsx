import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Manage Achievements',
};

export default function AdminAchievementsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Achievements & Honours</h1>
          <p className="text-xs text-muted-foreground mt-1">Manage recognitions, citations, and milestone achievements.</p>
        </div>
        <Button>+ Add Achievement</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Documented Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">No achievements listed.</p>
        </CardContent>
      </Card>
    </div>
  );
}
