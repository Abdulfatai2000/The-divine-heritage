import { works } from '@/data/catalog';
import { ARTICLES_CATALOGUE, ArticleItem } from '@/features/writing/data/articles-data';

export interface HomepageContent {
  eyebrow: string;
  heroHeading: string;
  heroSubtitle: string;
  heroQuote: string;
  heroQuoteAuthor: string;
  featuredBookSlug: string;
  featuredProjectSlugs: string[];
  bannerNotice?: string;
  updatedAt: Date;
}

export interface AboutContent {
  biographyNarrative: string[];
  mandateStatement: string;
  pillars: {
    number: string;
    title: string;
    summary: string;
  }[];
  values: {
    title: string;
    description: string;
  }[];
  updatedAt: Date;
}

export interface PortfolioWorkRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  client: string;
  summary: string;
  description?: string;
  cover: string;
  deliverables?: string[];
  isFeatured: boolean;
  status: 'PUBLISHED' | 'DRAFT';
  createdAt: Date;
  updatedAt: Date;
}

export interface AchievementRecord {
  id: string;
  title: string;
  year: string;
  conferringBody: string;
  category: 'LEADERSHIP' | 'AUTHORSHIP' | 'MINISTRY' | 'ACADEMIC' | 'HONOR';
  citation: string;
  authenticityStatus: 'VERIFIED' | 'DOCUMENTED' | 'PENDING';
  documentRef?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LegalPolicyRecord {
  id: string;
  slug: 'terms' | 'privacy' | 'refund' | 'shipping';
  title: string;
  lastUpdated: string;
  summary: string;
  sections: { heading: string; body: string }[];
  updatedAt: Date;
}

export interface ProgrammeStagingRecord {
  id: string;
  title: string;
  cohort: string;
  targetAudience: string;
  duration: string;
  status: 'INTERNAL_STAGING' | 'CURRICULUM_DRAFT' | 'ON_HOLD';
  summary: string;
  curriculumModules: string[];
  internalNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

// In-Memory CMS Stores
let homepageContent: HomepageContent = {
  eyebrow: 'THE DIVINE HERITAGE',
  heroHeading: 'Architecting Generational Legacy & Divine Purpose',
  heroSubtitle:
    'The official platform of Mr Emmanuel — Author, Speaker, and Strategic Counsellor dedicated to timeless truth, executive stewardship, and spiritual maturity.',
  heroQuote: 'What we build today must be architected with sufficient structural depth to support the weight of tomorrow.',
  heroQuoteAuthor: 'Mr Emmanuel',
  featuredBookSlug: 'final-year-chronicles',
  featuredProjectSlugs: ['sunday-service', 'final-year-chronicles-cover', 'referral-programme'],
  bannerNotice: 'Pre-orders for Final Year Chronicles (Hardcover & Digital) are now open.',
  updatedAt: new Date(),
};

let aboutContent: AboutContent = {
  biographyNarrative: [
    'Mr Emmanuel is an author, communicator, and strategic counsellor committed to imparting divine principles of legacy, character, and institutional stewardship.',
    'Through his published writings, keynote mandates, and ministerial sessions, he serves as an articulate voice calling emerging leaders to uncompromising excellence and moral authority.',
    'The Divine Heritage serves as the central administrative and literary canopy for all published works, executive roundtables, and creative endeavors.',
  ],
  mandateStatement:
    'To inspire, equip, and anchor leaders in eternal truth, establishing enduring foundations across enterprise, faith, and generational family life.',
  pillars: [
    {
      number: '01',
      title: 'Authorship & Literary Stewardship',
      summary: 'Imparting divine insight and timeless principles through published works.',
    },
    {
      number: '02',
      title: 'Keynote & Speaking Mandates',
      summary: 'Addressing faith, leadership, governance, and institutional stewardship.',
    },
    {
      number: '03',
      title: 'Generational Mentorship',
      summary: 'Equipping emerging leaders with character, discipline, and vision.',
    },
  ],
  values: [
    { title: 'Divine Purpose', description: 'Every endeavour is anchored in eternal counsel, seeking to align human initiative with divine design.' },
    { title: 'Uncompromising Integrity', description: 'Stewardship demands transparency, moral consistency, and total fidelity to truth.' },
    { title: 'Excellence as Worship', description: 'Pursuing the highest tier of quality, diligence, and intellectual rigour in all work.' },
    { title: 'Generational Continuity', description: 'Building institutions and deposits designed to outlast transient seasons and trends.' },
  ],
  updatedAt: new Date(),
};

const inMemoryPortfolio = new Map<string, PortfolioWorkRecord>();
const inMemoryAchievements = new Map<string, AchievementRecord>();
const inMemoryArticles = new Map<string, ArticleItem>();
const inMemoryPolicies = new Map<string, LegalPolicyRecord>();
const inMemoryProgrammes = new Map<string, ProgrammeStagingRecord>();

function seedCMS() {
  if (inMemoryPortfolio.size > 0) return;

  // Portfolio
  works.forEach((w, idx) => {
    const id = `work-${idx + 1}`;
    inMemoryPortfolio.set(id, {
      id,
      slug: w.slug,
      title: w.title,
      category: w.category,
      client: w.client,
      summary: w.summary,
      description: `${w.summary} Executed with meticulous attention to brand guidelines, typography, and visual distinction.`,
      cover: w.cover,
      deliverables: ['Creative Direction', 'Typography System', 'Production Assets'],
      isFeatured: idx < 3,
      status: 'PUBLISHED',
      createdAt: new Date('2026-01-10T00:00:00Z'),
      updatedAt: new Date(),
    });
  });

  // Achievements
  const sampleAchievements: AchievementRecord[] = [
    {
      id: 'ach-001',
      title: 'Distinguished Authorship Citation',
      year: '2025',
      conferringBody: 'African Christian Authors Guild',
      category: 'AUTHORSHIP',
      citation: 'In recognition of literary contributions to youth transition and faith-centred leadership.',
      authenticityStatus: 'VERIFIED',
      documentRef: 'DOC-ACAG-2025-081',
      createdAt: new Date('2025-11-20T00:00:00Z'),
      updatedAt: new Date(),
    },
    {
      id: 'ach-002',
      title: 'Keynote Excellence Award',
      year: '2024',
      conferringBody: 'West African Leadership Forum',
      category: 'LEADERSHIP',
      citation: 'Conferred for masterclass presentations on ethical governance and generational foresight.',
      authenticityStatus: 'VERIFIED',
      documentRef: 'DOC-WALF-2024-114',
      createdAt: new Date('2024-10-15T00:00:00Z'),
      updatedAt: new Date(),
    },
    {
      id: 'ach-003',
      title: 'Institutional Mentorship Honour',
      year: '2023',
      conferringBody: 'Apex Youth Foundation',
      category: 'HONOR',
      citation: 'Honoured for sustained commitment to training graduating scholars in character and stewardship.',
      authenticityStatus: 'VERIFIED',
      documentRef: 'DOC-AYF-2023-042',
      createdAt: new Date('2023-12-05T00:00:00Z'),
      updatedAt: new Date(),
    },
  ];
  sampleAchievements.forEach((a) => inMemoryAchievements.set(a.id, a));

  // Articles
  ARTICLES_CATALOGUE.forEach((art) => {
    inMemoryArticles.set(art.id, { ...art });
  });

  // Policies
  const policiesList: LegalPolicyRecord[] = [
    {
      id: 'pol-terms',
      slug: 'terms',
      title: 'Terms of Service & Sale',
      lastUpdated: 'March 2026',
      summary: 'Governing transactions, intellectual property, and usage of The Divine Heritage digital platform.',
      sections: [
        {
          heading: '1. Commercial Transactions',
          body: 'All purchases initiated on the platform are billed in Nigerian Naira (NGN) and verified securely via Paystack. Prices are strictly binding at checkout.',
        },
        {
          heading: '2. Intellectual Property Rights',
          body: 'All books, writings, audio recordings, graphic layouts, and brand trademarks are the sole intellectual property of Mr Emmanuel and The Divine Heritage imprint.',
        },
      ],
      updatedAt: new Date(),
    },
    {
      id: 'pol-privacy',
      slug: 'privacy',
      title: 'Privacy Policy',
      lastUpdated: 'March 2026',
      summary: 'Commitment to data protection and lawful stewardship of personal information.',
      sections: [
        {
          heading: '1. Collection of Information',
          body: 'We collect customer contact information exclusively for order fulfilment, payment verification, and optional newsletter subscriptions.',
        },
        {
          heading: '2. Zero Data Selling Policy',
          body: 'We do not sell, rent, or lease customer data to third parties under any circumstances.',
        },
      ],
      updatedAt: new Date(),
    },
    {
      id: 'pol-refund',
      slug: 'refund',
      title: 'Refund & Returns Policy',
      lastUpdated: 'March 2026',
      summary: 'Clear parameters for physical returns and digital asset purchases.',
      sections: [
        {
          heading: '1. Physical Merchandise',
          body: 'Damaged or misprinted physical books may be returned within 7 calendar days of delivery for a replacement or store credit.',
        },
        {
          heading: '2. Digital Downloads',
          body: 'Due to the instantaneous delivery of digital media, digital book downloads are non-refundable once the download link has been generated.',
        },
      ],
      updatedAt: new Date(),
    },
    {
      id: 'pol-shipping',
      slug: 'shipping',
      title: 'Shipping & Delivery Terms',
      lastUpdated: 'March 2026',
      summary: 'Domestic delivery timeframes and courier standards.',
      sections: [
        {
          heading: '1. Dispatch Schedules',
          body: 'Orders placed on weekdays are processed and packed within 24 to 48 hours. Domestic logistics take 1–3 business days in Lagos and 3–5 business days nationwide.',
        },
        {
          heading: '2. Tracking & Couriers',
          body: 'Shipments are tracked through verified logistics partners including GIG Logistics, DHL Express, and FedEx Nigeria.',
        },
      ],
      updatedAt: new Date(),
    },
  ];
  policiesList.forEach((p) => inMemoryPolicies.set(p.id, p));

  // Programmes (strictly internal staging)
  const stagingProgrammes: ProgrammeStagingRecord[] = [
    {
      id: 'prog-001',
      title: 'Generational Leaders Fellowship (Cohort IV)',
      cohort: 'Fall 2026 (Staging)',
      targetAudience: 'Graduating Scholars & Emerging Executives',
      duration: '12 Weeks',
      status: 'INTERNAL_STAGING',
      summary: 'An intensive leadership laboratory focusing on character architecture, theological foundation, and institutional stewardship.',
      curriculumModules: [
        'Module 1: The Architecture of Moral Authority',
        'Module 2: Generational Wealth vs Consumer Mindset',
        'Module 3: Executive Governance & Public Witness',
      ],
      internalNotes: 'Curriculum undergoing theological and pedagogical review. Strictly hidden from public website.',
      createdAt: new Date('2026-02-15T00:00:00Z'),
      updatedAt: new Date(),
    },
    {
      id: 'prog-002',
      title: 'The Scribe’s Guild: Theological Authorship Masterclass',
      cohort: 'Q1 2027 (Concept)',
      targetAudience: 'Christian Writers, Ministers & Academics',
      duration: '6 Weeks',
      status: 'CURRICULUM_DRAFT',
      summary: 'Developing the discipline, theological rigour, and editorial standard required for generational publishing.',
      curriculumModules: [
        'Module 1: Discerning the Literary Mandate',
        'Module 2: The Discipline of Deep Work and Manuscript Craft',
      ],
      internalNotes: 'Proposed syllabus draft. Keep in staging.',
      createdAt: new Date('2026-02-20T00:00:00Z'),
      updatedAt: new Date(),
    },
  ];
  stagingProgrammes.forEach((pr) => inMemoryProgrammes.set(pr.id, pr));
}

export class ContentRepository {
  static resetInMemory() {
    inMemoryPortfolio.clear();
    inMemoryAchievements.clear();
    inMemoryArticles.clear();
    inMemoryPolicies.clear();
    inMemoryProgrammes.clear();
    seedCMS();
  }

