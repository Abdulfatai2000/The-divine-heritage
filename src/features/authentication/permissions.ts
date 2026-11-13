/**
 * Central Administrator Role-Based Access Control (RBAC) System
 * Enforces server-side permissions across administrative actions and routes.
 */

export type AdminRole =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'EDITOR'
  | 'ORDER_MANAGER'
  | 'SUPPORT'
  | 'CONTENT_ADMIN'
  | 'STORE_ADMIN'
  | 'SUPPORT_ADMIN';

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
  | 'books:read'
  | 'books:write'
  | 'orders:read'
  | 'orders:update'
  | 'payments:read'
  | 'refunds:manage'
  | 'customers:read'
  | 'enquiries:read'
  | 'enquiries:respond'
  | 'newsletter:manage'
  | 'operations:fulfilment'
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
    'books:read',
    'books:write',
    'orders:read',
    'orders:update',
    'payments:read',
    'refunds:manage',
    'customers:read',
    'enquiries:read',
    'enquiries:respond',
    'newsletter:manage',
    'operations:fulfilment',
    'audit_logs:read',
  ],
  ADMIN: [
    'settings:read',
    'content:read',
    'content:write',
    'content:publish',
    'store:read',
    'store:write',
    'books:read',
    'books:write',
    'orders:read',
    'orders:update',
    'payments:read',
    'refunds:manage',
    'customers:read',
    'enquiries:read',
    'enquiries:respond',
    'newsletter:manage',
    'operations:fulfilment',
    'audit_logs:read',
  ],
  EDITOR: [
    'content:read',
    'content:write',
    'content:publish',
    'books:read',
    'enquiries:read',
  ],
  ORDER_MANAGER: [
    'store:read',
    'store:write',
    'books:read',
    'orders:read',
    'orders:update',
    'payments:read',
    'refunds:manage',
    'customers:read',
    'operations:fulfilment',
  ],
  SUPPORT: [
    'orders:read',
    'customers:read',
    'enquiries:read',
    'enquiries:respond',
  ],
  // Legacy Aliases
  CONTENT_ADMIN: [
    'content:read',
    'content:write',
    'content:publish',
    'books:read',
    'enquiries:read',
  ],
  STORE_ADMIN: [
    'store:read',
    'store:write',
    'books:read',
    'orders:read',
    'orders:update',
    'payments:read',
    'operations:fulfilment',
  ],
  SUPPORT_ADMIN: [
    'enquiries:read',
    'enquiries:respond',
    'orders:read',
    'customers:read',
  ],
};

/**
 * Human-readable descriptions for each role
 */
export const ROLE_LABELS: Record<AdminRole, string> = {
  SUPER_ADMIN: 'Super Administrator',
  ADMIN: 'Administrator',
  EDITOR: 'Editor (Content)',
  ORDER_MANAGER: 'Order & Fulfilment Manager',
  SUPPORT: 'Support Specialist',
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
  { pattern: /^\/admin\/books/, requiredPermission: 'books:read' },
  { pattern: /^\/admin\/categories/, requiredPermission: 'store:read' },
  { pattern: /^\/admin\/discounts/, requiredPermission: 'store:read' },
  { pattern: /^\/admin\/orders/, requiredPermission: 'orders:read' },
  { pattern: /^\/admin\/payments/, requiredPermission: 'payments:read' },
  { pattern: /^\/admin\/refunds/, requiredPermission: 'refunds:manage' },
  { pattern: /^\/admin\/customers/, requiredPermission: 'customers:read' },
  { pattern: /^\/admin\/enquiries/, requiredPermission: 'enquiries:read' },
  { pattern: /^\/admin\/newsletter/, requiredPermission: 'newsletter:manage' },
  { pattern: /^\/admin\/digital-delivery/, requiredPermission: 'operations:fulfilment' },
  { pattern: /^\/admin\/fulfilment/, requiredPermission: 'operations:fulfilment' },
  { pattern: /^\/admin\/shipping/, requiredPermission: 'operations:fulfilment' },
  { pattern: /^\/admin\/audit-logs/, requiredPermission: 'audit_logs:read' },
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

  return true;
}
