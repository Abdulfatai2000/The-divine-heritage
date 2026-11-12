/**
 * Application Constants for THE DIVINE HERITAGE
 */

export const SITE_CONFIG = {
  name: 'THE DIVINE HERITAGE',
  tagline: 'The Official Platform of Mr Emmanuel',
  description:
    'A premium personal-brand showcase and curated e-commerce destination for books, programmes, and transformational works by Mr Emmanuel.',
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

export const PUBLIC_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Books', href: '/books' },
  { label: 'Store', href: '/store' },
  { label: 'Programmes', href: '/programmes' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Writing', href: '/writing' },
  { label: 'Contact', href: '/contact' },
] as const;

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
