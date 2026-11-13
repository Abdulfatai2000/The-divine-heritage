import { eq, and, gt, isNull } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from '../index';
import { passwordResetTokens, administrators, PasswordResetTokenRecord, AdministratorRecord } from '../schema';
import { AdministratorRepository } from './administrator-repository';
import crypto from 'crypto';

const inMemoryTokens = new Map<string, PasswordResetTokenRecord>();

export class PasswordResetRepository {
  static resetInMemory(): void {
    inMemoryTokens.clear();
  }

  /**
   * Create a new password reset token record
   */
  static async createResetToken(
    administratorId: string,
    tokenHash: string,
    expiresAt: Date
  ): Promise<PasswordResetTokenRecord> {
    // Invalidate prior unused tokens for this admin first
    await this.invalidateTokensForAdmin(administratorId);

    if (isDatabaseConfigured()) {
      const db = getDb();
      const [created] = await db
        .insert(passwordResetTokens)
        .values({
          administratorId,
          tokenHash,
          expiresAt,
        })
        .returning();
      return created;
    }

    const record: PasswordResetTokenRecord = {
      id: crypto.randomUUID(),
      administratorId,
      tokenHash,
      expiresAt,
      usedAt: null,
      createdAt: new Date(),
    };
    inMemoryTokens.set(tokenHash, record);
    return record;
  }

  /**
   * Find a valid, unexpired, unused reset token by token hash
   */
  static async findValidToken(
    tokenHash: string
  ): Promise<{ resetToken: PasswordResetTokenRecord; administrator: AdministratorRecord } | null> {
    const now = new Date();

    if (isDatabaseConfigured()) {
      const db = getDb();
      const results = await db
        .select({
          resetToken: passwordResetTokens,
          administrator: administrators,
        })
        .from(passwordResetTokens)
        .innerJoin(administrators, eq(passwordResetTokens.administratorId, administrators.id))
        .where(
          and(
            eq(passwordResetTokens.tokenHash, tokenHash),
            gt(passwordResetTokens.expiresAt, now),
            isNull(passwordResetTokens.usedAt),
            eq(administrators.status, 'ACTIVE')
          )
        )
        .limit(1);

      if (!results[0]) return null;
      return results[0];
    }

    const token = inMemoryTokens.get(tokenHash);
    if (!token) return null;
    if (token.usedAt !== null || token.expiresAt <= now) {
      return null;
    }

    const admin = await AdministratorRepository.findById(token.administratorId);
    if (!admin || admin.status !== 'ACTIVE') return null;

    return { resetToken: token, administrator: admin };
  }

  /**
   * Mark a token as consumed
   */
  static async markTokenUsed(id: string): Promise<boolean> {
    const now = new Date();

    if (isDatabaseConfigured()) {
      const db = getDb();
      const [updated] = await db
        .update(passwordResetTokens)
        .set({ usedAt: now })
        .where(eq(passwordResetTokens.id, id))
        .returning();
      return Boolean(updated);
    }

    for (const [hash, tok] of inMemoryTokens.entries()) {
      if (tok.id === id) {
        inMemoryTokens.set(hash, { ...tok, usedAt: now });
        return true;
      }
    }
    return false;
  }

  /**
   * Invalidate all unconsumed tokens for a specific administrator
   */
  static async invalidateTokensForAdmin(administratorId: string): Promise<number> {
    const now = new Date();

    if (isDatabaseConfigured()) {
      const db = getDb();
      const updated = await db
        .update(passwordResetTokens)
        .set({ usedAt: now })
        .where(
          and(
            eq(passwordResetTokens.administratorId, administratorId),
            isNull(passwordResetTokens.usedAt)
          )
        )
        .returning();
      return updated.length;
    }

    let count = 0;
    for (const [hash, tok] of inMemoryTokens.entries()) {
      if (tok.administratorId === administratorId && tok.usedAt === null) {
        inMemoryTokens.set(hash, { ...tok, usedAt: now });
        count++;
      }
    }
    return count;
  }
}

