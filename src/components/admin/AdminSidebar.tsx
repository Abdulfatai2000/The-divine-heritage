'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Tags,
  Percent,
  Users,
  FileText,
  Briefcase,
  Award,
  PenTool,
  Calendar,
  Mail,
  Inbox,
  Shield,
  Settings,
  ArrowLeft,
  LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdminUser, canAccessAdminRoute, ROLE_LABELS } from '@/features/authentication';
import { SITE_CONFIG } from '@/lib/constants';

interface AdminSidebarProps {
  user?: AdminUser | null;
  onLogout?: () => void;
}

const ICON_MAP = {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Tags,
  Percent,
  Users,
  FileText,
  Briefcase,
  Award,
  PenTool,
  Calendar,
  Mail,
  Inbox,
  Shield,
  Settings,
};

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: 'LayoutDashboard' as const },
  { label: 'Administrators', href: '/admin/administrators', icon: 'Shield' as const },
  { label: 'System Settings', href: '/admin/settings', icon: 'Settings' as const },
  { label: 'Content CMS', href: '/admin/content', icon: 'FileText' as const },
  { label: 'Writing Archive', href: '/admin/writing', icon: 'PenTool' as const },
  { label: 'Portfolio', href: '/admin/portfolio', icon: 'Briefcase' as const },
  { label: 'Achievements', href: '/admin/achievements', icon: 'Award' as const },
  { label: 'Store Products', href: '/admin/products', icon: 'Package' as const },
  { label: 'Categories', href: '/admin/categories', icon: 'Tags' as const },
  { label: 'Orders & Sales', href: '/admin/orders', icon: 'ShoppingBag' as const },
  { label: 'Customer Enquiries', href: '/admin/enquiries', icon: 'Inbox' as const },
  { label: 'Newsletter', href: '/admin/newsletter', icon: 'Mail' as const },
];

export function AdminSidebar({ user, onLogout }: AdminSidebarProps) {
  const pathname = usePathname();

  // Filter accessible navigation items based on the user's role
  const visibleNavItems = NAV_ITEMS.filter((item) => {
    if (!user) return true;
    return canAccessAdminRoute(user.role, item.href);
  });

  return (
    <aside className="w-64 border-r border-border bg-heritage-navy-950 text-heritage-cream flex flex-col min-h-screen shrink-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-heritage-navy-800/80">
        <Link href="/admin/dashboard" className="block group">
          <span className="font-serif text-sm font-bold tracking-wider text-white uppercase group-hover:text-heritage-gold-400 transition-colors">
            {SITE_CONFIG.name}
          </span>
          <span className="block text-[10px] tracking-widest text-heritage-gold-400 uppercase font-semibold mt-0.5">
            Management Portal
          </span>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Admin Navigation">
        <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-heritage-navy-400">
          Executive Menu
        </div>
        {visibleNavItems.map((item) => {
          const Icon = ICON_MAP[item.icon] || LayoutDashboard;
          const isActive = pathname === item.href || (item.href !== '/admin/dashboard' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 text-xs font-medium rounded-md transition-all',
                isActive
                  ? 'bg-heritage-gold-500/15 text-heritage-gold-400 border-l-2 border-heritage-gold-400 font-semibold pl-2.5'
                  : 'text-heritage-navy-200 hover:text-white hover:bg-heritage-navy-900/60'
              )}
            >
              <Icon className={cn('h-4 w-4 shrink-0', isActive ? 'text-heritage-gold-400' : 'text-heritage-navy-400')} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Info & Footer Actions */}
      <div className="p-4 border-t border-heritage-navy-800/80 space-y-3 bg-heritage-navy-900/30">
        {user && (
          <div className="px-2 py-1.5 rounded bg-heritage-navy-900/60 border border-heritage-navy-800 text-xs">
            <p className="font-medium text-white truncate">{user.fullName}</p>
            <p className="text-[10px] text-heritage-gold-400 font-mono truncate">
              {ROLE_LABELS[user.role] || user.role}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[11px] text-heritage-navy-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3 w-3" />
            <span>Public Site</span>
          </Link>

          {onLogout && (
            <button
              onClick={onLogout}
              type="button"
              className="inline-flex items-center gap-1 text-[11px] text-red-400 hover:text-red-300 transition-colors"
            >
              <LogOut className="h-3 w-3" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
