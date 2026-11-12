/**
 * Central Administrator Role-Based Access Control (RBAC) System
 * Enforces server-side permissions across administrative actions and routes.
 */

export type AdminRole = 'SUPER_ADMIN' | 'CONTENT_ADMIN' | 'STORE_ADMIN' | 'SUPPORT_ADMIN';

export type AdminPermission =
  | 'administrators:read'
  | 'administrators:create'
  | 'administrators:update'
  | 'administrators:delete'
  | 'settings:read'
  | 'settings:update'
  | 'content:read'
  | 'content:write'
  | 'content:publish'
  | 'store:read'
  | 'store:write'
  | 'orders:read'
  | 'orders:update'
  | 'enquiries:read'
  | 'enquiries:respond'
  | 'audit_logs:read';

/**
 * Static permissions matrix mapping roles to explicit permitted actions
 */
export const ROLE_PERMISSIONS: Record<AdminRole, readonly AdminPermission[]> = {
  SUPER_ADMIN: [
    'administrators:read',
    'administrators:create',
    'administrators:update',
    'administrators:delete',
    'settings:read',
    'settings:update',
    'content:read',
    'content:write',
    'content:publish',
    'store:read',
    'store:write',
    'orders:read',
    'orders:update',
    'enquiries:read',
    'enquiries:respond',
    'audit_logs:read',
  ],
  CONTENT_ADMIN: [
    'content:read',
    'content:write',
    'content:publish',
    'enquiries:read',
  ],
  STORE_ADMIN: [
    'store:read',
    'store:write',
    'orders:read',
    'orders:update',
    'enquiries:read',
  ],
  SUPPORT_ADMIN: [
    'enquiries:read',
    'enquiries:respond',
    'orders:read',
  ],
};

/**
 * Human-readable descriptions for each role
 */
export const ROLE_LABELS: Record<AdminRole, string> = {
  SUPER_ADMIN: 'Super Administrator',
  CONTENT_ADMIN: 'Content Administrator',
  STORE_ADMIN: 'Store Administrator',
  SUPPORT_ADMIN: 'Support Administrator',
};

/**
 * Route protection mapping
 */
const ROUTE_PERMISSIONS: { pattern: RegExp; requiredPermission: AdminPermission }[] = [
  { pattern: /^\/admin\/administrators/, requiredPermission: 'administrators:read' },
  { pattern: /^\/admin\/settings/, requiredPermission: 'settings:read' },
  { pattern: /^\/admin\/content/, requiredPermission: 'content:read' },
  { pattern: /^\/admin\/writing/, requiredPermission: 'content:read' },
  { pattern: /^\/admin\/portfolio/, requiredPermission: 'content:read' },
  { pattern: /^\/admin\/achievements/, requiredPermission: 'content:read' },
  { pattern: /^\/admin\/products/, requiredPermission: 'store:read' },
  { pattern: /^\/admin\/categories/, requiredPermission: 'store:read' },
  { pattern: /^\/admin\/discounts/, requiredPermission: 'store:read' },
  { pattern: /^\/admin\/orders/, requiredPermission: 'orders:read' },
  { pattern: /^\/admin\/enquiries/, requiredPermission: 'enquiries:read' },
];

/**
 * Checks whether a given role holds a specific permission
 */
export function hasPermission(role: AdminRole, permission: AdminPermission): boolean {
  const permissions = ROLE_PERMISSIONS[role];
  if (!permissions) return false;
  return permissions.includes(permission);
}

/**
 * Checks whether a given role holds at least one of the listed permissions
 */
export function hasAnyPermission(role: AdminRole, permissions: AdminPermission[]): boolean {
  return permissions.some((perm) => hasPermission(role, perm));
}

/**
 * Checks whether a given role is authorized to access a given admin route
 */
export function canAccessAdminRoute(role: AdminRole, pathname: string): boolean {
  // Common dashboard and base admin routes are accessible by any authenticated role
  if (
    pathname === '/admin' ||
    pathname === '/admin/dashboard' ||
    pathname.startsWith('/admin/login') ||
    pathname.startsWith('/admin/forgot-password') ||
    pathname.startsWith('/admin/reset-password')
  ) {
    return true;
  }

  for (const { pattern, requiredPermission } of ROUTE_PERMISSIONS) {
    if (pattern.test(pathname)) {
      return hasPermission(role, requiredPermission);
    }
  }

  // Default allow other non-restricted subpages if authenticated
  return true;
}

