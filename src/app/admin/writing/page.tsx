import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Manage Articles',
};

export default function AdminWritingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Articles & Writing</h1>
          <p className="text-xs text-muted-foreground mt-1">Author and publish thought leadership discourses.</p>
        </div>
        <Button>+ New Article</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Published & Draft Essays</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">No articles created.</p>
        </CardContent>
      </Card>
    </div>
  );
}
