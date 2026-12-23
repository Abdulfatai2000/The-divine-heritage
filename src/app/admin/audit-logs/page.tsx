import { getCurrentAdminUser } from '@/features/authentication/session';
import { hasPermission } from '@/features/authentication';
import { AuditLogRepository, AdministratorRepository } from '@/lib/database/repositories';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { AuditLogsManagementTable, AuditLogItem } from '@/components/admin/AuditLogsManagementTable';

export const metadata = {
  title: 'Security Audit Logs | The Divine Heritage',
};

export default async function AdminAuditLogsPage() {
  const user = await getCurrentAdminUser();

  if (!user || !hasPermission(user.role, 'audit_logs:read')) {
    return (
      <div className="space-y-6 max-w-4xl">
        <Alert variant="destructive">
          <AlertTitle>Access Restricted</AlertTitle>
          <AlertDescription>
            You lack authorization to access the Security Audit Logs registry.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const rawLogs = await AuditLogRepository.getRecentLogs(100);
  const administrators = await AdministratorRepository.listAll();
  const adminMap = new Map(administrators.map((a) => [a.id, a.email]));

  const enrichedLogs: AuditLogItem[] = rawLogs.map((log) => ({
    id: log.id,
    administratorId: log.administratorId,
    administratorEmail: log.administratorId ? adminMap.get(log.administratorId) : undefined,
    action: log.action,
    resource: log.resource,
    resourceId: log.resourceId,
    metadata: (log.metadata as Record<string, unknown>) || null,
    createdAt: log.createdAt,
  }));

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Page Header */}
      <div className="border-b border-border pb-6">
        <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
          Security & Traceability
        </span>
        <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
          Security Audit Logs & Activity Ledger
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Immutable event log of administrative authentications, role modifications, order transitions, and system changes.
        </p>
      </div>

      <AuditLogsManagementTable initialLogs={enrichedLogs} />
    </div>
  );
}
