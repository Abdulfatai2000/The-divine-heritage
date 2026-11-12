/**
 * Core Domain Types & Interfaces for THE DIVINE HERITAGE
 */

export type Role = 'SUPER_ADMIN' | 'EDITOR' | 'FULFILMENT_STAFF';

export interface Administrator {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  isActive: boolean;
  lastLoginAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export type ProductType =
  | 'PHYSICAL_BOOK'
  | 'DIGITAL_BOOK'
  | 'MERCHANDISE'
  | 'PROGRAMME_PASS';

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  displayOrder: number;
}

export interface ProductVariant {
  id: string;
  productId: string;
  title: string;
  sku: string;
  priceKobo: number; // Stored in kobo (minor currency unit)
  stockQuantity?: number | null;
  isDigital: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  productId: string;
  imageUrl: string;
  altText: string;
  displayOrder: number;
  isThumbnail: boolean;
}

export interface Product {
  id: string;
  categoryId?: string | null;
  category?: ProductCategory | null;
  title: string;
  slug: string;
  type: ProductType;
  summary: string;
  description: string;
  basePriceKobo: number;
  isActive: boolean;
  isFeatured: boolean;
  requiresShipping: boolean;
  sku: string;
  variants: ProductVariant[];
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  variantId: string;
  productId: string;
  title: string;
  variantTitle: string;
  sku: string;
  unitPriceKobo: number;
  quantity: number;
  isDigital: boolean;
  imageUrl?: string;
}

export interface Cart {
  items: CartItem[];
  subtotalKobo: number;
  discountKobo: number;
  shippingFeeKobo: number;
  totalKobo: number;
  discountCode?: string;
}

export type OrderStatus =
  | 'PENDING_PAYMENT'
  | 'PAID'
  | 'PROCESSING'
  | 'DISPATCHED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED';

export type PaymentStatus =
  | 'INITIALIZED'
  | 'SUCCESS'
  | 'FAILED'
  | 'ABANDONED'
  | 'REFUNDED';

export interface CustomerAddress {
  id?: string;
  addressLine1: string;
  addressLine2?: string | null;
  city: string;
  state: string;
  country: string;
  postalCode?: string | null;
}

export interface Customer {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string | null;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productVariantId: string;
  titleSnapshot: string;
  variantSnapshot: string;
  unitPriceKobo: number;
  quantity: number;
  totalPriceKobo: number;
  isDigital: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customer?: Customer;
  status: OrderStatus;
  currency: 'NGN' | string;
  subtotalKobo: number;
  discountKobo: number;
  shippingFeeKobo: number;
  totalKobo: number;
  shippingAddress?: CustomerAddress | null;
  items: OrderItem[];
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRecord {
  id: string;
  orderId: string;
  provider: 'PAYSTACK';
  reference: string;
  amountKobo: number;
  status: PaymentStatus;
  paidAt?: string | null;
  gatewayResponse?: Record<string, unknown>;
  createdAt: string;
}

export interface DownloadEntitlement {
  id: string;
  orderId: string;
  digitalAssetId: string;
  downloadToken: string;
  maxDownloads: number;
  downloadCount: number;
  expiresAt: string;
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  bodyMarkdown: string;
  coverImageUrl?: string | null;
  tags: string[];
  readingTimeMinutes: number;
  isPublished: boolean;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  featuredImageUrl: string;
  galleryImageUrls?: string[];
  eventDate?: string | null;
  isFeatured: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  conferringBody: string;
  year: number;
  summary: string;
  citationUrl?: string | null;
  badgeImageUrl?: string | null;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type EnquiryType =
  | 'GENERAL'
  | 'SPEAKING_INVITATION'
  | 'BOOK_ORDER'
  | 'PROGRAMME_INQUIRY';

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  type: EnquiryType;
  message: string;
  status: 'UNREAD' | 'READ' | 'RESPONDED' | 'ARCHIVED';
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  status: 'SUBSCRIBED' | 'UNSUBSCRIBED' | 'BOUNCED';
  subscribedAt: string;
}
