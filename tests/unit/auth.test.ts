import { describe, it, expect } from 'vitest';
import {
  hashPassword,
  verifyPassword,
  hashToken,
  safeCompare,
  generateSecureToken,
} from '@/lib/security';
import {
  hasPermission,
  hasAnyPermission,
  canAccessAdminRoute,
  AdminRole,
} from '@/features/authentication/permissions';

describe('Cryptographic Security & Password Hashing', () => {
  it('hashes passwords using Argon2id and verifies successfully', async () => {
    const password = 'SuperSecretPassword2026!#';
    const hash = await hashPassword(password);

    expect(hash).toBeDefined();
    expect(hash).toContain('$argon2id$');

    const isValid = await verifyPassword(hash, password);
    expect(isValid).toBe(true);

    const isInvalid = await verifyPassword(hash, 'WrongPassword123');
    expect(isInvalid).toBe(false);
  });

  it('rejects empty or invalid inputs for hashing', async () => {
    await expect(hashPassword('')).rejects.toThrow();
  });

  it('generates high-entropy random tokens of specified length', () => {
    const token1 = generateSecureToken(32);
    const token2 = generateSecureToken(32);

    expect(token1).toHaveLength(64); // 32 bytes hex = 64 characters
    expect(token2).toHaveLength(64);
    expect(token1).not.toBe(token2);
  });

  it('hashes tokens deterministically with SHA-256', () => {
    const raw = 'test-token-value-12345';
    const hash1 = hashToken(raw);
    const hash2 = hashToken(raw);

    expect(hash1).toBe(hash2);
    expect(hash1).toHaveLength(64);
  });

  it('compares strings in constant time', () => {
    expect(safeCompare('secret_token_123', 'secret_token_123')).toBe(true);
    expect(safeCompare('secret_token_123', 'secret_token_456')).toBe(false);
    expect(safeCompare('short', 'longer_string')).toBe(false);
  });
});

describe('Role-Based Access Control (RBAC)', () => {
  it('grants full permissions to SUPER_ADMIN', () => {
    const role: AdminRole = 'SUPER_ADMIN';

    expect(hasPermission(role, 'administrators:read')).toBe(true);
    expect(hasPermission(role, 'administrators:create')).toBe(true);
    expect(hasPermission(role, 'settings:update')).toBe(true);
    expect(hasPermission(role, 'content:write')).toBe(true);
    expect(hasPermission(role, 'orders:read')).toBe(true);
  });

  it('restricts CONTENT_ADMIN from administrator management and system settings', () => {
    const role: AdminRole = 'CONTENT_ADMIN';

    expect(hasPermission(role, 'content:read')).toBe(true);
    expect(hasPermission(role, 'content:write')).toBe(true);
    expect(hasPermission(role, 'administrators:read')).toBe(false);
    expect(hasPermission(role, 'administrators:create')).toBe(false);
    expect(hasPermission(role, 'settings:update')).toBe(false);
    expect(hasPermission(role, 'orders:read')).toBe(false);
  });

  it('restricts STORE_ADMIN to store and order operations', () => {
    const role: AdminRole = 'STORE_ADMIN';

    expect(hasPermission(role, 'store:read')).toBe(true);
    expect(hasPermission(role, 'orders:read')).toBe(true);
    expect(hasPermission(role, 'administrators:read')).toBe(false);
    expect(hasPermission(role, 'settings:update')).toBe(false);
    expect(hasPermission(role, 'content:write')).toBe(false);
  });

  it('restricts SUPPORT_ADMIN to customer enquiries and order read-only', () => {
    const role: AdminRole = 'SUPPORT_ADMIN';

    expect(hasPermission(role, 'enquiries:read')).toBe(true);
    expect(hasPermission(role, 'enquiries:respond')).toBe(true);
    expect(hasPermission(role, 'orders:read')).toBe(true);
    expect(hasPermission(role, 'orders:update')).toBe(false);
    expect(hasPermission(role, 'administrators:read')).toBe(false);
    expect(hasPermission(role, 'settings:read')).toBe(false);
  });

  it('authorizes route access correctly according to role', () => {
    expect(canAccessAdminRoute('SUPER_ADMIN', '/admin/administrators')).toBe(true);
    expect(canAccessAdminRoute('CONTENT_ADMIN', '/admin/administrators')).toBe(false);
    expect(canAccessAdminRoute('STORE_ADMIN', '/admin/administrators')).toBe(false);

    expect(canAccessAdminRoute('CONTENT_ADMIN', '/admin/writing')).toBe(true);
    expect(canAccessAdminRoute('STORE_ADMIN', '/admin/writing')).toBe(false);

    expect(canAccessAdminRoute('STORE_ADMIN', '/admin/orders')).toBe(true);
    expect(canAccessAdminRoute('CONTENT_ADMIN', '/admin/orders')).toBe(false);

    // Common routes are open to all roles
    expect(canAccessAdminRoute('CONTENT_ADMIN', '/admin/dashboard')).toBe(true);
    expect(canAccessAdminRoute('SUPPORT_ADMIN', '/admin/dashboard')).toBe(true);
  });

  it('checks hasAnyPermission correctly', () => {
    expect(
      hasAnyPermission('CONTENT_ADMIN', ['administrators:read', 'content:read'])
    ).toBe(true);
    expect(
      hasAnyPermission('SUPPORT_ADMIN', ['administrators:read', 'settings:update'])
    ).toBe(false);
  });
});

