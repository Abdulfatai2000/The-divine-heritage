import { headers } from 'next/headers';
import { getCurrentAdminUser } from '@/features/authentication/session';
import { isDatabaseConfigured } from '@/lib/database';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminTopNav } from '@/components/admin/AdminTopNav';

export const metadata = {
  title: 'Admin — The Divine Heritage',
  description: 'Administration for The Divine Heritage.',
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const pathname = headersList.get('x-pathname') || '';

  const isAuthEntryRoute =
    pathname.startsWith('/admin/login') ||
    pathname.startsWith('/admin/forgot-password') ||
    pathname.startsWith('/admin/reset-password');

  // Authentication entry routes render without sidebar/topnav chrome
  if (isAuthEntryRoute) {
    return (
      <div className="aurora min-h-screen text-ink-foreground">
        {children}
      </div>
    );
  }

  const user = await getCurrentAdminUser();
  const isDbConnected = isDatabaseConfigured();

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar user={user} />
      <div className="flex-1 flex flex-col overflow-x-hidden min-w-0">
        <AdminTopNav user={user} isDbConnected={isDbConnected} />
        <main className="aurora-light grid-overlay grid-overlay-light relative flex-1 overflow-y-auto p-6 sm:p-10"><div className="relative z-[2]">{children}</div></main>
      </div>
    </div>
  );
}
