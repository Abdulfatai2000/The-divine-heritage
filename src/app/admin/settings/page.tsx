import { getCurrentAdminUser } from '@/features/authentication/session';
import { isDatabaseConfigured } from '@/lib/database';
import { env } from '@/lib/config/env';
import { SettingsTabsView } from '@/components/admin/SettingsTabsView';

export const metadata = {
  title: 'Platform & Security Settings | The Divine Heritage',
};

export default async function AdminSettingsPage() {
  const user = await getCurrentAdminUser();

  if (!user) {
    return null;
  }

  const dbConnected = isDatabaseConfigured();
  const hasPaystackKey = Boolean(env.PAYSTACK_SECRET_KEY);
  const hasBrevoKey = Boolean(env.BREVO_API_KEY);

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Page Header */}
      <div className="border-b border-border pb-6">
        <span className="font-sans text-xs font-semibold tracking-brand text-primary uppercase">
          Configuration & Governance
        </span>
        <h1 className="font-display font-bold text-2xl font-bold tracking-tight text-foreground sm:text-3xl mt-1">
          Platform & Security Settings
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage your credentials, store configuration, service integrations, and security policies.
        </p>
      </div>

      <SettingsTabsView
        user={{
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          status: user.status,
        }}
        initialDbConnected={dbConnected}
        hasPaystackKey={hasPaystackKey}
        hasBrevoKey={hasBrevoKey}
      />
    </div>
  );
}
