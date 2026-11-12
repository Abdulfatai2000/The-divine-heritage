import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Administrator Accounts',
};

export default function AdminAdministratorsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">Administrators & Permissions</h1>
          <p className="text-xs text-muted-foreground mt-1">Manage staff roles and access control (RBAC).</p>
        </div>
        <Button>+ Invite Administrator</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Authorized Personnel</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">Super Administrator account configured.</p>
        </CardContent>
      </Card>
    </div>
  );
}
