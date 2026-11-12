import { cookies } from 'next/headers';
import { AuthService } from './services/auth-service';
import { AuthSession, AdminUser } from './types';

export const ADMIN_SESSION_COOKIE_NAME = 'tdh_admin_session';

/**
 * Retrieves and validates the current administrator session from the request cookie store.
 * Authoritative: verifies token hash against database / repository.
 */
export async function getCurrentAdminSession(): Promise<AuthSession | null> {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
    if (!sessionToken) return null;
    return await AuthService.validateSessionToken(sessionToken);
  } catch (error) {
    console.error('[Session Error]: Failed to read session cookie:', error);
    return null;
  }
}

/**
 * Convenience helper to return just the authenticated AdminUser.
 */
export async function getCurrentAdminUser(): Promise<AdminUser | null> {
  const session = await getCurrentAdminSession();
  return session ? session.user : null;
}

