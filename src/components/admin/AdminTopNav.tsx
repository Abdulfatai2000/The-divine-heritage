'use client';

import { useRouter } from 'next/navigation';
import { LogOut, UserCheck } from 'lucide-react';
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
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-sm flex items-center justify-between px-6 sm:px-8">
      <div className="flex items-center gap-3">
        <span className="font-serif text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Administrative Console
        </span>
        <Badge
          variant={isDbConnected ? 'success' : 'warning'}
          className="text-[10px] uppercase font-mono"
        >
          {isDbConnected ? 'Neon DB Online' : 'Local Fallback'}
        </Badge>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs">
              <UserCheck className="h-3.5 w-3.5 text-primary" />
              <span className="font-medium text-foreground">{user.fullName}</span>
              <span className="text-[10px] text-muted-foreground font-mono">
                ({ROLE_LABELS[user.role] || user.role})
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors"
              title="Sign Out of Administrator Session"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground font-mono">Session Inactive</span>
        )}
      </div>
    </header>
  );
}

