import { eq, count } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from '../index';
import { administrators, AdministratorRecord } from '../schema';
import { hashPassword } from '../../security';
import crypto from 'crypto';

export interface CreateAdministratorInput {
  fullName: string;
  email: string;
  passwordHash: string;
  role?: string;
  status?: string;
}

// In-memory fallback store for offline tests and development before DB provisioning
const inMemoryAdmins = new Map<string, AdministratorRecord>();

export class AdministratorRepository {
  /**
   * Lazily seed a default developer administrator when offline/unconfigured.
   * Strictly skipped during automated tests (NODE_ENV === 'test').
   */
  private static async ensureDevAdminSeeded(): Promise<void> {
    if (
      process.env.NODE_ENV !== 'test' &&
      !isDatabaseConfigured() &&
      inMemoryAdmins.size === 0
    ) {
      const devHash = await hashPassword('AdminMaster2026!#');
      const id = '00000000-0000-0000-0000-000000000001';
      inMemoryAdmins.set(id, {
        id,
        fullName: 'Super Administrator',
        email: 'admin@thedivineheritage.com',
        passwordHash: devHash,
        role: 'SUPER_ADMIN',
        status: 'ACTIVE',
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLoginAt: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
  }

  /**
   * Reset in-memory store (used for test isolation)
   */
  static resetInMemory(): void {
    inMemoryAdmins.clear();
  }

  /**
   * Find an administrator by normalized email address
   */
  static async findByEmail(email: string): Promise<AdministratorRecord | null> {
    const normalizedEmail = email.toLowerCase().trim();

    if (isDatabaseConfigured()) {
      const db = getDb();
      const results = await db
        .select()
        .from(administrators)
        .where(eq(administrators.email, normalizedEmail))
        .limit(1);
      return results[0] || null;
    }

    await AdministratorRepository.ensureDevAdminSeeded();

    for (const admin of inMemoryAdmins.values()) {
      if (admin.email.toLowerCase() === normalizedEmail) {
        return admin;
      }
    }
    return null;
  }

  /**
   * Find an administrator by primary key ID
   */
  static async findById(id: string): Promise<AdministratorRecord | null> {
    if (isDatabaseConfigured()) {
      const db = getDb();
      const results = await db
        .select()
        .from(administrators)
        .where(eq(administrators.id, id))
        .limit(1);
      return results[0] || null;
    }

    await AdministratorRepository.ensureDevAdminSeeded();
    return inMemoryAdmins.get(id) || null;
  }

  /**
   * Create a new administrator record
   */
  static async create(input: CreateAdministratorInput): Promise<AdministratorRecord> {
    const normalizedEmail = input.email.toLowerCase().trim();
    const existing = await this.findByEmail(normalizedEmail);
    if (existing) {
      throw new Error(`An administrator with email "${normalizedEmail}" already exists.`);
    }

    if (isDatabaseConfigured()) {
      const db = getDb();
      const [created] = await db
        .insert(administrators)
        .values({
          fullName: input.fullName.trim(),
          email: normalizedEmail,
          passwordHash: input.passwordHash,
          role: input.role || 'SUPER_ADMIN',
          status: input.status || 'ACTIVE',
        })
        .returning();
      return created;
    }

    const now = new Date();
    const record: AdministratorRecord = {
      id: crypto.randomUUID(),
      fullName: input.fullName.trim(),
      email: normalizedEmail,
      passwordHash: input.passwordHash,
      role: input.role || 'SUPER_ADMIN',
      status: input.status || 'ACTIVE',
      failedLoginAttempts: 0,
      lockedUntil: null,
      lastLoginAt: null,
      createdAt: now,
      updatedAt: now,
    };

    inMemoryAdmins.set(record.id, record);
    return record;
  }

  /**
   * Update fields for an existing administrator
   */
  static async update(
    id: string,
    data: Partial<Omit<AdministratorRecord, 'id' | 'createdAt'>>
  ): Promise<AdministratorRecord | null> {
    const now = new Date();

    if (isDatabaseConfigured()) {
      const db = getDb();
      const [updated] = await db
        .update(administrators)
        .set({
          ...data,
          updatedAt: now,
        })
        .where(eq(administrators.id, id))
        .returning();
      return updated || null;
    }

    const existing = inMemoryAdmins.get(id);
    if (!existing) return null;

    const updated: AdministratorRecord = {
      ...existing,
      ...data,
      updatedAt: now,
    };
    inMemoryAdmins.set(id, updated);
    return updated;
  }

  /**
   * Track a failed login attempt. Locks account if attempts exceed threshold (default 5).
   */
  static async recordFailedLogin(
    id: string,
    lockThreshold: number = 5,
    lockMinutes: number = 15
  ): Promise<{ failedAttempts: number; isLocked: boolean; lockedUntil: Date | null }> {
    const admin = await this.findById(id);
    if (!admin) {
      return { failedAttempts: 0, isLocked: false, lockedUntil: null };
    }

    const nextAttempts = (admin.failedLoginAttempts || 0) + 1;
    let lockedUntil: Date | null = null;
    let isLocked = false;

    if (nextAttempts >= lockThreshold) {
      lockedUntil = new Date(Date.now() + lockMinutes * 60 * 1000);
      isLocked = true;
    }

    await this.update(id, {
      failedLoginAttempts: nextAttempts,
      lockedUntil,
    });

    return {
      failedAttempts: nextAttempts,
      isLocked,
      lockedUntil,
    };
  }

  /**
   * Reset failed login counter upon successful authentication
   */
  static async resetFailedLogins(id: string): Promise<void> {
    await this.update(id, {
      failedLoginAttempts: 0,
      lockedUntil: null,
    });
  }

  /**
   * Record successful login timestamp and clear lockout
   */
  static async recordSuccessfulLogin(id: string): Promise<void> {
    const now = new Date();
    await this.update(id, {
      lastLoginAt: now,
      failedLoginAttempts: 0,
      lockedUntil: null,
    });
  }

  /**
   * List all administrators
   */
  static async listAll(): Promise<AdministratorRecord[]> {
    if (isDatabaseConfigured()) {
      const db = getDb();
      return db.select().from(administrators).orderBy(administrators.createdAt);
    }
    await AdministratorRepository.ensureDevAdminSeeded();
    return Array.from(inMemoryAdmins.values());
  }

  /**
   * Count total registered administrators
   */
  static async count(): Promise<number> {
    if (isDatabaseConfigured()) {
      const db = getDb();
      const [result] = await db.select({ value: count() }).from(administrators);
      return Number(result?.value || 0);
    }
    await AdministratorRepository.ensureDevAdminSeeded();
    return inMemoryAdmins.size;
  }
}

