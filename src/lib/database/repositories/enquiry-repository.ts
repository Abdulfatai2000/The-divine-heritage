export type EnquiryStatus = 'NEW' | 'READ' | 'IN_PROGRESS' | 'RESOLVED' | 'ARCHIVED';

export interface EnquiryReply {
  id: string;
  senderName: string;
  senderEmail: string;
  message: string;
  createdAt: Date;
}

export interface EnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  category: 'GENERAL' | 'INVITATION' | 'STORE' | 'MEDIA' | 'OTHER';
  replies: EnquiryReply[];
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEnquiryInput {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  category?: 'GENERAL' | 'INVITATION' | 'STORE' | 'MEDIA' | 'OTHER';
}

const inMemoryEnquiries = new Map<string, EnquiryRecord>();

function seedDefaultEnquiries() {
  if (inMemoryEnquiries.size > 0) return;

  const sampleEnquiries: EnquiryRecord[] = [
    {
      id: 'enq-001',
      fullName: 'Pastor John Adeyemi',
      email: 'pastor.john@graceassembly.org',
      phone: '+234 803 555 1212',
      subject: 'Keynote Speaker Invitation: National Youth Leadership Summit 2026',
      message: 'Greetings in the name of our Lord. We would like to formally invite Mr Emmanuel to minister at our upcoming leadership convention in July 2026 on Generational Legacy.',
      status: 'IN_PROGRESS',
      category: 'INVITATION',
      replies: [
        {
          id: 'rep-001',
          senderName: 'The Divine Heritage Office',
          senderEmail: 'office@thedivineheritage.com',
          message: 'Dear Pastor Adeyemi, thank you for reaching out. We have acknowledged your invitation and forwarded it to Mr Emmanuel for calendar review.',
          createdAt: new Date('2026-03-02T11:20:00Z'),
        },
      ],
      adminNotes: 'Tentative date requested: July 18, 2026. Awaiting calendar confirmation.',
      createdAt: new Date('2026-03-02T08:30:00Z'),
      updatedAt: new Date('2026-03-02T11:20:00Z'),
    },
    {
      id: 'enq-002',
      fullName: 'Grace Oladipo',
      email: 'grace.oladipo@scholar.edu',
      phone: '+234 814 332 9988',
      subject: 'Bulk Order of Final Year Chronicles for Graduating Class',
      message: 'Hello, our institution wishes to order 50 copies of the hardcover edition for our outgoing final-year executives. Do you offer academic partnership pricing?',
      status: 'NEW',
      category: 'STORE',
      replies: [],
      adminNotes: 'High-value institutional lead. Offer 15% discount code.',
      createdAt: new Date('2026-03-04T15:45:00Z'),
      updatedAt: new Date('2026-03-04T15:45:00Z'),
    },
    {
      id: 'enq-003',
      fullName: 'Chukwudi Eze',
      email: 'c.eze@creativepulse.ng',
      subject: 'Interview Request: Design, Authorship and Generational Identity',
      message: 'We are publishing a feature on contemporary Christian authors shaping the intellectual landscape in West Africa. We would love an editorial conversation with Mr Emmanuel.',
      status: 'READ',
      category: 'MEDIA',
      replies: [],
      createdAt: new Date('2026-03-05T09:15:00Z'),
      updatedAt: new Date('2026-03-05T10:00:00Z'),
    },
  ];

  sampleEnquiries.forEach((e) => inMemoryEnquiries.set(e.id, e));
}

export class EnquiryRepository {
  private static ensureSeeded() {
    seedDefaultEnquiries();
  }

  static resetInMemory(): void {
    inMemoryEnquiries.clear();
  }

  static async getAll(options?: {
    status?: string;
    category?: string;
    search?: string;
  }): Promise<EnquiryRecord[]> {
    this.ensureSeeded();
    let records = Array.from(inMemoryEnquiries.values());

    if (options?.status && options.status !== 'all') {
      records = records.filter((e) => e.status === options.status);
    }

    if (options?.category && options.category !== 'all') {
      records = records.filter((e) => e.category === options.category);
    }

    if (options?.search) {
      const q = options.search.toLowerCase();
      records = records.filter(
        (e) =>
          e.fullName.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q) ||
          e.subject.toLowerCase().includes(q) ||
          e.message.toLowerCase().includes(q)
      );
    }

    return records.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  static async getById(id: string): Promise<EnquiryRecord | null> {
    this.ensureSeeded();
    return inMemoryEnquiries.get(id) || null;
  }

  static async create(input: CreateEnquiryInput): Promise<EnquiryRecord> {
    this.ensureSeeded();
    const id = `enq-${Date.now()}`;
    const newEnquiry: EnquiryRecord = {
      id,
      fullName: input.fullName,
      email: input.email.toLowerCase().trim(),
      phone: input.phone,
      subject: input.subject,
      message: input.message,
      status: 'NEW',
      category: input.category || 'GENERAL',
      replies: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    inMemoryEnquiries.set(id, newEnquiry);
    return newEnquiry;
  }

  static async updateStatus(id: string, status: EnquiryStatus): Promise<EnquiryRecord | null> {
    this.ensureSeeded();
    const enquiry = inMemoryEnquiries.get(id);
    if (!enquiry) return null;

    enquiry.status = status;
    enquiry.updatedAt = new Date();
    inMemoryEnquiries.set(id, enquiry);
    return enquiry;
  }

  static async addReply(
    id: string,
    message: string,
    senderName: string = 'The Divine Heritage Office',
    senderEmail: string = 'office@thedivineheritage.com'
  ): Promise<EnquiryRecord | null> {
    this.ensureSeeded();
    const enquiry = inMemoryEnquiries.get(id);
    if (!enquiry) return null;

    const reply: EnquiryReply = {
      id: `rep-${Date.now()}`,
      senderName,
      senderEmail,
      message,
      createdAt: new Date(),
    };

    enquiry.replies.push(reply);
    enquiry.status = 'IN_PROGRESS';
    enquiry.updatedAt = new Date();
    inMemoryEnquiries.set(id, enquiry);
    return enquiry;
  }

  static async updateNotes(id: string, notes: string): Promise<EnquiryRecord | null> {
    this.ensureSeeded();
    const enquiry = inMemoryEnquiries.get(id);
    if (!enquiry) return null;

    enquiry.adminNotes = notes;
    enquiry.updatedAt = new Date();
    inMemoryEnquiries.set(id, enquiry);
    return enquiry;
  }
}