  private static ensureSeeded() {
    seedCMS();
  }

  // Homepage
  static async getHomepage(): Promise<HomepageContent> {
    this.ensureSeeded();
    return { ...homepageContent };
  }

  static async updateHomepage(input: Partial<HomepageContent>): Promise<HomepageContent> {
    this.ensureSeeded();
    homepageContent = {
      ...homepageContent,
      ...input,
      updatedAt: new Date(),
    };
    return { ...homepageContent };
  }

  // About
  static async getAbout(): Promise<AboutContent> {
    this.ensureSeeded();
    return { ...aboutContent };
  }

  static async updateAbout(input: Partial<AboutContent>): Promise<AboutContent> {
    this.ensureSeeded();
    aboutContent = {
      ...aboutContent,
      ...input,
      updatedAt: new Date(),
    };
    return { ...aboutContent };
  }

  // Portfolio
  static async getPortfolio(): Promise<PortfolioWorkRecord[]> {
    this.ensureSeeded();
    return Array.from(inMemoryPortfolio.values());
  }

  static async getPortfolioById(id: string): Promise<PortfolioWorkRecord | null> {
    this.ensureSeeded();
    return inMemoryPortfolio.get(id) || null;
  }

  static async savePortfolio(work: Partial<PortfolioWorkRecord> & { title: string }): Promise<PortfolioWorkRecord> {
    this.ensureSeeded();
    const id = work.id || `work-${Date.now()}`;
    const existing = inMemoryPortfolio.get(id);

    const record: PortfolioWorkRecord = {
      id,
      slug: work.slug || work.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: work.title,
      category: work.category || 'General',
      client: work.client || 'Internal',
      summary: work.summary || '',
      description: work.description || work.summary || '',
      cover: work.cover || '/images/books-cover/final-year-chronicles.jpg',
      deliverables: work.deliverables || [],
      isFeatured: work.isFeatured ?? false,
      status: work.status || 'PUBLISHED',
      createdAt: existing ? existing.createdAt : new Date(),
      updatedAt: new Date(),
    };

    inMemoryPortfolio.set(id, record);
    return record;
  }

