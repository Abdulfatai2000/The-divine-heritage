import { headers } from 'next/headers';
import { getCurrentAdminUser } from '@/features/authentication/session';
import { isDatabaseConfigured } from '@/lib/database';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminTopNav } from '@/components/admin/AdminTopNav';

export const metadata = {
  title: 'Admin Back-Office | The Divine Heritage',
  description: 'Executive management portal and operations console for The Divine Heritage.',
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
      <div className="min-h-screen bg-heritage-navy-950 text-heritage-cream flex flex-col justify-center">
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
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
