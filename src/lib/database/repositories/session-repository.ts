import { eq, and, gt, lt } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from '../index';
import { sessions, administrators, SessionRecord, AdministratorRecord } from '../schema';
import { AdministratorRepository } from './administrator-repository';
import crypto from 'crypto';

const inMemorySessions = new Map<string, SessionRecord>();

export class SessionRepository {
  static resetInMemory(): void {
    inMemorySessions.clear();
  }

  /**
   * Create a new administrator session record
   */
  static async createSession(
    administratorId: string,
    tokenHash: string,
    expiresAt: Date
  ): Promise<SessionRecord> {
    if (isDatabaseConfigured()) {
      const db = getDb();
      const [created] = await db
        .insert(sessions)
        .values({
          administratorId,
          tokenHash,
          expiresAt,
        })
        .returning();
      return created;
    }

    const record: SessionRecord = {
      id: crypto.randomUUID(),
      administratorId,
      tokenHash,
      expiresAt,
      createdAt: new Date(),
    };
    inMemorySessions.set(tokenHash, record);
    return record;
  }

  /**
   * Look up a session and its associated active administrator by hashed token
   */
  static async findSessionByTokenHash(
    tokenHash: string
  ): Promise<{ session: SessionRecord; administrator: AdministratorRecord } | null> {
    const now = new Date();

    if (isDatabaseConfigured()) {
      const db = getDb();
      const results = await db
        .select({
          session: sessions,
          administrator: administrators,
        })
        .from(sessions)
        .innerJoin(administrators, eq(sessions.administratorId, administrators.id))
        .where(
          and(
            eq(sessions.tokenHash, tokenHash),
            gt(sessions.expiresAt, now),
            eq(administrators.status, 'ACTIVE')
          )
        )
        .limit(1);

      if (!results[0]) return null;
      return results[0];
    }

    const session = inMemorySessions.get(tokenHash);
    if (!session) return null;
    if (session.expiresAt <= now) {
      inMemorySessions.delete(tokenHash);
      return null;
    }

    const admin = await AdministratorRepository.findById(session.administratorId);
    if (!admin || admin.status !== 'ACTIVE') return null;

    return { session, administrator: admin };
  }

  /**
   * Invalidate a single session by token hash
   */
  static async deleteSessionByTokenHash(tokenHash: string): Promise<boolean> {
    if (isDatabaseConfigured()) {
      const db = getDb();
      const deleted = await db
        .delete(sessions)
        .where(eq(sessions.tokenHash, tokenHash))
        .returning();
      return deleted.length > 0;
    }

    return inMemorySessions.delete(tokenHash);
  }

  /**
   * Invalidate all active sessions for a specific administrator (e.g. after password reset)
   */
  static async deleteAllSessionsForAdmin(administratorId: string): Promise<number> {
    if (isDatabaseConfigured()) {
      const db = getDb();
      const deleted = await db
        .delete(sessions)
        .where(eq(sessions.administratorId, administratorId))
        .returning();
      return deleted.length;
    }

    let count = 0;
    for (const [hash, sess] of inMemorySessions.entries()) {
      if (sess.administratorId === administratorId) {
        inMemorySessions.delete(hash);
        count++;
      }
    }
    return count;
  }

  /**
   * Clean up expired sessions from the table
   */
  static async deleteExpiredSessions(): Promise<number> {
    const now = new Date();

    if (isDatabaseConfigured()) {
      const db = getDb();
      const deleted = await db
        .delete(sessions)
        .where(lt(sessions.expiresAt, now))
        .returning();
      return deleted.length;
    }

    let count = 0;
    for (const [hash, sess] of inMemorySessions.entries()) {
      if (sess.expiresAt < now) {
        inMemorySessions.delete(hash);
        count++;
      }
    }
    return count;
  }
}

