'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  BookOpen,
  ShoppingBag,
  CreditCard,
  RefreshCcw,
  Percent,
  FileText,
  Home,
  UserCheck,
  Briefcase,
  Award,
  PenTool,
  ShieldAlert,
  Calendar,
  Users,
  Inbox,
  Mail,
  Download,
  Truck,
  MapPin,
  Shield,
  ListChecks,
  Settings,
  ChevronDown,
  ChevronRight,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdminUser, canAccessAdminRoute, ROLE_LABELS } from '@/features/authentication';
import { SITE_CONFIG } from '@/lib/constants';

interface AdminSidebarProps {
  user?: AdminUser | null;
  onLogout?: () => void;
}

interface NavSection {
  title: string;
  items: {
    label: string;
    href: string;
    icon: React.ElementType;
    badge?: string;
  }[];
}

const SECTIONS: NavSection[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'Store Management',
    items: [
      { label: 'Products & Store', href: '/admin/products', icon: Package },
      { label: 'Books Catalogue', href: '/admin/books', icon: BookOpen },
      { label: 'Orders & Sales', href: '/admin/orders', icon: ShoppingBag },
      { label: 'Payments Ledger', href: '/admin/payments', icon: CreditCard },
      { label: 'Refund Requests', href: '/admin/refunds', icon: RefreshCcw },
      { label: 'Discounts & Codes', href: '/admin/discounts', icon: Percent },
    ],
  },
  {
    title: 'Website Management',
    items: [
      { label: 'CMS Overview', href: '/admin/content', icon: FileText },
      { label: 'Homepage Editor', href: '/admin/content/homepage', icon: Home },
      { label: 'About & Story', href: '/admin/content/about', icon: UserCheck },
      { label: 'Portfolio Works', href: '/admin/content/portfolio', icon: Briefcase },
      { label: 'Achievements', href: '/admin/content/achievements', icon: Award },
      { label: 'Writing Archive', href: '/admin/content/writing', icon: PenTool },
      { label: 'Legal Policies', href: '/admin/content/policies', icon: ShieldAlert },
      { label: 'Programmes (Staging)', href: '/admin/content/programmes', icon: Calendar, badge: 'Internal' },
    ],
  },
  {
    title: 'Customers & Comms',
    items: [
      { label: 'Customer Directory', href: '/admin/customers', icon: Users },
      { label: 'Inquiries & Desk', href: '/admin/enquiries', icon: Inbox },
      { label: 'Newsletter & Audience', href: '/admin/newsletter', icon: Mail },
    ],
  },
  {
    title: 'Operations',
    items: [
      { label: 'Digital Delivery', href: '/admin/digital-delivery', icon: Download },
      { label: 'Order Fulfilment', href: '/admin/fulfilment', icon: Truck },
      { label: 'Shipping Zones', href: '/admin/shipping', icon: MapPin },
    ],
  },
  {
    title: 'Administration',
    items: [
      { label: 'Administrators & RBAC', href: '/admin/administrators', icon: Shield },
      { label: 'Audit Trail Logs', href: '/admin/audit-logs', icon: ListChecks },
      { label: 'Platform Settings', href: '/admin/settings', icon: Settings },
    ],
  },
];

export function AdminSidebar({ user, onLogout }: AdminSidebarProps) {
  const pathname = usePathname();
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (title: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <aside className="w-64 border-r border-heritage-navy-800 bg-[#0B1321] text-heritage-cream flex flex-col min-h-screen shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-heritage-navy-800/80 bg-[#080E1A]">
        <Link href="/admin/dashboard" className="block group">
          <div className="flex items-center justify-between">
            <span className="font-serif text-sm font-bold tracking-wider text-white uppercase group-hover:text-gold transition-colors">
              The Divine <span className="text-gold italic">Heritage</span>
            </span>
          </div>
          <span className="block text-[10px] tracking-widest text-gold uppercase font-mono mt-1">
            Executive Portal
          </span>
        </Link>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 p-3 space-y-4 overflow-y-auto" aria-label="Admin Navigation">
        {SECTIONS.map((section) => {
          // Filter items based on user role
          const allowedItems = section.items.filter((item) => {
            if (!user) return true;
            return canAccessAdminRoute(user.role, item.href);
          });

          if (allowedItems.length === 0) return null;

          const isCollapsed = collapsedSections[section.title] || false;

          return (
            <div key={section.title} className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection(section.title)}
                className="w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground hover:text-white transition-colors"
              >
                <span>{section.title}</span>
                {isCollapsed ? (
                  <ChevronRight className="h-3 w-3 text-muted-foreground/70" />
                ) : (
                  <ChevronDown className="h-3 w-3 text-muted-foreground/70" />
                )}
              </button>

              {!isCollapsed && (
                <div className="space-y-0.5 pt-0.5">
                  {allowedItems.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      pathname === item.href ||
                      (item.href !== '/admin/dashboard' && pathname.startsWith(item.href));

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          'flex items-center justify-between px-3 py-2 text-xs font-medium rounded-sm transition-all',
                          isActive
                            ? 'bg-gold/15 text-gold border-l-2 border-gold font-semibold pl-2.5'
                            : 'text-neutral-300 hover:text-white hover:bg-white/5'
                        )}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <Icon className={cn('h-4 w-4 shrink-0', isActive ? 'text-gold' : 'text-neutral-400')} />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User Session & Public Link Footer */}
      <div className="p-4 border-t border-heritage-navy-800/80 space-y-3 bg-[#080E1A]">
        {user ? (
          <div className="px-3 py-2 rounded bg-white/5 border border-white/10 text-xs">
            <p className="font-medium text-white truncate">{user.fullName}</p>
            <p className="font-mono text-[10px] text-gold truncate mt-0.5">
              {ROLE_LABELS[user.role] || user.role}
            </p>
          </div>
        ) : (
          <div className="px-3 py-2 rounded bg-white/5 border border-white/10 text-xs">
            <p className="font-medium text-white truncate">Administrator Session</p>
            <p className="font-mono text-[10px] text-gold truncate mt-0.5">Preview Mode</p>
          </div>
        )}

        <div className="flex items-center justify-between pt-1 text-xs">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-gold transition-colors text-[11px]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Live Website
          </Link>

          <form action="/api/v1/admin/auth/logout" method="POST">
            <button
              type="submit"
              className="inline-flex items-center gap-1 text-neutral-400 hover:text-destructive transition-colors text-[11px]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
