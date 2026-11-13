export type DiscountType = 'PERCENTAGE' | 'FIXED';

export interface DiscountRecord {
  id: string;
  code: string;
  type: DiscountType;
  value: number; // e.g., 10 for 10% or 2000 for ₦2,000
  minOrderAmount: number;
  maxDiscountAmount?: number;
  usageLimit?: number;
  usageCount: number;
  isActive: boolean;
  startsAt?: Date;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDiscountInput {
  code: string;
  type: DiscountType;
  value: number;
  minOrderAmount?: number;
  maxDiscountAmount?: number;
  usageLimit?: number;
  isActive?: boolean;
  startsAt?: Date;
  expiresAt?: Date;
}

const inMemoryDiscounts = new Map<string, DiscountRecord>();

function seedDefaultDiscounts() {
  if (inMemoryDiscounts.size > 0) return;

  const sampleDiscounts: DiscountRecord[] = [
    {
      id: 'disc-001',
      code: 'WELCOME10',
      type: 'PERCENTAGE',
      value: 10,
      minOrderAmount: 5000,
      maxDiscountAmount: 3000,
      usageLimit: 500,
      usageCount: 42,
      isActive: true,
      startsAt: new Date('2026-01-01T00:00:00Z'),
      expiresAt: new Date('2026-12-31T23:59:59Z'),
      createdAt: new Date('2026-01-01T00:00:00Z'),
      updatedAt: new Date('2026-01-01T00:00:00Z'),
    },
    {
      id: 'disc-002',
      code: 'BULK10',
      type: 'PERCENTAGE',
      value: 10,
      minOrderAmount: 30000,
      usageLimit: 100,
      usageCount: 12,
      isActive: true,
      startsAt: new Date('2026-02-01T00:00:00Z'),
      createdAt: new Date('2026-02-01T00:00:00Z'),
      updatedAt: new Date('2026-02-01T00:00:00Z'),
    },
    {
      id: 'disc-003',
      code: 'HERITAGE2026',
      type: 'FIXED',
      value: 2000,
      minOrderAmount: 15000,
      usageLimit: 200,
      usageCount: 65,
      isActive: true,
      startsAt: new Date('2026-01-15T00:00:00Z'),
      expiresAt: new Date('2026-06-30T23:59:59Z'),
      createdAt: new Date('2026-01-15T00:00:00Z'),
      updatedAt: new Date('2026-01-15T00:00:00Z'),
    },
    {
      id: 'disc-004',
      code: 'EXPIREDTEST',
      type: 'PERCENTAGE',
      value: 15,
      minOrderAmount: 0,
      usageLimit: 50,
      usageCount: 50,
      isActive: false,
      startsAt: new Date('2025-01-01T00:00:00Z'),
      expiresAt: new Date('2025-12-31T23:59:59Z'),
      createdAt: new Date('2025-01-01T00:00:00Z'),
      updatedAt: new Date('2025-12-31T23:59:59Z'),
    },
  ];

  sampleDiscounts.forEach((d) => inMemoryDiscounts.set(d.id, d));
}

export class DiscountRepository {
  private static ensureSeeded() {
    seedDefaultDiscounts();
  }

  static resetInMemory(): void {
    inMemoryDiscounts.clear();
  }

  static async getAll(options?: {
    activeOnly?: boolean;
    search?: string;
  }): Promise<DiscountRecord[]> {
    this.ensureSeeded();
    let records = Array.from(inMemoryDiscounts.values());

    if (options?.activeOnly) {
      const now = new Date();
      records = records.filter(
        (d) =>
          d.isActive &&
          (!d.expiresAt || d.expiresAt > now) &&
          (d.usageLimit === undefined || d.usageCount < d.usageLimit)
      );
    }

    if (options?.search) {
      const q = options.search.toUpperCase();
      records = records.filter((d) => d.code.toUpperCase().includes(q));
    }

    return records.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  static async getById(id: string): Promise<DiscountRecord | null> {
    this.ensureSeeded();
    return inMemoryDiscounts.get(id) || null;
  }

  static async findByCode(code: string): Promise<DiscountRecord | null> {
    this.ensureSeeded();
    const normalized = code.trim().toUpperCase();
    for (const d of inMemoryDiscounts.values()) {
      if (d.code.toUpperCase() === normalized) return d;
    }
    return null;
  }

  static async create(input: CreateDiscountInput): Promise<DiscountRecord> {
    this.ensureSeeded();
    const normalizedCode = input.code.trim().toUpperCase();
    const existing = await this.findByCode(normalizedCode);
    if (existing) {
      throw new Error(`Discount code "${normalizedCode}" already exists.`);
    }

    const id = `disc-${Date.now()}`;
    const newRecord: DiscountRecord = {
      id,
      code: normalizedCode,
      type: input.type,
      value: input.value,
      minOrderAmount: input.minOrderAmount || 0,
      maxDiscountAmount: input.maxDiscountAmount,
      usageLimit: input.usageLimit,
      usageCount: 0,
      isActive: input.isActive ?? true,
      startsAt: input.startsAt,
      expiresAt: input.expiresAt,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    inMemoryDiscounts.set(id, newRecord);
    return newRecord;
  }

  static async toggleActive(id: string): Promise<DiscountRecord | null> {
    this.ensureSeeded();
    const d = inMemoryDiscounts.get(id);
    if (!d) return null;

    d.isActive = !d.isActive;
    d.updatedAt = new Date();
    inMemoryDiscounts.set(id, d);
    return d;
  }

  static async delete(id: string): Promise<boolean> {
    this.ensureSeeded();
    return inMemoryDiscounts.delete(id);
  }

  static async recordUsage(code: string): Promise<boolean> {
    this.ensureSeeded();
    const d = await this.findByCode(code);
    if (!d) return false;

    d.usageCount += 1;
    d.updatedAt = new Date();
    inMemoryDiscounts.set(d.id, d);
    return true;
  }
}

