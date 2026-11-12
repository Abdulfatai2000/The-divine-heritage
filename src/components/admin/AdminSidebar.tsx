import Link from 'next/link';
import { ADMIN_NAV_LINKS, SITE_CONFIG } from '@/lib/constants';

export function AdminSidebar() {
  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col min-h-screen">
      <div className="p-6 border-b border-border">
        <Link href="/admin/dashboard" className="block">
          <span className="font-serif text-sm font-bold tracking-wider text-foreground uppercase">
            {SITE_CONFIG.name}
          </span>
          <span className="block text-[10px] tracking-widest text-primary uppercase font-bold">
            Executive Portal
          </span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {ADMIN_NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center px-3 py-2 text-xs font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <Link
          href="/"
          className="block text-center text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          &larr; Return to Public Site
        </Link>
      </div>
    </aside>
  );
}
