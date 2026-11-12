/**
 * Application Constants for THE DIVINE HERITAGE
 */

export const FEATURE_FLAGS = {
  // PRD Decision 20.3: Are programmes part of the initial launch? Default to false until confirmed.
  enableProgrammesSection: false,
  // PRD Decision 20.4: Separate portfolio and achievements
  enableSeparatePortfolioAndAchievements: true,
} as const;

export const SITE_CONFIG = {
  name: 'THE DIVINE HERITAGE',
  tagline: 'The Official Platform of Mr Emmanuel',
  description:
    'A premium personal-brand showcase and curated e-commerce destination for books, publications, and transformational works by Mr Emmanuel.',
  author: 'Mr Emmanuel',
  currency: 'NGN',
  currencySymbol: '₦',
  defaultLanguage: 'en-US',
  socialLinks: {
    // Subject to confirmation of official social handles
    twitter: 'https://twitter.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
  isConfirmed: boolean;
}

export const PUBLIC_NAV_LINKS: readonly NavItem[] = [
  { label: 'Home', href: '/', isConfirmed: true },
  { label: 'About', href: '/about', isConfirmed: true },
  { label: 'Books', href: '/books', isConfirmed: true },
  { label: 'Store', href: '/store', isConfirmed: true },
  { label: 'Portfolio', href: '/portfolio', isConfirmed: true },
  { label: 'Achievements', href: '/achievements', isConfirmed: true },
  { label: 'Writing', href: '/writing', isConfirmed: true },
  { label: 'Programmes', href: '/programmes', isConfirmed: false }, // Pending stakeholder confirmation
  { label: 'Contact', href: '/contact', isConfirmed: true },
] as const;

/**
 * Returns public navigation links filtered by active feature flags and confirmation status
 */
export function getVisiblePublicNavLinks(): NavItem[] {
  return PUBLIC_NAV_LINKS.filter(
    (item) => item.isConfirmed || FEATURE_FLAGS.enableProgrammesSection
  );
}

export const ADMIN_NAV_LINKS = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: 'LayoutDashboard' },
  { label: 'Orders', href: '/admin/orders', icon: 'ShoppingBag' },
  { label: 'Products', href: '/admin/products', icon: 'Package' },
  { label: 'Categories', href: '/admin/categories', icon: 'Tags' },
  { label: 'Discounts', href: '/admin/discounts', icon: 'Percent' },
  { label: 'Customers', href: '/admin/customers', icon: 'Users' },
  { label: 'Content CMS', href: '/admin/content', icon: 'FileText' },
  { label: 'Portfolio', href: '/admin/portfolio', icon: 'Briefcase' },
  { label: 'Achievements', href: '/admin/achievements', icon: 'Award' },
  { label: 'Writing', href: '/admin/writing', icon: 'PenTool' },
  { label: 'Programmes', href: '/admin/programmes', icon: 'Calendar' },
  { label: 'Newsletter', href: '/admin/newsletter', icon: 'Mail' },
  { label: 'Enquiries', href: '/admin/enquiries', icon: 'Inbox' },
  { label: 'Administrators', href: '/admin/administrators', icon: 'Shield' },
  { label: 'Settings', href: '/admin/settings', icon: 'Settings' },
] as const;

export const ORDER_STATUS_LABELS: Record<string, string> = {
  PENDING_PAYMENT: 'Pending Payment',
  PAID: 'Paid',
  PROCESSING: 'Processing Fulfilment',
  DISPATCHED: 'Dispatched',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
  REFUNDED: 'Refunded',
};

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  INITIALIZED: 'Initialized',
  SUCCESS: 'Successful',
  FAILED: 'Failed',
  ABANDONED: 'Abandoned',
  REFUNDED: 'Refunded',
};
