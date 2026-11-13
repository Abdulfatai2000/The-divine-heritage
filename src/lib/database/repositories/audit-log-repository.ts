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

const initialSeedLogs: AuditLogRecord[] = [
  {
    id: 'log-seed-01',
    administratorId: 'admin-01',
    action: 'ADMIN_LOGIN',
    resource: 'authentication',
    resourceId: 'admin-01',
    metadata: { ip: '127.0.0.1', userAgent: 'Secure Administrator Console' },
    createdAt: new Date(Date.now() - 15 * 60 * 1000),
  },
  {
    id: 'log-seed-02',
    administratorId: 'admin-01',
    action: 'ORDER_STATUS_CHANGED',
    resource: 'orders',
    resourceId: 'ord-01',
    metadata: { previousStatus: 'PAID', newStatus: 'PROCESSING', note: 'Batch packing commenced' },
    createdAt: new Date(Date.now() - 45 * 60 * 1000),
  },
  {
    id: 'log-seed-03',
    administratorId: 'admin-01',
    action: 'TOKEN_GENERATED',
    resource: 'digital_assets',
    resourceId: 'tkn-01',
    metadata: { asset: 'divine-heritage-volume-1.epub', patron: 'olawale.bakare@example.com' },
    createdAt: new Date(Date.now() - 2 * 3600 * 1000),
  },
  {
    id: 'log-seed-04',
    administratorId: 'admin-01',
    action: 'DISCOUNT_CREATED',
    resource: 'discounts',
    resourceId: 'disc-01',
    metadata: { code: 'HERITAGE10', discountType: 'PERCENTAGE', value: 10 },
    createdAt: new Date(Date.now() - 24 * 3600 * 1000),
  },
  {
    id: 'log-seed-05',
    administratorId: 'admin-01',
    action: 'CATALOG_INITIALIZED',
    resource: 'store_products',
    resourceId: null,
    metadata: { productCount: 6, bookCount: 4 },
    createdAt: new Date(Date.now() - 48 * 3600 * 1000),
  },
  {
    id: 'log-seed-06',
    administratorId: 'admin-01',
    action: 'SYSTEM_BOOT',
    resource: 'system',
    resourceId: null,
    metadata: { environment: 'production-ready', framework: 'Next.js 15' },
    createdAt: new Date(Date.now() - 72 * 3600 * 1000),
  },
];

const inMemoryLogs: AuditLogRecord[] = [...initialSeedLogs];

export class AuditLogRepository {
  static resetInMemory(): void {
    inMemoryLogs.length = 0;
    inMemoryLogs.push(...initialSeedLogs);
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