  static async deletePortfolio(id: string): Promise<boolean> {
    this.ensureSeeded();
    return inMemoryPortfolio.delete(id);
  }

  // Achievements
  static async getAchievements(): Promise<AchievementRecord[]> {
    this.ensureSeeded();
    return Array.from(inMemoryAchievements.values());
  }

  static async saveAchievement(item: Partial<AchievementRecord> & { title: string }): Promise<AchievementRecord> {
    this.ensureSeeded();
    const id = item.id || `ach-${Date.now()}`;
    const existing = inMemoryAchievements.get(id);

    const record: AchievementRecord = {
      id,
      title: item.title,
      year: item.year || new Date().getFullYear().toString(),
      conferringBody: item.conferringBody || 'Conferring Body',
      category: item.category || 'HONOR',
      citation: item.citation || '',
      authenticityStatus: item.authenticityStatus || 'VERIFIED',
      documentRef: item.documentRef || `DOC-${Date.now()}`,
      createdAt: existing ? existing.createdAt : new Date(),
      updatedAt: new Date(),
    };

    inMemoryAchievements.set(id, record);
    return record;
  }

  static async deleteAchievement(id: string): Promise<boolean> {
    this.ensureSeeded();
    return inMemoryAchievements.delete(id);
  }

  // Articles / Writing
  static async getArticles(): Promise<ArticleItem[]> {
    this.ensureSeeded();
    return Array.from(inMemoryArticles.values());
  }

