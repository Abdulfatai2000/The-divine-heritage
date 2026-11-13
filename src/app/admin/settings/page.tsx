import { getCurrentAdminUser } from '@/features/authentication/session';
import { ROLE_LABELS, hasPermission } from '@/features/authentication';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ChangePasswordForm } from '@/components/admin/ChangePasswordForm';
import { isDatabaseConfigured } from '@/lib/database';
import { SITE_CONFIG } from '@/lib/constants';
import { env } from '@/lib/config/env';
import { Shield, Key, Sliders, Database, Mail, CreditCard } from 'lucide-react';

export const metadata = {
  title: 'Platform & Security Settings | The Divine Heritage',
};

export default async function AdminSettingsPage() {
  const user = await getCurrentAdminUser();
  const isSuperAdmin = user?.role === 'SUPER_ADMIN';
  const dbConnected = isDatabaseConfigured();

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Page Header */}
      <div className="border-b border-border pb-6">
        <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
          Configuration & Credentials
        </span>
        <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
          System & Security Settings
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage your administrator credentials, security parameters, and review platform infrastructure.
        </p>
      </div>

      {/* Account Profile Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            <CardTitle className="text-base font-serif">Administrator Profile</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3 space-y-1">
              <span className="text-muted-foreground">Full Name</span>
              <p className="font-semibold text-foreground text-sm">{user?.fullName || '—'}</p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3 space-y-1">
              <span className="text-muted-foreground">Email Address</span>
              <p className="font-mono text-foreground text-xs">{user?.email || '—'}</p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3 space-y-1">
              <span className="text-muted-foreground">Privilege Level</span>
              <div>
                <Badge variant="default" className="font-mono text-[11px] mt-0.5">
                  {user ? ROLE_LABELS[user.role] : '—'}
                </Badge>
              </div>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3 space-y-1">
              <span className="text-muted-foreground">Account Status</span>
              <p className="font-semibold text-emerald-600 dark:text-emerald-400 capitalize">
                {user?.status?.toLowerCase() || 'active'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security & Password Change */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Key className="h-4 w-4 text-primary" />
            <CardTitle className="text-base font-serif">Update Access Password</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground mb-6">
            Changing your password will update your credentials securely using Argon2id hashing and invalidate any existing sessions across other devices.
          </p>
          <ChangePasswordForm />
        </CardContent>
      </Card>

      {/* Super Administrator System Overview */}
      {isSuperAdmin && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="h-4 w-4 text-primary" />
                <CardTitle className="text-base font-serif">Platform Core Infrastructure</CardTitle>
              </div>
              <Badge variant="outline" className="text-[10px] font-mono">
                Super Admin Privilege
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="divide-y divide-border/60">
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-2.5">
                  <Database className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <span className="font-semibold text-foreground">Relational Database Engine</span>
                    <p className="text-[11px] text-muted-foreground">Neon Serverless PostgreSQL via Drizzle ORM</p>
                  </div>
                </div>
                <Badge variant={dbConnected ? 'success' : 'warning'} className="font-mono">
                  {dbConnected ? 'Neon Connected' : 'Local In-Memory Fallback'}
                </Badge>
              </div>

              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <span className="font-semibold text-foreground">Payment Processor Gateway</span>
                    <p className="text-[11px] text-muted-foreground">Paystack Checkout & Verification API (Phase 5)</p>
                  </div>
                </div>
                <Badge variant={Boolean(env.PAYSTACK_SECRET_KEY) ? 'success' : 'outline'} className="font-mono">
                  {Boolean(env.PAYSTACK_SECRET_KEY) ? 'Keys Configured' : 'Awaiting Live Keys'}
                </Badge>
              </div>

              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <span className="font-semibold text-foreground">Transactional Dispatch Gateway</span>
                    <p className="text-[11px] text-muted-foreground">Brevo APIv3 for Order Receipts & Recovery</p>
                  </div>
                </div>
                <Badge variant={Boolean(env.BREVO_API_KEY) ? 'success' : 'outline'} className="font-mono">
                  {Boolean(env.BREVO_API_KEY) ? 'Brevo Active' : 'Dev Simulation Mode'}
                </Badge>
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <span className="font-semibold text-foreground">Platform Identity</span>
                  <p className="text-[11px] text-muted-foreground">{SITE_CONFIG.name} &bull; {SITE_CONFIG.currency}</p>
                </div>
                <span className="font-mono text-muted-foreground">Production Target</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
