export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED';

export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';

export interface OrderItem {
  productId: string;
  productTitle: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  productType: 'PHYSICAL' | 'DIGITAL' | 'BUNDLE';
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  timestamp: Date;
  note: string;
  actor: string;
}

export interface OrderRecord {
  id: string;
  orderReference: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  discountCode?: string;
  totalAmount: number;
  currency: 'NGN';
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentReference: string;
  paymentMethod: string;
  shippingZone: string;
  trackingNumber?: string;
  courierName?: string;
  adminNotes?: string;
  timeline: OrderTimelineEvent[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateOrderInput {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  shippingFee: number;
  discountAmount?: number;
  discountCode?: string;
  paymentMethod?: string;
  shippingZone: string;
}

const inMemoryOrders = new Map<string, OrderRecord>();

function seedDefaultOrders() {
  if (inMemoryOrders.size > 0) return;

  const sampleOrders: OrderRecord[] = [
    {
      id: 'ord-1001',
      orderReference: 'TDH-ORD-2026-1001',
      customerName: 'Adebayo Adeleke',
      customerEmail: 'adebayo.adeleke@example.com',
      customerPhone: '+234 803 123 4567',
      shippingAddress: {
        street: '14 Victoria Island Way',
        city: 'Victoria Island',
        state: 'Lagos',
        country: 'Nigeria',
      },
      items: [
        {
          productId: 'prod-book-1',
          productTitle: 'Final Year Chronicles (Hardcover & Digital)',
          unitPrice: 8500,
          quantity: 2,
          subtotal: 17000,
          productType: 'BUNDLE',
        },
        {
          productId: 'prod-study-1',
          productTitle: 'Heritage Study Companion',
          unitPrice: 4500,
          quantity: 1,
          subtotal: 4500,
          productType: 'PHYSICAL',
        },
      ],
      subtotal: 21500,
      shippingFee: 2000,
      discountAmount: 1000,
      discountCode: 'WELCOME10',
      totalAmount: 22500,
      currency: 'NGN',
      orderStatus: 'DELIVERED',
      paymentStatus: 'PAID',
      paymentReference: 'pstk_tr_98a72b16df82',
      paymentMethod: 'Paystack Card',
      shippingZone: 'Lagos Standard (₦2,000)',
      trackingNumber: 'GIG-LOS-98214',
      courierName: 'GIG Logistics',
      adminNotes: 'Delivered in pristine condition with gold-foil seal intact.',
      timeline: [
        { status: 'PENDING', timestamp: new Date('2026-03-01T09:12:00Z'), note: 'Order placed by customer', actor: 'Customer' },
        { status: 'CONFIRMED', timestamp: new Date('2026-03-01T09:14:00Z'), note: 'Payment verified via Paystack', actor: 'System' },
        { status: 'PROCESSING', timestamp: new Date('2026-03-01T11:00:00Z'), note: 'Dispatched to packing warehouse', actor: 'Fulfillment Team' },
        { status: 'SHIPPED', timestamp: new Date('2026-03-02T10:30:00Z'), note: 'Handed over to GIG Logistics', actor: 'Order Manager' },
        { status: 'DELIVERED', timestamp: new Date('2026-03-03T14:45:00Z'), note: 'Signed and delivered at destination', actor: 'Courier' },
      ],
      createdAt: new Date('2026-03-01T09:12:00Z'),
      updatedAt: new Date('2026-03-03T14:45:00Z'),
    },
    {
      id: 'ord-1002',
      orderReference: 'TDH-ORD-2026-1002',
      customerName: 'Chiamaka Nnamdi',
      customerEmail: 'c.nnamdi@example.com',
      customerPhone: '+234 812 987 6543',
      shippingAddress: {
        street: '8 Independence Avenue',
        city: 'Enugu',
        state: 'Enugu',
        country: 'Nigeria',
      },
      items: [
        {
          productId: 'prod-book-1',
          productTitle: 'Final Year Chronicles (Hardcover & Digital)',
          unitPrice: 8500,
          quantity: 1,
          subtotal: 8500,
          productType: 'BUNDLE',
        },
      ],
      subtotal: 8500,
      shippingFee: 4500,
      discountAmount: 0,
      totalAmount: 13000,
      currency: 'NGN',
      orderStatus: 'PROCESSING',
      paymentStatus: 'PAID',
      paymentReference: 'pstk_tr_55b34a9812cc',
      paymentMethod: 'Paystack Transfer',
      shippingZone: 'Nationwide Standard (₦4,500)',
      trackingNumber: 'DHL-ENU-44120',
      courierName: 'DHL Express',
      adminNotes: 'Awaiting courier batch collection at 2:00 PM.',
      timeline: [
        { status: 'PENDING', timestamp: new Date('2026-03-04T14:20:00Z'), note: 'Order placed by customer', actor: 'Customer' },
        { status: 'CONFIRMED', timestamp: new Date('2026-03-04T14:22:00Z'), note: 'Payment verified via Paystack', actor: 'System' },
        { status: 'PROCESSING', timestamp: new Date('2026-03-04T16:00:00Z'), note: 'Parcel packed with protective linen wrap', actor: 'Order Manager' },
      ],
      createdAt: new Date('2026-03-04T14:20:00Z'),
      updatedAt: new Date('2026-03-04T16:00:00Z'),
    },
    {
      id: 'ord-1003',
      orderReference: 'TDH-ORD-2026-1003',
      customerName: 'Olumide Fashola',
      customerEmail: 'olumide.fash@example.com',
      customerPhone: '+234 809 333 1122',
      shippingAddress: {
        street: '22 Maitama Boulevard',
        city: 'Abuja',
        state: 'FCT',
        country: 'Nigeria',
      },
      items: [
        {
          productId: 'prod-book-2',
          productTitle: 'The Rich Beggar',
          unitPrice: 7500,
          quantity: 1,
          subtotal: 7500,
          productType: 'PHYSICAL',
        },
        {
          productId: 'prod-book-3',
          productTitle: 'Get Out of My Head',
          unitPrice: 6000,
          quantity: 1,
          subtotal: 6000,
          productType: 'PHYSICAL',
        },
      ],
      subtotal: 13500,
      shippingFee: 4500,
      discountAmount: 0,
      totalAmount: 18000,
      currency: 'NGN',
      orderStatus: 'CONFIRMED',
      paymentStatus: 'PAID',
      paymentReference: 'pstk_tr_77e91d34f09a',
      paymentMethod: 'Paystack Card',
      shippingZone: 'Nationwide Standard (₦4,500)',
      adminNotes: 'Payment verified; waiting for dispatch batch queue.',
      timeline: [
        { status: 'PENDING', timestamp: new Date('2026-03-05T08:10:00Z'), note: 'Order placed by customer', actor: 'Customer' },
        { status: 'CONFIRMED', timestamp: new Date('2026-03-05T08:12:00Z'), note: 'Payment verified via Paystack', actor: 'System' },
      ],
      createdAt: new Date('2026-03-05T08:10:00Z'),
      updatedAt: new Date('2026-03-05T08:12:00Z'),
    },
    {
      id: 'ord-1004',
      orderReference: 'TDH-ORD-2026-1004',
      customerName: 'Dr. Folake Balogun',
      customerEmail: 'dr.balogun@hospital.ng',
      customerPhone: '+234 802 777 8899',
      shippingAddress: {
        street: '5 Lekki Phase 1',
        city: 'Lekki',
        state: 'Lagos',
        country: 'Nigeria',
      },
      items: [
        {
          productId: 'prod-book-1',
          productTitle: 'Final Year Chronicles (Hardcover & Digital)',
          unitPrice: 8500,
          quantity: 5,
          subtotal: 42500,
          productType: 'BUNDLE',
        },
      ],
      subtotal: 42500,
      shippingFee: 2000,
      discountAmount: 4250,
      discountCode: 'BULK10',
      totalAmount: 40250,
      currency: 'NGN',
      orderStatus: 'SHIPPED',
      paymentStatus: 'PAID',
      paymentReference: 'pstk_tr_22a10c88b901',
      paymentMethod: 'Paystack Card',
      shippingZone: 'Lagos Standard (₦2,000)',
      trackingNumber: 'FEDEX-LOS-88910',
      courierName: 'FedEx Nigeria',
      adminNotes: 'Bulk scholar sponsorship package. Custom bookmark included.',
      timeline: [
        { status: 'PENDING', timestamp: new Date('2026-03-04T11:00:00Z'), note: 'Order placed by customer', actor: 'Customer' },
        { status: 'CONFIRMED', timestamp: new Date('2026-03-04T11:03:00Z'), note: 'Payment verified via Paystack', actor: 'System' },
        { status: 'PROCESSING', timestamp: new Date('2026-03-04T14:30:00Z'), note: 'Packed with 5 bookmarks', actor: 'Fulfillment Team' },
        { status: 'SHIPPED', timestamp: new Date('2026-03-05T09:00:00Z'), note: 'Picked up by FedEx', actor: 'Order Manager' },
      ],
      createdAt: new Date('2026-03-04T11:00:00Z'),
      updatedAt: new Date('2026-03-05T09:00:00Z'),
    },
  ];

  sampleOrders.forEach((ord) => inMemoryOrders.set(ord.id, ord));
}

export class OrderRepository {
  private static ensureSeeded() {
    seedDefaultOrders();
  }

  static resetInMemory(): void {
    inMemoryOrders.clear();
  }

  static async getAll(options?: {
    orderStatus?: string;
    paymentStatus?: string;
    search?: string;
  }): Promise<OrderRecord[]> {
    this.ensureSeeded();
    let orders = Array.from(inMemoryOrders.values());

    if (options?.orderStatus && options.orderStatus !== 'all') {
      orders = orders.filter((o) => o.orderStatus === options.orderStatus);
    }

    if (options?.paymentStatus && options.paymentStatus !== 'all') {
      orders = orders.filter((o) => o.paymentStatus === options.paymentStatus);
    }

    if (options?.search) {
      const q = options.search.toLowerCase();
      orders = orders.filter(
        (o) =>
          o.orderReference.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerEmail.toLowerCase().includes(q) ||
          (o.trackingNumber && o.trackingNumber.toLowerCase().includes(q))
      );
    }

    return orders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  static async getById(id: string): Promise<OrderRecord | null> {
    this.ensureSeeded();
    return inMemoryOrders.get(id) || null;
  }

  static async getByReference(reference: string): Promise<OrderRecord | null> {
    this.ensureSeeded();
    for (const ord of inMemoryOrders.values()) {
      if (ord.orderReference === reference || ord.paymentReference === reference) {
        return ord;
      }
    }
    return null;
  }

  static async updateStatus(
    id: string,
    newStatus: OrderStatus,
    note: string,
    actor: string = 'Administrator'
  ): Promise<OrderRecord | null> {
    this.ensureSeeded();
    const order = inMemoryOrders.get(id);
    if (!order) return null;

    const timelineEvent: OrderTimelineEvent = {
      status: newStatus,
      timestamp: new Date(),
      note,
      actor,
    };

    order.orderStatus = newStatus;
    order.timeline.push(timelineEvent);
    order.updatedAt = new Date();

    inMemoryOrders.set(id, order);
    return order;
  }

  static async updateFulfillment(
    id: string,
    data: {
      trackingNumber?: string;
      courierName?: string;
      adminNotes?: string;
    }
  ): Promise<OrderRecord | null> {
    this.ensureSeeded();
    const order = inMemoryOrders.get(id);
    if (!order) return null;

    if (data.trackingNumber !== undefined) order.trackingNumber = data.trackingNumber;
    if (data.courierName !== undefined) order.courierName = data.courierName;
    if (data.adminNotes !== undefined) order.adminNotes = data.adminNotes;
    order.updatedAt = new Date();

    inMemoryOrders.set(id, order);
    return order;
  }

  static async getAnalyticsMetrics() {
    this.ensureSeeded();
    const all = Array.from(inMemoryOrders.values());
    const paidOrders = all.filter((o) => o.paymentStatus === 'PAID');

    const totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalAmount, 0);
    const totalOrders = all.length;
    const pendingOrders = all.filter((o) => o.orderStatus === 'PENDING' || o.orderStatus === 'CONFIRMED').length;
    const fulfilledOrders = all.filter((o) => o.orderStatus === 'DELIVERED').length;

    // Unique customers
    const uniqueEmails = new Set(all.map((o) => o.customerEmail));

    return {
      totalRevenue,
      totalOrders,
      pendingOrders,
      fulfilledOrders,
      totalCustomers: uniqueEmails.size,
    };
  }
}