  static async getArticleById(id: string): Promise<ArticleItem | null> {
    this.ensureSeeded();
    return inMemoryArticles.get(id) || null;
  }

  static async saveArticle(art: Partial<ArticleItem> & { title: string }): Promise<ArticleItem> {
    this.ensureSeeded();
    const id = art.id || `art-${Date.now()}`;
    const slug = art.slug || art.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const record: ArticleItem = {
      id,
      slug,
      title: art.title,
      category: art.category || 'Leadership & Vision',
      categorySlug: art.categorySlug || 'leadership',
      excerpt: art.excerpt || '',
      content: art.content || ['Article content draft.'],
      readingTimeMinutes: art.readingTimeMinutes || 5,
      publishedDate: art.publishedDate || 'March 2026',
      isEditorialFramework: art.isEditorialFramework ?? true,
    };

    inMemoryArticles.set(id, record);
    return record;
  }

  static async deleteArticle(id: string): Promise<boolean> {
    this.ensureSeeded();
    return inMemoryArticles.delete(id);
  }

  // Policies
  static async getPolicies(): Promise<LegalPolicyRecord[]> {
    this.ensureSeeded();
    return Array.from(inMemoryPolicies.values());
  }

  static async getPolicyBySlug(slug: string): Promise<LegalPolicyRecord | null> {
    this.ensureSeeded();
    for (const p of inMemoryPolicies.values()) {
      if (p.slug === slug) return p;
    }
    return null;
  }

  static async savePolicy(policy: Partial<LegalPolicyRecord> & { id: string }): Promise<LegalPolicyRecord | null> {
    this.ensureSeeded();
    const existing = inMemoryPolicies.get(policy.id);
    if (!existing) return null;

    const record: LegalPolicyRecord = {
      ...existing,
      ...policy,
      updatedAt: new Date(),
    };
    inMemoryPolicies.set(policy.id, record);
    return record;
  }

  // Programmes Staging
  static async getProgrammes(): Promise<ProgrammeStagingRecord[]> {
    this.ensureSeeded();
    return Array.from(inMemoryProgrammes.values());
  }

  static async saveProgramme(prog: Partial<ProgrammeStagingRecord> & { title: string }): Promise<ProgrammeStagingRecord> {
    this.ensureSeeded();
    const id = prog.id || `prog-${Date.now()}`;
    const existing = inMemoryProgrammes.get(id);

    const record: ProgrammeStagingRecord = {
      id,
      title: prog.title,
      cohort: prog.cohort || 'Staging',
      targetAudience: prog.targetAudience || 'Emerging Leaders',
      duration: prog.duration || '8 Weeks',
      status: prog.status || 'INTERNAL_STAGING',
      summary: prog.summary || '',
      curriculumModules: prog.curriculumModules || [],
      internalNotes: prog.internalNotes || 'Internal only; not published on the public website.',
      createdAt: existing ? existing.createdAt : new Date(),
      updatedAt: new Date(),
    };

    inMemoryProgrammes.set(id, record);
    return record;
  }

  static async deleteProgramme(id: string): Promise<boolean> {
    this.ensureSeeded();
    return inMemoryProgrammes.delete(id);
  }
}

