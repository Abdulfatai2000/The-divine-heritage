import {
  hashPassword,
  verifyPassword,
  hashToken,
  generateSecureToken,
} from '@/lib/security';
import {
  AdministratorRepository,
  SessionRepository,
  PasswordResetRepository,
  AuditLogRepository,
} from '@/lib/database/repositories';
import {
  AdminRole,
  AdminUser,
  AuthSession,
  LoginResult,
  PasswordResetRequestResult,
  PasswordResetExecutionResult,
} from '../types';
import { sendPasswordResetEmail } from '@/lib/email';
import { env } from '@/lib/config/env';

export class AuthService {
  /**
   * Generates a development bypass session for local preview before backend connection.
   */
  static async createDevBypassSession(
    emailInput: string = 'admin@thedivineheritage.com'
  ): Promise<LoginResult> {
    const email = emailInput?.toLowerCase().trim() || 'admin@thedivineheritage.com';
    let admin = await AdministratorRepository.findByEmail(email);

    if (!admin) {
      const allAdmins = await AdministratorRepository.listAll();
      admin = allAdmins[0] || null;
    }

    if (!admin) {
      try {
        admin = await AdministratorRepository.create({
          fullName: 'Super Administrator',
          email,
          passwordHash: 'bypass_hash',
          role: 'SUPER_ADMIN',
          status: 'ACTIVE',
        });
      } catch {
        const allAdmins = await AdministratorRepository.listAll();
        admin = allAdmins[0] || null;
      }
    }

    if (!admin) {
      return { success: false, error: 'Could not create administrator session.' };
    }

    const sessionDurationSeconds = env.AUTH_SESSION_MAX_AGE || 86400 * 7;
    const expiresAt = new Date(Date.now() + sessionDurationSeconds * 1000);
    const rawSessionToken = generateSecureToken(32);
    const sessionTokenHash = hashToken(rawSessionToken);

    await SessionRepository.createSession(admin.id, sessionTokenHash, expiresAt);

    const user: AdminUser = {
      id: admin.id,
      email: admin.email,
      fullName: admin.fullName,
      role: admin.role as AdminRole,
      status: admin.status,
      lastLoginAt: admin.lastLoginAt,
    };

    return {
      success: true,
      user,
      sessionToken: rawSessionToken,
    };
  }

