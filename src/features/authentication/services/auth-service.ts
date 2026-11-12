import { AdminUser, AuthSession } from '../types';

/**
 * Authentication service contract for administrator sessions.
 * Real DB verification will execute once PostgreSQL provider is connected.
 */
export class AuthService {
  static async validateSessionToken(token: string): Promise<AuthSession | null> {
    if (!token) return null;
    // TODO: Verify token against admin_sessions in database
    return null;
  }

  static async authenticateAdmin(
    email: string,
    _passwordHash: string
  ): Promise<AdminUser | null> {
    if (!email) return null;
    // TODO: Look up administrator by email and compare password hash
    return null;
  }
}
