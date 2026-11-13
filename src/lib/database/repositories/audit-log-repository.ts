import { desc } from 'drizzle-orm';
import { getDb, isDatabaseConfigured } from '../index';
import { auditLogs, AuditLogRecord } from '../schema';
import crypto from 'crypto';

export interface CreateAuditLogInput {
  administratorId?: string | null;
  action: string;
  resource: string;
  resourceId?: string | null;
  metadata?: Record<string, unknown> | null;
}

const inMemoryLogs: AuditLogRecord[] = [];

export class AuditLogRepository {
  static resetInMemory(): void {
    inMemoryLogs.length = 0;
  }

  /**
   * Record a sensitive action in the audit log
   */
  static async createLog(input: CreateAuditLogInput): Promise<AuditLogRecord> {
    if (isDatabaseConfigured()) {
      const db = getDb();
      const [created] = await db
        .insert(auditLogs)
        .values({
          administratorId: input.administratorId || null,
          action: input.action,
          resource: input.resource,
          resourceId: input.resourceId || null,
          metadata: input.metadata || null,
        })
        .returning();
      return created;
    }

    const record: AuditLogRecord = {
      id: crypto.randomUUID(),
      administratorId: input.administratorId || null,
      action: input.action,
      resource: input.resource,
      resourceId: input.resourceId || null,
      metadata: input.metadata || null,
      createdAt: new Date(),
    };
    inMemoryLogs.unshift(record);
    return record;
  }

  /**
   * Retrieve the most recent audit logs
   */
  static async getRecentLogs(limit: number = 20): Promise<AuditLogRecord[]> {
    if (isDatabaseConfigured()) {
      const db = getDb();
      return db
        .select()
        .from(auditLogs)
        .orderBy(desc(auditLogs.createdAt))
        .limit(limit);
    }

    return inMemoryLogs.slice(0, limit);
  }
}