  /**
   * Authenticate an administrator using email and password with brute-force lockout protection.
   */
  static async login(
    emailInput: string,
    passwordInput: string
  ): Promise<LoginResult> {
    const email = emailInput?.toLowerCase().trim();

    // In local development before backend DB is connected, allow ANY credentials to authenticate
    if (process.env.NODE_ENV !== 'test' && !process.env.DATABASE_URL) {
      return await AuthService.createDevBypassSession(email || 'admin@thedivineheritage.com');
    }

    if (!email || !passwordInput) {
      return { success: false, error: 'Email and password are required.' };
    }

    const admin = await AdministratorRepository.findByEmail(email);

    // If administrator does not exist, return generic error to prevent user enumeration
    if (!admin) {
      await AuditLogRepository.createLog({
        action: 'AUTH_LOGIN_FAILED',
        resource: 'administrators',
        resourceId: null,
        metadata: { email, reason: 'account_not_found' },
      });
      return { success: false, error: 'Invalid email or password.' };
    }

    // Check account lockout
    const now = new Date();
    if (admin.lockedUntil && new Date(admin.lockedUntil) > now) {
      const remainingMinutes = Math.ceil(
        (new Date(admin.lockedUntil).getTime() - now.getTime()) / (60 * 1000)
      );
      await AuditLogRepository.createLog({
        administratorId: admin.id,
        action: 'AUTH_LOGIN_BLOCKED_LOCKED',
        resource: 'administrators',
        resourceId: admin.id,
        metadata: { remainingMinutes },
      });
      return {
        success: false,
        isLocked: true,
        error: `Account is temporarily locked due to excessive failed attempts. Please retry in ${remainingMinutes} minute(s).`,
      };
    }

    // Check account status
    if (admin.status !== 'ACTIVE') {
      await AuditLogRepository.createLog({
        administratorId: admin.id,
        action: 'AUTH_LOGIN_BLOCKED_INACTIVE',
        resource: 'administrators',
        resourceId: admin.id,
        metadata: { status: admin.status },
      });
      return {
        success: false,
        error: 'Your administrator account is suspended or inactive. Please contact the Super Administrator.',
      };
    }

    // Verify password hash with Argon2id
    const isPasswordValid = await verifyPassword(admin.passwordHash, passwordInput);

    if (!isPasswordValid) {
      const { failedAttempts, isLocked } = await AdministratorRepository.recordFailedLogin(
        admin.id,
        5, // Lock after 5 failed attempts
        15 // Lock for 15 minutes
      );

      await AuditLogRepository.createLog({
        administratorId: admin.id,
        action: isLocked ? 'AUTH_ACCOUNT_LOCKED' : 'AUTH_LOGIN_FAILED',
        resource: 'administrators',
        resourceId: admin.id,
        metadata: { failedAttempts, isLocked },
      });

      if (isLocked) {
        return {
          success: false,
          isLocked: true,
          error: 'Account has been locked for 15 minutes due to 5 consecutive failed login attempts.',
        };
      }

      return { success: false, error: 'Invalid email or password.' };
    }

    // Password verified! Generate session token
    const rawSessionToken = generateSecureToken(32);
    const tokenHash = hashToken(rawSessionToken);
    const sessionMaxAgeSeconds = env.AUTH_SESSION_MAX_AGE || 86400 * 7;
    const expiresAt = new Date(Date.now() + sessionMaxAgeSeconds * 1000);

    // Persist session to database (raw token is never saved)
    await SessionRepository.createSession(admin.id, tokenHash, expiresAt);

    // Update administrator status & audit
    await AdministratorRepository.recordSuccessfulLogin(admin.id);
    await AuditLogRepository.createLog({
      administratorId: admin.id,
      action: 'AUTH_LOGIN_SUCCESS',
      resource: 'administrators',
      resourceId: admin.id,
      metadata: { role: admin.role },
    });

    const user: AdminUser = {
      id: admin.id,
      email: admin.email,
      fullName: admin.fullName,
      role: admin.role as AdminRole,
      status: admin.status,
      lastLoginAt: new Date(),
    };

    return {
      success: true,
      user,
      sessionToken: rawSessionToken,
    };
  }

  /**
   * Authoritatively validate an administrator session from a raw token.
   * Returns null if token is missing, expired, invalid, or belongs to a suspended admin.
   */
  static async validateSessionToken(rawToken: string): Promise<AuthSession | null> {
    if (!rawToken || typeof rawToken !== 'string') {
      return null;
    }

    const tokenHash = hashToken(rawToken);
    const result = await SessionRepository.findSessionByTokenHash(tokenHash);

    if (!result) {
      return null;
    }

    const { session, administrator } = result;

    const user: AdminUser = {
      id: administrator.id,
      email: administrator.email,
      fullName: administrator.fullName,
      role: administrator.role as AdminRole,
      status: administrator.status,
      lastLoginAt: administrator.lastLoginAt ? new Date(administrator.lastLoginAt) : null,
    };

    return {
      user,
      expiresAt: new Date(session.expiresAt),
      sessionToken: rawToken,
    };
  }

  /**
   * Log out an administrator and invalidate their session.
   */
  static async logout(rawToken: string): Promise<boolean> {
    if (!rawToken) return false;

    const tokenHash = hashToken(rawToken);
    const sessionResult = await SessionRepository.findSessionByTokenHash(tokenHash);

    const deleted = await SessionRepository.deleteSessionByTokenHash(tokenHash);

    if (sessionResult) {
      await AuditLogRepository.createLog({
        administratorId: sessionResult.administrator.id,
        action: 'AUTH_LOGOUT',
        resource: 'sessions',
        resourceId: sessionResult.session.id,
      });
    }

    return deleted;
  }

