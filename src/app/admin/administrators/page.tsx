import { getCurrentAdminUser } from '@/features/authentication/session';
import {
  hasPermission,
  ROLE_LABELS,
  AdminRole,
} from '@/features/authentication';
import { AdministratorRepository } from '@/lib/database/repositories';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { AdministratorManagement } from '@/components/admin/AdministratorManagement';
import { AdministratorDirectoryTable } from '@/components/admin/AdministratorDirectoryTable';
import { Shield, ShieldCheck } from 'lucide-react';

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
          <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
            Access Control & RBAC
          </span>
          <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Administrators & Role Security
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage administrative personnel, role allocations, account suspension, and granular system privileges.
          </p>
        </div>

        {hasPermission(user.role, 'administrators:create') && <AdministratorManagement />}
      </div>

      {/* Role Capabilities Reference Callouts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <RoleCard
          role="SUPER_ADMIN"
          title="Super Administrator"
          description="Full system control, personnel provisioning, security, system settings & payments."
        />
        <RoleCard
          role="ADMIN"
          title="Administrator"
          description="Operational management across store, editorial content, customers & fulfilment."
        />
        <RoleCard
          role="EDITOR"
          title="Editor (Content)"
          description="Manages literary works, essays, creative portfolio, achievements & legal policies."
        />
        <RoleCard
          role="ORDER_MANAGER"
          title="Order & Fulfilment"
          description="Processes store orders, courier waybills, dispatch queues & refund reviews."
        />
        <RoleCard
          role="SUPPORT"
          title="Support Specialist"
          description="Responds to ministerial enquiries, consultation requests & customer profiles."
        />
      </div>

      {/* Interactive Personnel Registry Table */}
      <AdministratorDirectoryTable
        initialAdministrators={administrators}
        currentUserId={user.id}
      />
    </div>
  );
}

function RoleCard({ role, title, description }: { role: string; title: string; description: string }) {
  return (
    <div className="rounded border border-border/80 bg-card p-3.5 space-y-1.5 hover:border-primary/40 transition-colors">
      <div className="flex items-center gap-1.5">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" />
        <h4 className="font-sans text-xs font-semibold text-foreground">{title}</h4>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
