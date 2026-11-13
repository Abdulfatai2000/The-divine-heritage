import Link from 'next/link';
import { getCurrentAdminUser } from '@/features/authentication/session';
import { ROLE_LABELS, hasPermission } from '@/features/authentication';
import { checkDatabaseHealth } from '@/lib/database';
import { AuditLogRepository, AdministratorRepository } from '@/lib/database/repositories';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Shield,
  Settings,
  FileText,
  ShoppingBag,
  Clock,
  Activity,
  Server,
  Lock,
} from 'lucide-react';

export const metadata = {
  title: 'Executive Dashboard | The Divine Heritage',
};

export default async function AdminDashboardPage() {
  const user = await getCurrentAdminUser();
  const dbHealth = await checkDatabaseHealth();
  const recentLogs = await AuditLogRepository.getRecentLogs(6);
  const adminCount = await AdministratorRepository.count();

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Welcome Banner */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
        <div>
          <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
            Executive Operations Center
          </span>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
            Welcome, {user?.fullName || 'Administrator'}
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Role:{' '}
            <span className="font-semibold text-foreground">
              {user ? ROLE_LABELS[user.role] : 'Unauthenticated'}
            </span>
            {user?.lastLoginAt && (
              <span className="ml-3 font-mono text-[11px] text-muted-foreground">
                Last authenticated: {new Date(user.lastLoginAt).toLocaleString()}
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {user && hasPermission(user.role, 'settings:update') && (
            <Link href="/admin/settings">
              <Button variant="outline" size="sm" className="gap-2">
                <Settings className="h-3.5 w-3.5" />
                <span>Settings</span>
              </Button>
            </Link>
          )}
          {user && hasPermission(user.role, 'administrators:read') && (
            <Link href="/admin/administrators">
              <Button variant="primary" size="sm" className="gap-2">
                <Shield className="h-3.5 w-3.5" />
                <span>Personnel</span>
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Metrics & Operational Readiness Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Settled Revenue
            </span>
            <CardTitle className="text-2xl font-bold font-serif text-primary">₦0.00</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            Awaiting Paystack store activation
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Customer Orders
            </span>
            <CardTitle className="text-2xl font-bold font-serif">0</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            Catalogue in preparation
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Authorized Personnel
            </span>
            <CardTitle className="text-2xl font-bold font-serif">{adminCount}</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            RBAC administrators configured
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              System Core
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <CardTitle className="text-xl font-bold font-serif text-emerald-600 dark:text-emerald-400">
                Online
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-0 text-xs text-muted-foreground">
            Phase 3 security active
          </CardContent>
        </Card>
      </div>

      {/* Middle Grid: Infrastructure Status & Quick Actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* System & Security Infrastructure */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-primary" />
              <CardTitle className="text-base font-serif">Infrastructure & Services</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3.5 text-xs">
            <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
              <span className="text-muted-foreground flex items-center gap-2">
                <DatabaseIcon className="h-3.5 w-3.5" />
                Relational Database
              </span>
              <div className="flex items-center gap-2">
                <Badge variant={dbHealth.configured ? 'success' : 'warning'} className="font-mono">
                  {dbHealth.configured ? 'Neon PostgreSQL' : 'Local Fallback'}
                </Badge>
                {dbHealth.latencyMs !== undefined && (
                  <span className="font-mono text-muted-foreground">({dbHealth.latencyMs}ms)</span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
              <span className="text-muted-foreground flex items-center gap-2">
                <Lock className="h-3.5 w-3.5" />
                Password Cryptography
              </span>
              <Badge variant="outline" className="font-mono text-primary">
                Argon2id (64MB / 3 iterations)
              </Badge>
            </div>

            <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
              <span className="text-muted-foreground flex items-center gap-2">
                <Shield className="h-3.5 w-3.5" />
                Access Control & Sessions
              </span>
              <span className="font-mono text-foreground">
                SHA-256 Tokens + HTTP-only Lax Cookies
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-muted-foreground flex items-center gap-2">
                <Activity className="h-3.5 w-3.5" />
                Brute Force Defense
              </span>
              <span className="font-mono text-foreground">
                5 Attempts Threshold &bull; 15m Lockout
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Role-Specific Quick Capabilities */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <CardTitle className="text-base font-serif">Quick Actions</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {user && hasPermission(user.role, 'administrators:read') && (
              <Link
                href="/admin/administrators"
                className="flex items-center justify-between p-3 rounded-lg border border-border bg-card/60 hover:bg-muted/60 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Shield className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                      Administrator Management
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Provision staff roles, manage permissions, view security statuses
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">&rarr;</span>
              </Link>
            )}

            {user && hasPermission(user.role, 'settings:read') && (
              <Link
                href="/admin/settings"
                className="flex items-center justify-between p-3 rounded-lg border border-border bg-card/60 hover:bg-muted/60 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Settings className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                      Security & Password Settings
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Update your administrator credentials and review system parameters
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">&rarr;</span>
              </Link>
            )}

            {user && hasPermission(user.role, 'content:read') && (
              <Link
                href="/admin/content"
                className="flex items-center justify-between p-3 rounded-lg border border-border bg-card/60 hover:bg-muted/60 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                      Editorial & Content Management
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Draft essays, curate portfolio entries, update biographical pillars
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">&rarr;</span>
              </Link>
            )}

            {user && hasPermission(user.role, 'store:read') && (
              <Link
                href="/admin/products"
                className="flex items-center justify-between p-3 rounded-lg border border-border bg-card/60 hover:bg-muted/60 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                      Store & Publications Catalogue
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Manage *Final Year Chronicles* inventory and digital editions
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">&rarr;</span>
              </Link>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Audit Log Activity Ledger */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <CardTitle className="text-base font-serif">Recent Audit Log Events</CardTitle>
            </div>
            <span className="text-[11px] font-mono text-muted-foreground">
              Immutable Security Ledger
            </span>
          </div>
        </CardHeader>
        <CardContent>
          {recentLogs.length === 0 ? (
            <p className="text-xs text-muted-foreground py-4 text-center">
              No audit events recorded yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="pb-2 font-medium">Timestamp</th>
                    <th className="pb-2 font-medium">Action</th>
                    <th className="pb-2 font-medium">Resource</th>
                    <th className="pb-2 font-medium">Resource ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {recentLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-muted/30">
                      <td className="py-2.5 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>
                      <td className="py-2.5 font-mono text-[11px] font-semibold text-foreground">
                        {log.action}
                      </td>
                      <td className="py-2.5 text-muted-foreground capitalize">{log.resource}</td>
                      <td className="py-2.5 font-mono text-[11px] text-muted-foreground">
                        {log.resourceId ? `${log.resourceId.slice(0, 8)}...` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function DatabaseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
    </svg>
  );
}
