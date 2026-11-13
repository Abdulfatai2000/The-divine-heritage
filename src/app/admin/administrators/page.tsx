import { getCurrentAdminUser } from '@/features/authentication/session';
import {
  hasPermission,
  ROLE_LABELS,
  AdminRole,
} from '@/features/authentication';
import { AdministratorRepository } from '@/lib/database/repositories';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { AdministratorManagement } from '@/components/admin/AdministratorManagement';
import { Shield, ShieldAlert, UserCheck } from 'lucide-react';

export const metadata = {
  title: 'Administrator Accounts & RBAC | The Divine Heritage',
};

export default async function AdminAdministratorsPage() {
  const user = await getCurrentAdminUser();

  // Authoritative server-side authorization check
  if (!user || !hasPermission(user.role, 'administrators:read')) {
    return (
      <div className="space-y-6 max-w-4xl">
        <Alert variant="destructive">
          <AlertTitle>Access Restricted</AlertTitle>
          <AlertDescription>
            You lack authorization to access the Administrator Management registry. This section is restricted exclusively to Super Administrators.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const administrators = await AdministratorRepository.listAll();

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
            Access Control
          </span>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Administrators & Permissions
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage administrative personnel, role allocations, and security privileges (RBAC).
          </p>
        </div>

        {hasPermission(user.role, 'administrators:create') && <AdministratorManagement />}
      </div>

      {/* Role Capabilities Reference Callout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <RoleCard
          title="Super Administrator"
          description="Full system control, personnel provisioning, security & payment configuration."
        />
        <RoleCard
          title="Content Administrator"
          description="Editorial publications, essays, portfolio curation, and biography updates."
        />
        <RoleCard
          title="Store Administrator"
          description="Catalogue products, inventory, customer orders, and discounts."
        />
        <RoleCard
          title="Support Administrator"
          description="Customer enquiries, consultation requests, and order lookups."
        />
      </div>

      {/* Personnel Registry Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-primary" />
              <CardTitle className="text-base font-serif">Authorized Personnel Directory</CardTitle>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {administrators.length} Active {administrators.length === 1 ? 'Record' : 'Records'}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="pb-3 font-medium">Administrator</th>
                  <th className="pb-3 font-medium">Role</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Last Authenticated</th>
                  <th className="pb-3 font-medium">Provisioned On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {administrators.map((admin) => (
                  <tr key={admin.id} className="hover:bg-muted/30">
                    <td className="py-3 pr-4">
                      <div className="font-semibold text-foreground">{admin.fullName}</div>
                      <div className="font-mono text-[11px] text-muted-foreground">{admin.email}</div>
                    </td>
                    <td className="py-3 pr-4">
                      <Badge
                        variant={admin.role === 'SUPER_ADMIN' ? 'default' : 'outline'}
                        className="font-mono text-[11px]"
                      >
                        {ROLE_LABELS[admin.role as AdminRole] || admin.role}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {admin.status}
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                      {admin.lastLoginAt ? new Date(admin.lastLoginAt).toLocaleString() : 'Never'}
                    </td>
                    <td className="py-3 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                      {new Date(admin.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function RoleCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-1">
      <div className="flex items-center gap-1.5">
        <Shield className="h-3.5 w-3.5 text-primary" />
        <h4 className="font-serif text-xs font-semibold text-foreground">{title}</h4>
      </div>
      <p className="text-[11px] text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
