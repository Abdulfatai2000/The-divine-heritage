import { describe, it, expect, beforeEach } from 'vitest';
import {
  AdministratorRepository,
  SessionRepository,
  PasswordResetRepository,
  AuditLogRepository,
} from '@/lib/database/repositories';
import { checkDatabaseHealth } from '@/lib/database';

describe('Database Repositories & Operations', () => {
  beforeEach(() => {
    AdministratorRepository.resetInMemory();
    SessionRepository.resetInMemory();
    PasswordResetRepository.resetInMemory();
    AuditLogRepository.resetInMemory();
  });

  describe('AdministratorRepository', () => {
    it('creates and retrieves administrator by email and id', async () => {
      const created = await AdministratorRepository.create({
        fullName: 'Minister Emmanuel',
        email: 'emmanuel@thedivineheritage.com',
        passwordHash: 'dummy_hash',
        role: 'SUPER_ADMIN',
      });

      expect(created.id).toBeDefined();
      expect(created.fullName).toBe('Minister Emmanuel');
      expect(created.email).toBe('emmanuel@thedivineheritage.com');

      const byEmail = await AdministratorRepository.findByEmail(
        'EMMANUEL@thedivineheritage.com'
      );
      expect(byEmail).not.toBeNull();
      expect(byEmail?.id).toBe(created.id);

      const byId = await AdministratorRepository.findById(created.id);
      expect(byId).not.toBeNull();
      expect(byId?.email).toBe('emmanuel@thedivineheritage.com');
    });

    it('prevents creation of duplicate emails', async () => {
      await AdministratorRepository.create({
        fullName: 'Admin One',
        email: 'duplicate@thedivineheritage.com',
        passwordHash: 'hash1',
      });

      await expect(
        AdministratorRepository.create({
          fullName: 'Admin Two',
          email: 'DUPLICATE@thedivineheritage.com',
          passwordHash: 'hash2',
        })
      ).rejects.toThrow('already exists');
    });

    it('counts total registered administrators', async () => {
      expect(await AdministratorRepository.count()).toBe(0);

      await AdministratorRepository.create({
        fullName: 'Admin A',
        email: 'a@thedivineheritage.com',
        passwordHash: 'h',
      });

      await AdministratorRepository.create({
        fullName: 'Admin B',
        email: 'b@thedivineheritage.com',
        passwordHash: 'h',
      });

      expect(await AdministratorRepository.count()).toBe(2);
    });
  });

  describe('SessionRepository', () => {
    it('creates, retrieves, and deletes sessions', async () => {
      const admin = await AdministratorRepository.create({
        fullName: 'Session Admin',
        email: 'sess@thedivineheritage.com',
        passwordHash: 'h',
      });

      const tokenHash = 'dummy_token_hash_123';
      const expiresAt = new Date(Date.now() + 3600 * 1000);

      const created = await SessionRepository.createSession(
        admin.id,
        tokenHash,
        expiresAt
      );
      expect(created.administratorId).toBe(admin.id);

      const found = await SessionRepository.findSessionByTokenHash(tokenHash);
      expect(found).not.toBeNull();
      expect(found?.administrator.id).toBe(admin.id);

      const deleted = await SessionRepository.deleteSessionByTokenHash(tokenHash);
      expect(deleted).toBe(true);

      const afterDelete = await SessionRepository.findSessionByTokenHash(tokenHash);
      expect(afterDelete).toBeNull();
    });

    it('deletes all sessions for a specific administrator', async () => {
      const admin = await AdministratorRepository.create({
        fullName: 'Multi Session Admin',
        email: 'multi@thedivineheritage.com',
        passwordHash: 'h',
      });

      await SessionRepository.createSession(admin.id, 'hash_1', new Date(Date.now() + 10000));
      await SessionRepository.createSession(admin.id, 'hash_2', new Date(Date.now() + 10000));

      const count = await SessionRepository.deleteAllSessionsForAdmin(admin.id);
      expect(count).toBe(2);

      expect(await SessionRepository.findSessionByTokenHash('hash_1')).toBeNull();
      expect(await SessionRepository.findSessionByTokenHash('hash_2')).toBeNull();
    });
  });

  describe('PasswordResetRepository', () => {
    it('creates and invalidates previous tokens for the same administrator', async () => {
      const admin = await AdministratorRepository.create({
        fullName: 'Reset Admin',
        email: 'reset@thedivineheritage.com',
        passwordHash: 'h',
      });

      const token1 = 'token_hash_first';
      const token2 = 'token_hash_second';

      await PasswordResetRepository.createResetToken(
        admin.id,
        token1,
        new Date(Date.now() + 3600 * 1000)
      );
      expect(await PasswordResetRepository.findValidToken(token1)).not.toBeNull();

      // Creating a second token invalidates the first
      await PasswordResetRepository.createResetToken(
        admin.id,
        token2,
        new Date(Date.now() + 3600 * 1000)
      );

      expect(await PasswordResetRepository.findValidToken(token1)).toBeNull();
      expect(await PasswordResetRepository.findValidToken(token2)).not.toBeNull();
    });
  });

  describe('AuditLogRepository', () => {
    it('creates audit entries and retrieves them chronologically', async () => {
      await AuditLogRepository.createLog({
        action: 'TEST_ACTION_ONE',
        resource: 'system',
      });

      await AuditLogRepository.createLog({
        action: 'TEST_ACTION_TWO',
        resource: 'administrators',
        resourceId: 'admin_123',
        metadata: { key: 'value' },
      });

      const logs = await AuditLogRepository.getRecentLogs(10);
      expect(logs.length).toBe(2);
      expect(logs[0].action).toBe('TEST_ACTION_TWO');
      expect(logs[1].action).toBe('TEST_ACTION_ONE');
    });
  });

  describe('Database Health Check', () => {
    it('reports configuration status accurately', async () => {
      const health = await checkDatabaseHealth();
      expect(health).toHaveProperty('ok');
      expect(health).toHaveProperty('configured');
      expect(health).toHaveProperty('provider', 'Neon PostgreSQL');
    });
  });
});

