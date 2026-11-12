/**
 * Portfolio & Speaking Mandates Data Model
 */

export interface PortfolioCategory {
  id: string;
  name: string;
  slug: string;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  summary: string;
  description: string;
  dateOrPeriod?: string;
  status: 'VERIFIED' | 'PENDING_APPROVAL';
  keyThemes: string[];
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  { id: 'all', name: 'All Engagements', slug: 'all' },
  { id: 'speaking', name: 'Keynote & Speaking', slug: 'speaking' },
  { id: 'ministry', name: 'Ministerial Sessions', slug: 'ministry' },
  { id: 'leadership', name: 'Executive Roundtables', slug: 'leadership' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [];

