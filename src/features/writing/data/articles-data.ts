/**
 * Articles & Writing Data Model
 */

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  excerpt: string;
  content: string[];
  readingTimeMinutes: number;
  publishedDate?: string;
  isEditorialFramework?: boolean;
  isFeatured?: boolean;
}

export const ARTICLE_CATEGORIES = [
  { id: 'all', name: 'All Themes', slug: 'all' },
  { id: 'leadership', name: 'Leadership & Vision', slug: 'leadership' },
  { id: 'stewardship', name: 'Generational Stewardship', slug: 'stewardship' },
  { id: 'purpose', name: 'Divine Purpose & Faith', slug: 'purpose' },
];

export const ARTICLES_CATALOGUE: ArticleItem[] = [
  {
    id: 'art-stewardship-legacy',
    slug: 'principles-of-generational-stewardship',
    title: 'Principles of Generational Stewardship',
    category: 'Generational Stewardship',
    categorySlug: 'stewardship',
    excerpt:
      'Exploring the imperative of constructing institutions, families, and literary deposits designed to endure beyond transient seasons.',
    readingTimeMinutes: 5,
    publishedDate: 'November 2026',
    isEditorialFramework: true,
    content: [
      'Stewardship is distinct from mere possession. While ownership concerns itself with immediate control and consumption, stewardship is fundamentally an accounting to eternity for what has been entrusted to our hands.',
      'In an era characterized by short-term metrics and fleeting applause, the discipline of generational thinking represents both a spiritual conviction and an institutional necessity. What we build today must be architected with sufficient structural depth to support the weight of tomorrow.',
      'True legacy requires three foundational pillars: clarity of divine purpose, uncompromising fidelity to truth, and the intentional transmission of wisdom to the next generation of leaders.',
    ],
  },
  {
    id: 'art-disciplined-leadership',
    slug: 'the-discipline-of-principled-leadership',
    title: 'The Discipline of Principled Leadership',
    category: 'Leadership & Vision',
    categorySlug: 'leadership',
    excerpt:
      'Reflections on character, internal governance, and moral authority in times of institutional complexity.',
    readingTimeMinutes: 4,
    publishedDate: 'November 2026',
    isEditorialFramework: true,
    content: [
      'Before a leader exercises authority in the public square, governance must first be established within the private corridors of the soul. No external mandate can sustain what internal character fails to anchor.',
      'Principled leadership is demonstrated not in seasons of comfort, but in moments where conviction demands sacrifice. It requires a willingness to stand upon unyielding truth even when expediency offers a more convenient alternative.',
    ],
  },
];

