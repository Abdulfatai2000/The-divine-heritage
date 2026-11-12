import { AdminSidebar } from '@/components/admin/AdminSidebar';

export const metadata = {
  title: 'Admin Back-Office | The Divine Heritage',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-x-hidden">
        <header className="h-16 border-b border-border bg-card/50 flex items-center justify-between px-8">
          <span className="font-serif text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Management Portal
          </span>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">Admin Session</span>
          </div>
        </header>
        <main className="flex-1 p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
