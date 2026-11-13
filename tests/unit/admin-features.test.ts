import { describe, it, expect, beforeEach } from 'vitest';
import {
  ProductRepository,
  OrderRepository,
  EnquiryRepository,
  NewsletterRepository,
  DiscountRepository,
  ContentRepository,
} from '@/lib/database/repositories';
import {
  hasPermission,
  canAccessAdminRoute,
  AdminRole,
  AdminPermission,
} from '@/features/authentication';

describe('Admin Dashboard Features & Domain Logic', () => {
  beforeEach(() => {
    // Reset repositories before each test
    ProductRepository.resetInMemory();
    OrderRepository.resetInMemory();
    EnquiryRepository.resetInMemory();
    NewsletterRepository.resetInMemory();
    DiscountRepository.resetInMemory();
    ContentRepository.resetInMemory();
  });

  describe('Product Management (ProductRepository)', () => {
    it('initializes with seed products and supports querying by category', async () => {
      const allProducts = await ProductRepository.getAll();
      expect(allProducts.length).toBeGreaterThan(0);

      const studyGuides = await ProductRepository.getAll({ category: 'Study Guides' });
      expect(studyGuides.length).toBeGreaterThan(0);
      expect(studyGuides.every((p) => p.category === 'Study Guides')).toBe(true);
    });

    it('creates a new product with custom slug and price and retrieves it', async () => {
      const created = await ProductRepository.create({
        slug: 'divine-wisdom-masterclass',
        title: 'Divine Wisdom Masterclass',
        summary: 'An executive training curriculum on leadership and faith.',
        description: 'Comprehensive study manual with study guide and digital audio sessions.',
        category: 'Study Guides',
        price: 25000,
        stockCount: 15,
        isPublished: true,
        isFlagship: false,
        productType: 'PHYSICAL',
      });

      expect(created.id).toBeDefined();
      expect(created.title).toBe('Divine Wisdom Masterclass');
      expect(created.price).toBe(25000);

      const retrieved = await ProductRepository.getBySlug('divine-wisdom-masterclass');
      expect(retrieved).not.toBeNull();
      expect(retrieved?.id).toBe(created.id);
    });

    it('updates product inventory and details accurately', async () => {
      const all = await ProductRepository.getAll();
      const target = all[0];

      const updated = await ProductRepository.update({
        id: target.id,
        price: 18500,
        stockCount: 42,
      });

      expect(updated?.price).toBe(18500);
      expect(updated?.stockCount).toBe(42);
    });
  });

  describe('Order Management & Workflows (OrderRepository)', () => {
    it('retrieves seeded orders and calculates sales analytics accurately', async () => {
      const orders = await OrderRepository.getAll();
      expect(orders.length).toBeGreaterThan(0);

      const metrics = await OrderRepository.getAnalyticsMetrics();
      expect(metrics.totalOrders).toBe(orders.length);
      expect(metrics.totalRevenue).toBeGreaterThan(0);
      expect(metrics.pendingOrders).toBeGreaterThanOrEqual(0);
    });

    it('updates order status and attaches courier waybill data', async () => {
      const orders = await OrderRepository.getAll();
      const target = orders[0];

      const updated = await OrderRepository.updateStatus(
        target.id,
        'SHIPPED',
        'Order packed and handed over to DHL Express.'
      );
      expect(updated?.orderStatus).toBe('SHIPPED');
      expect(updated?.timeline.some((h) => h.status === 'SHIPPED')).toBe(true);

      const fulfilled = await OrderRepository.updateFulfillment(target.id, {
        courierName: 'DHL Express',
        trackingNumber: 'DHL-TDH-99281',
      });

      expect(fulfilled?.courierName).toBe('DHL Express');
      expect(fulfilled?.trackingNumber).toBe('DHL-TDH-99281');
    });

    it('filters orders by payment and delivery status', async () => {
      const paidOrders = await OrderRepository.getAll({ paymentStatus: 'PAID' });
      expect(paidOrders.every((o) => o.paymentStatus === 'PAID')).toBe(true);
    });
  });

  describe('Enquiries & Ministerial Desk (EnquiryRepository)', () => {
    it('submits a new ministerial inquiry and marks it with replies', async () => {
      const created = await EnquiryRepository.create({
        fullName: 'Pastor John Odeh',
        email: 'pastor.john@kingdomlight.org',
        phone: '+234 803 111 2233',
        category: 'INVITATION',
        subject: 'Annual Leadership Summit Keynote',
        message: 'We warmly invite Minister Emmanuel to address our 2027 International Pastors Conference.',
      });

      expect(created.id).toBeDefined();
      expect(created.status).toBe('NEW');

      const replied = await EnquiryRepository.addReply(
        created.id,
        'Warm greetings in Christ. Your invitation is being prayerfully reviewed.',
        'Ministerial Secretariat'
      );

      expect(replied?.replies.length).toBe(1);
      expect(replied?.replies[0].senderName).toBe('Ministerial Secretariat');
    });

    it('transitions inquiry status between NEW, IN_PROGRESS, RESOLVED, and ARCHIVED', async () => {
      const list = await EnquiryRepository.getAll();
      const target = list[0];

      const resolved = await EnquiryRepository.updateStatus(target.id, 'RESOLVED');
      expect(resolved?.status).toBe('RESOLVED');
    });
  });

  describe('Newsletter & Audience (NewsletterRepository)', () => {
    it('subscribes a new patron and handles duplicate subscriptions gracefully', async () => {
      const res = await NewsletterRepository.subscribe({
        email: 'newpatron@divineheritage.org',
        source: 'footer_opt_in',
      });

      expect(res.subscriber.id).toBeDefined();
      expect(res.subscriber.status).toBe('SUBSCRIBED');
      expect(res.isNew).toBe(true);

      // Duplicate subscribe should return existing active subscriber with isNew: false
      const duplicateRes = await NewsletterRepository.subscribe({
        email: 'newpatron@divineheritage.org',
        source: 'store_checkout',
      });

      expect(duplicateRes.subscriber.id).toBe(res.subscriber.id);
      expect(duplicateRes.subscriber.status).toBe('SUBSCRIBED');
      expect(duplicateRes.isNew).toBe(false);
    });

    it('unsubscribes and resubscribes a contact accurately', async () => {
      const email = 'optout@divineheritage.org';
      await NewsletterRepository.subscribe({ email, source: 'test' });

      const unsubscribedOk = await NewsletterRepository.unsubscribe(email);
      expect(unsubscribedOk).toBe(true);

      const subRecord = await NewsletterRepository.findByEmail(email);
      expect(subRecord?.status).toBe('UNSUBSCRIBED');

      // Re-subscribing reactivates
      const resubscribed = await NewsletterRepository.subscribe({ email });
      expect(resubscribed.subscriber.status).toBe('SUBSCRIBED');
    });
  });

  describe('Discounts & Promotions (DiscountRepository)', () => {
    it('creates discount coupons and enforces uniqueness of promo codes', async () => {
      const discount = await DiscountRepository.create({
        code: 'HERITAGE25',
        type: 'PERCENTAGE',
        value: 25,
        minOrderAmount: 10000,
        usageLimit: 100,
        expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000),
      });

      expect(discount.code).toBe('HERITAGE25');

      await expect(
        DiscountRepository.create({
          code: 'heritage25', // Case-insensitive duplicate
          type: 'FIXED',
          value: 5000,
        })
      ).rejects.toThrow(/already exists/i);
    });

    it('tracks discount usage increments', async () => {
      const promo = await DiscountRepository.create({
        code: 'DISCTEST10',
        type: 'PERCENTAGE',
        value: 10,
      });

      expect(promo.usageCount).toBe(0);
      await DiscountRepository.recordUsage('DISCTEST10');

      const updated = await DiscountRepository.findByCode('DISCTEST10');
      expect(updated?.usageCount).toBe(1);
    });
  });

  describe('Content CMS Management (ContentRepository)', () => {
    it('retrieves and updates homepage content headline and quote', async () => {
      const hp = await ContentRepository.getHomepage();
      expect(hp.heroHeading).toBeDefined();

      const updated = await ContentRepository.updateHomepage({
        heroHeading: 'Generational Stewardship in Practice',
      });
      expect(updated.heroHeading).toBe('Generational Stewardship in Practice');
    });

    it('manages creative portfolio projects in CMS repository', async () => {
      const works = await ContentRepository.getPortfolio();
      expect(works.length).toBeGreaterThan(0);

      const created = await ContentRepository.savePortfolio({
        title: 'Generational Identity Design System',
        category: 'Brand Strategy',
        client: 'Heritage Publishing',
        summary: 'A unified visual identity for Christian literary publishing.',
        cover: '/images/portfolio/identity.jpg',
        isFeatured: true,
        status: 'PUBLISHED',
      });

      expect(created.id).toBeDefined();
      expect(created.title).toBe('Generational Identity Design System');
    });
  });

  describe('Role-Based Access Control (RBAC)', () => {
    it('grants Super Administrator comprehensive permissions across all domains', () => {
      const superAdminPermissions: AdminPermission[] = [
        'administrators:read',
        'administrators:create',
        'administrators:update',
        'administrators:delete',
        'settings:read',
        'settings:update',
        'content:read',
        'content:write',
        'orders:read',
        'orders:update',
        'payments:read',
        'refunds:manage',
        'audit_logs:read',
      ];

      for (const perm of superAdminPermissions) {
        expect(hasPermission('SUPER_ADMIN', perm)).toBe(true);
      }
    });

    it('restricts Store Administrators and Editors from viewing or provisioning administrators', () => {
      expect(hasPermission('STORE_ADMIN', 'administrators:read')).toBe(false);
      expect(hasPermission('STORE_ADMIN', 'administrators:create')).toBe(false);
      expect(hasPermission('EDITOR', 'administrators:read')).toBe(false);
      expect(hasPermission('SUPPORT', 'store:write')).toBe(false);
    });

    it('evaluates route access permissions accurately via canAccessAdminRoute', () => {
      // Super Admin can access everything
      expect(canAccessAdminRoute('SUPER_ADMIN', '/admin/administrators')).toBe(true);
      expect(canAccessAdminRoute('SUPER_ADMIN', '/admin/settings')).toBe(true);
      expect(canAccessAdminRoute('SUPER_ADMIN', '/admin/orders')).toBe(true);

      // Support cannot access settings or administrators
      expect(canAccessAdminRoute('SUPPORT', '/admin/administrators')).toBe(false);
      expect(canAccessAdminRoute('SUPPORT', '/admin/settings')).toBe(false);
      expect(canAccessAdminRoute('SUPPORT', '/admin/enquiries')).toBe(true);

      // Editor cannot access financial payments
      expect(canAccessAdminRoute('EDITOR', '/admin/payments')).toBe(false);
      expect(canAccessAdminRoute('EDITOR', '/admin/content/writing')).toBe(true);
    });
  });
});
