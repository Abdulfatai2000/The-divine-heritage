export type SubscriberStatus = 'SUBSCRIBED' | 'UNSUBSCRIBED' | 'PENDING';

export interface NewsletterSubscriber {
  id: string;
  email: string;
  fullName?: string;
  status: SubscriberStatus;
  source: string; // e.g. 'WEBSITE_FOOTER', 'CHECKOUT_OPT_IN', 'ADMIN_IMPORT'
  subscribedAt: Date;
  unsubscribedAt?: Date;
}

const inMemorySubscribers = new Map<string, NewsletterSubscriber>();

function seedDefaultSubscribers() {
  if (inMemorySubscribers.size > 0) return;

  const sampleSubscribers: NewsletterSubscriber[] = [
    {
      id: 'sub-001',
      email: 'adebayo.adeleke@example.com',
      fullName: 'Adebayo Adeleke',
      status: 'SUBSCRIBED',
      source: 'CHECKOUT_OPT_IN',
      subscribedAt: new Date('2026-03-01T09:12:00Z'),
    },
    {
      id: 'sub-002',
      email: 'chidinma.okafor@university.edu.ng',
      fullName: 'Chidinma Okafor',
      status: 'SUBSCRIBED',
      source: 'WEBSITE_FOOTER',
      subscribedAt: new Date('2026-03-02T14:30:00Z'),
    },
    {
      id: 'sub-003',
      email: 'pastor.tunde@covenantlife.org',
      fullName: 'Pastor Tunde Lawal',
      status: 'SUBSCRIBED',
      source: 'WEBSITE_FOOTER',
      subscribedAt: new Date('2026-03-03T11:00:00Z'),
    },
    {
      id: 'sub-004',
      email: 'elizabeth.wright@globalministries.net',
      fullName: 'Elizabeth Wright',
      status: 'SUBSCRIBED',
      source: 'ADMIN_IMPORT',
      subscribedAt: new Date('2026-03-04T08:15:00Z'),
    },
    {
      id: 'sub-005',
      email: 'former.reader@example.com',
      fullName: 'Former Reader',
      status: 'UNSUBSCRIBED',
      source: 'WEBSITE_FOOTER',
      subscribedAt: new Date('2026-02-10T10:00:00Z'),
      unsubscribedAt: new Date('2026-02-28T16:20:00Z'),
    },
  ];

  sampleSubscribers.forEach((s) => inMemorySubscribers.set(s.id, s));
}

export class NewsletterRepository {
  private static ensureSeeded() {
    seedDefaultSubscribers();
  }

  static resetInMemory(): void {
    inMemorySubscribers.clear();
  }

  static async getAll(options?: {
    status?: string;
    search?: string;
  }): Promise<NewsletterSubscriber[]> {
    this.ensureSeeded();
    let records = Array.from(inMemorySubscribers.values());

    if (options?.status && options.status !== 'all') {
      records = records.filter((s) => s.status === options.status);
    }

    if (options?.search) {
      const q = options.search.toLowerCase();
      records = records.filter(
        (s) =>
          s.email.toLowerCase().includes(q) ||
          (s.fullName && s.fullName.toLowerCase().includes(q))
      );
    }

    return records.sort((a, b) => b.subscribedAt.getTime() - a.subscribedAt.getTime());
  }

  static async findByEmail(email: string): Promise<NewsletterSubscriber | null> {
    this.ensureSeeded();
    const normalized = email.toLowerCase().trim();
    for (const sub of inMemorySubscribers.values()) {
      if (sub.email.toLowerCase() === normalized) return sub;
    }
    return null;
  }

  static async subscribe(data: {
    email: string;
    fullName?: string;
    source?: string;
  }): Promise<{ subscriber: NewsletterSubscriber; isNew: boolean }> {
    this.ensureSeeded();
    const normalized = data.email.toLowerCase().trim();
    const existing = await this.findByEmail(normalized);

    if (existing) {
      existing.status = 'SUBSCRIBED';
      if (data.fullName) existing.fullName = data.fullName;
      inMemorySubscribers.set(existing.id, existing);
      return { subscriber: existing, isNew: false };
    }

    const id = `sub-${Date.now()}`;
    const newSubscriber: NewsletterSubscriber = {
      id,
      email: normalized,
      fullName: data.fullName,
      status: 'SUBSCRIBED',
      source: data.source || 'WEBSITE_FOOTER',
      subscribedAt: new Date(),
    };

    inMemorySubscribers.set(id, newSubscriber);
    return { subscriber: newSubscriber, isNew: true };
  }

  static async unsubscribe(email: string): Promise<boolean> {
    this.ensureSeeded();
    const sub = await this.findByEmail(email);
    if (!sub) return false;

    sub.status = 'UNSUBSCRIBED';
    sub.unsubscribedAt = new Date();
    inMemorySubscribers.set(sub.id, sub);
    return true;
  }

  static async delete(id: string): Promise<boolean> {
    this.ensureSeeded();
    return inMemorySubscribers.delete(id);
  }
}

