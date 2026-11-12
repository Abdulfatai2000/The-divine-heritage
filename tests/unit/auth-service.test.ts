import { describe, it, expect, beforeEach } from 'vitest';
import { AuthService } from '@/features/authentication/services/auth-service';
import {
  AdministratorRepository,
  SessionRepository,
  PasswordResetRepository,
  AuditLogRepository,
} from '@/lib/database/repositories';
import { hashPassword } from '@/lib/security';

describe('AuthService Authentication & Session Lifecycle', () => {
  beforeEach(async () => {
    AdministratorRepository.resetInMemory();
    SessionRepository.resetInMemory();
    PasswordResetRepository.resetInMemory();
    AuditLogRepository.resetInMemory();

    // Create a base test Super Administrator
    const passwordHash = await hashPassword('AdminMaster2026!#');
    await AdministratorRepository.create({
      fullName: 'Chief Executive',
      email: 'chief@thedivineheritage.com',
      passwordHash,
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
    });
  });

  it('authenticates valid credentials and creates an active session', async () => {
    const result = await AuthService.login(
      'chief@thedivineheritage.com',
      'AdminMaster2026!#'
    );

    expect(result.success).toBe(true);
    expect(result.user).toBeDefined();
    expect(result.user?.email).toBe('chief@thedivineheritage.com');
    expect(result.user?.role).toBe('SUPER_ADMIN');
    expect(result.sessionToken).toBeDefined();

    // Validate the created session token
    const session = await AuthService.validateSessionToken(result.sessionToken!);
    expect(session).not.toBeNull();
    expect(session?.user.email).toBe('chief@thedivineheritage.com');
  });

  it('rejects invalid password and tracks failed login attempts', async () => {
    const result = await AuthService.login(
      'chief@thedivineheritage.com',
      'WrongPassword123'
    );

    expect(result.success).toBe(false);
    expect(result.error).toContain('Invalid');

    const admin = await AdministratorRepository.findByEmail('chief@thedivineheritage.com');
    expect(admin?.failedLoginAttempts).toBe(1);
  });

  it('locks account after 5 consecutive failed login attempts', async () => {
    const email = 'chief@thedivineheritage.com';

    for (let i = 0; i < 4; i++) {
      const res = await AuthService.login(email, 'WrongPassword');
      expect(res.success).toBe(false);
      expect(res.isLocked).toBeFalsy();
    }

    // 5th attempt triggers lockout
    const fifthResult = await AuthService.login(email, 'WrongPassword');
    expect(fifthResult.success).toBe(false);
    expect(fifthResult.isLocked).toBe(true);
    expect(fifthResult.error).toContain('locked');

    // Subsequent attempt with CORRECT password is also blocked while locked
    const lockedAttempt = await AuthService.login(email, 'AdminMaster2026!#');
    expect(lockedAttempt.success).toBe(false);
    expect(lockedAttempt.isLocked).toBe(true);
    expect(lockedAttempt.error).toContain('locked');
  });

  it('logs out and invalidates the session token', async () => {
    const loginResult = await AuthService.login(
      'chief@thedivineheritage.com',
      'AdminMaster2026!#'
    );
    const token = loginResult.sessionToken!;

    expect(await AuthService.validateSessionToken(token)).not.toBeNull();

    const loggedOut = await AuthService.logout(token);
    expect(loggedOut).toBe(true);

    expect(await AuthService.validateSessionToken(token)).toBeNull();
  });

  it('rejects expired session tokens', async () => {
    const loginResult = await AuthService.login(
      'chief@thedivineheritage.com',
      'AdminMaster2026!#'
    );
    const token = loginResult.sessionToken!;

    // Artificially expire the session
    const sessionRecord = await SessionRepository.findSessionByTokenHash(
      (await import('@/lib/security')).hashToken(token)
    );
    expect(sessionRecord).not.toBeNull();

    // Expire the session in repository
    sessionRecord!.session.expiresAt = new Date(Date.now() - 1000);

    const validated = await AuthService.validateSessionToken(token);
    expect(validated).toBeNull();
  });

  it('processes forgot-password request safely without leaking user existence', async () => {
    const existingResult = await AuthService.requestPasswordReset(
      'chief@thedivineheritage.com'
    );
    expect(existingResult.success).toBe(true);
    expect(existingResult.message).toContain('dispatched');
    expect(existingResult.debugToken).toBeDefined();

    const nonExistentResult = await AuthService.requestPasswordReset(
      'unknown@thedivineheritage.com'
    );
    expect(nonExistentResult.success).toBe(true);
    expect(nonExistentResult.message).toContain('dispatched');
    expect(nonExistentResult.debugToken).toBeUndefined();
  });

  it('resets password with single-use token and prevents token reuse', async () => {
    const requestResult = await AuthService.requestPasswordReset(
      'chief@thedivineheritage.com'
    );
    const token = requestResult.debugToken!;

    const newPassword = 'BrandNewPassword2026!#';
    const resetResult = await AuthService.resetPassword(token, newPassword);

    expect(resetResult.success).toBe(true);
    expect(resetResult.message).toContain('successfully updated');

    // Attempting to reuse the same token must fail
    const reuseResult = await AuthService.resetPassword(token, 'AnotherPassword2026!#');
    expect(reuseResult.success).toBe(false);
    expect(reuseResult.error).toContain('Invalid, expired, or previously consumed');

    // Verify login with new password succeeds
    const newLoginResult = await AuthService.login(
      'chief@thedivineheritage.com',
      newPassword
    );
    expect(newLoginResult.success).toBe(true);
  });

  it('changes password for authenticated administrator and verifies current password', async () => {
    const admin = await AdministratorRepository.findByEmail('chief@thedivineheritage.com');
    expect(admin).not.toBeNull();

    // Wrong current password
    const wrongAttempt = await AuthService.changePassword(
      admin!.id,
      'IncorrectPassword',
      'NewSecurePassword2026!#'
    );
    expect(wrongAttempt.success).toBe(false);
    expect(wrongAttempt.error).toContain('Current password is incorrect');

    // Correct current password
    const validAttempt = await AuthService.changePassword(
      admin!.id,
      'AdminMaster2026!#',
      'NewSecurePassword2026!#'
    );
    expect(validAttempt.success).toBe(true);

    // Verify login with new password
    const loginResult = await AuthService.login(
      'chief@thedivineheritage.com',
      'NewSecurePassword2026!#'
    );
    expect(loginResult.success).toBe(true);
  });
});

