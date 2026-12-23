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
    <aside className="aurora grid-overlay relative flex min-h-screen w-64 shrink-0 select-none flex-col border-r border-gold/30 text-ink-foreground">
      {/* Brand Header */}
      <div className="relative z-[2] border-b border-ink-foreground/15 p-6">
        <Link href="/admin/dashboard" className="group flex items-center gap-4">
          <span aria-hidden="true" className="clip-tag flex h-11 w-11 shrink-0 items-center justify-center bg-gradient-to-br from-primary to-gold font-display text-sm font-bold tracking-[0.14em] text-white shadow-glow">
            DH
          </span>
          <span>
            <span className="block font-display font-bold text-xl leading-tight transition duration-300 group-hover:text-gold-soft">
              The Divine <span className="text-gradient">Heritage</span>
            </span>
            <span className="mt-1 block font-sans text-[0.62rem] font-bold uppercase tracking-[0.26em] text-gold">
              Admin portal
            </span>
          </span>
        </Link>
      </div>

      {/* Navigation Groups */}
      <nav className="relative z-[2] flex-1 space-y-5 overflow-y-auto p-4" aria-label="Admin navigation">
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
                className="flex w-full items-center justify-between px-3 py-2 font-sans text-[0.65rem] font-bold uppercase tracking-[0.24em] text-ink-foreground/50 transition duration-300 hover:text-gold-soft"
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
                          'clip-tag flex min-h-[44px] items-center justify-between border-l-2 px-3 py-2.5 text-[0.82rem] font-semibold transition duration-300',
                          isActive
                            ? 'border-gold bg-gradient-to-r from-primary/70 to-gold/25 font-bold text-white shadow-glow'
                            : 'border-transparent text-ink-foreground/72 hover:translate-x-1 hover:bg-white/8 hover:text-ink-foreground'
                        )}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <Icon className={cn('h-4 w-4 shrink-0', isActive ? 'text-gold' : 'text-ink-foreground/45')} strokeWidth={1.5} aria-hidden="true" />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className="border border-gold/40 px-1.5 py-0.5 font-sans text-[0.62rem] font-bold uppercase tracking-[0.14em] text-gold-soft">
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
      <div className="relative z-[2] space-y-4 border-t border-ink-foreground/15 p-5">
        {user ? (
          <div className="glass clip-tag px-4 py-3 text-sm">
            <p className="truncate font-display font-bold text-base">{user.fullName}</p>
            <p className="mt-0.5 truncate font-sans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold">
              {ROLE_LABELS[user.role] || user.role}
            </p>
          </div>
        ) : (
          <div className="glass clip-tag px-4 py-3 text-sm">
            <p className="truncate font-display font-bold text-base">Administrator Session</p>
            <p className="mt-0.5 truncate font-sans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold">Preview Mode</p>
          </div>
        )}

        <div className="flex items-center justify-between pt-1 text-xs">
          <Link
            href="/"
            target="_blank"
            className="inline-flex min-h-[44px] items-center gap-2 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ink-foreground/60 transition duration-300 hover:text-gold-soft"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View site
          </Link>

          <form action="/api/v1/admin/auth/logout" method="POST">
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center gap-2 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ink-foreground/60 transition duration-300 hover:text-destructive"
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
