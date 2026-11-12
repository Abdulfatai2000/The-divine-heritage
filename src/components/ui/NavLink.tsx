'use client';

import React from 'react';
import Link, { LinkProps } from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export interface NavLinkProps extends LinkProps {
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
  exact?: boolean;
}

export function NavLink({
  href,
  children,
  className,
  activeClassName = 'text-primary font-semibold',
  exact = false,
  ...props
}: NavLinkProps) {
  const pathname = usePathname();
  const hrefString = typeof href === 'string' ? href : href.pathname || '';

  const isActive = exact
    ? pathname === hrefString
    : hrefString === '/'
      ? pathname === '/'
      : pathname.startsWith(hrefString);

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'text-xs tracking-wider uppercase transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm py-1',
        isActive ? activeClassName : 'text-muted-foreground',
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

