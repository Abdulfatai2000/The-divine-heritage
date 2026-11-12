/**
 * Publications & Books Data Model.
 * Strict adherence: No unconfirmed prices, release dates, or purchase claims.
 */

export interface PublicationItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  status: 'UPCOMING' | 'IN_PREPARATION' | 'PUBLISHED';
  formats: ('Digital Edition (PDF & ePub)' | 'Hardcover' | 'Paperback')[];
  summary: string;
  notes: string;
  coverPlaceholderText: string;
  isConfirmed: boolean;
}

export const PUBLICATIONS_CATALOGUE: PublicationItem[] = [
  {
    id: 'pub-fyc',
    slug: 'final-year-chronicles',
    title: 'Final Year Chronicles',
    subtitle: 'A prospective publication by Mr Emmanuel',
    status: 'IN_PREPARATION',
    formats: ['Digital Edition (PDF & ePub)', 'Paperback'],
    summary:
      'Discussed as an upcoming publication exploring purpose, academic transition, personal discipline, and spiritual architecture.',
    notes:
      'Format availability, launch timeline, pricing, and final editorial summary are pending confirmation by Mr Emmanuel.',
    coverPlaceholderText: 'Final Year Chronicles',
    isConfirmed: false,
  },
];

export interface StoreCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export const STORE_CATEGORIES: StoreCategory[] = [
  { id: 'cat-all', name: 'All Resources', slug: 'all', description: 'Complete catalogue of publications and resources.' },
  { id: 'cat-books', name: 'Printed Books', slug: 'books', description: 'Physical literary volumes and hardcover editions.' },
  { id: 'cat-digital', name: 'Digital Publications', slug: 'digital', description: 'Instant digital downloads in PDF and ePub formats.' },
  { id: 'cat-study', name: 'Study Guides', slug: 'study-guides', description: 'Curated companions, syllabi, and reflective notebooks.' },
];

