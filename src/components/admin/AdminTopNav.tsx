'use client';

import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { AdminUser, ROLE_LABELS } from '@/features/authentication';

interface AdminTopNavProps {
  user?: AdminUser | null;
  isDbConnected: boolean;
}

export function AdminTopNav({ user, isDbConnected }: AdminTopNavProps) {
  const router = useRouter();

  async function handleLogout() {
    try {
      await fetch('/api/v1/admin/auth/logout', { method: 'POST' });
    } catch (e) {
      console.error('Logout error:', e);
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  }

  return (
    <header className="sticky top-0 z-30 flex min-h-[72px] items-center justify-between gap-4 border-b border-primary/15 bg-card/85 px-6 py-3 backdrop-blur-xl sm:px-8">
      <div className="flex items-center gap-3">
        <span className="font-display font-bold text-xl">
          The <span className="text-gradient-dark">office</span>
        </span>
        <Badge
          variant={isDbConnected ? 'success' : 'warning'}
          
        >
          {isDbConnected ? 'Database connected' : 'Preview data'}
        </Badge>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="font-display font-bold text-base leading-tight">{user.fullName}</p>
              <p className="font-sans text-[0.62rem] font-bold uppercase tracking-[0.2em] text-brass">
                {ROLE_LABELS[user.role] || user.role}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="clip-tag inline-flex min-h-[44px] items-center gap-2 border border-border bg-card px-4 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted-foreground transition duration-300 hover:border-destructive/40 hover:text-destructive"
              title="Sign Out of Administrator Session"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign out</span>
            </button>
          </div>
        ) : (
          <span className="font-medium text-muted-foreground">Not signed in</span>
        )}
      </div>
    </header>
  );
}