  /**
   * Request a password reset for an administrator email address.
   */
  static async requestPasswordReset(
    emailInput: string
  ): Promise<PasswordResetRequestResult> {
    const email = emailInput?.toLowerCase().trim();
    const genericResponse: PasswordResetRequestResult = {
      success: true,
      message:
        'If an active administrator account exists for this address, password reset instructions have been dispatched.',
    };

    if (!email) {
      return { success: false, message: 'Please provide a valid administrator email.' };
    }

    const admin = await AdministratorRepository.findByEmail(email);
    if (!admin || admin.status !== 'ACTIVE') {
      // Prevent user enumeration
      return genericResponse;
    }

    // Generate single-use reset token (1 hour lifespan)
    const rawResetToken = generateSecureToken(32);
    const tokenHash = hashToken(rawResetToken);
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await PasswordResetRepository.createResetToken(admin.id, tokenHash, expiresAt);

    await AuditLogRepository.createLog({
      administratorId: admin.id,
      action: 'AUTH_PASSWORD_RESET_REQUESTED',
      resource: 'administrators',
      resourceId: admin.id,
    });

    const resetUrl = `${env.NEXT_PUBLIC_APP_URL}/admin/reset-password?token=${rawResetToken}`;

    await sendPasswordResetEmail(admin.email, resetUrl);

    return {
      ...genericResponse,
      debugToken: env.NODE_ENV !== 'production' ? rawResetToken : undefined,
    };
  }

  /**
   * Execute a password reset using a single-use token.
   */
  static async resetPassword(
    rawToken: string,
    newPassword: string
  ): Promise<PasswordResetExecutionResult> {
    if (!rawToken) {
      return { success: false, message: 'A valid password reset token is required.', error: 'A valid password reset token is required.' };
    }

    if (!newPassword || newPassword.length < 10) {
      return {
        success: false,
        message: 'Password must be at least 10 characters in length.',
        error: 'Password must be at least 10 characters in length.',
      };
    }

    const tokenHash = hashToken(rawToken);
    const tokenRecord = await PasswordResetRepository.findValidToken(tokenHash);

    if (!tokenRecord) {
      return {
        success: false,
        message: 'Invalid, expired, or previously consumed password reset link.',
        error: 'Invalid, expired, or previously consumed password reset link.',
      };
    }

    const { resetToken, administrator } = tokenRecord;

    // Hash new password using Argon2id
    const newPasswordHash = await hashPassword(newPassword);

    // Update administrator's password and reset failed counters
    await AdministratorRepository.update(administrator.id, {
      passwordHash: newPasswordHash,
      failedLoginAttempts: 0,
      lockedUntil: null,
    });

    // Mark token as consumed
    await PasswordResetRepository.markTokenUsed(resetToken.id);

    // Invalidate all existing sessions to enforce re-login
    await SessionRepository.deleteAllSessionsForAdmin(administrator.id);

    // Record audit event
    await AuditLogRepository.createLog({
      administratorId: administrator.id,
      action: 'AUTH_PASSWORD_RESET_COMPLETED',
      resource: 'administrators',
      resourceId: administrator.id,
    });

    return {
      success: true,
      message: 'Password has been successfully updated. Please authenticate with your new credentials.',
    };
  }

  /**
   * Change password for an authenticated administrator.
   */
  static async changePassword(
    administratorId: string,
    currentPasswordInput: string,
    newPasswordInput: string
  ): Promise<{ success: boolean; error?: string }> {
    const admin = await AdministratorRepository.findById(administratorId);
    if (!admin) {
      return { success: false, error: 'Administrator not found.' };
    }

    const isValidCurrent = await verifyPassword(admin.passwordHash, currentPasswordInput);
    if (!isValidCurrent) {
      return { success: false, error: 'Current password is incorrect.' };
    }

    if (!newPasswordInput || newPasswordInput.length < 10) {
      return {
        success: false,
        error: 'New password must be at least 10 characters in length.',
      };
    }

    const newPasswordHash = await hashPassword(newPasswordInput);
    await AdministratorRepository.update(administratorId, {
      passwordHash: newPasswordHash,
    });

    await AuditLogRepository.createLog({
      administratorId,
      action: 'AUTH_PASSWORD_CHANGED',
      resource: 'administrators',
      resourceId: administratorId,
    });

    return { success: true };
  }
}
