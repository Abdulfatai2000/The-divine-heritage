import { books } from '@/data/catalog';

export interface ProductItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  productType: 'PHYSICAL' | 'DIGITAL' | 'BUNDLE';
  price: number;
  salePrice?: number;
  sku: string;
  stockCount: number;
  inStock: boolean;
  isFlagship?: boolean;
  isPublished: boolean;
  coverImage: string;
  format?: string;
  year?: string;
  isbn?: string;
  summary: string;
  description?: string;
  digitalDownloadUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProductInput {
  title: string;
  slug?: string;
  subtitle?: string;
  category: string;
  productType: 'PHYSICAL' | 'DIGITAL' | 'BUNDLE';
  price: number;
  salePrice?: number;
  sku?: string;
  stockCount: number;
  inStock?: boolean;
  isFlagship?: boolean;
  isPublished?: boolean;
  coverImage?: string;
  format?: string;
  year?: string;
  isbn?: string;
  summary: string;
  description?: string;
  digitalDownloadUrl?: string;
}

export interface UpdateProductInput extends Partial<CreateProductInput> {
  id: string;
}

const inMemoryProducts = new Map<string, ProductItem>();

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function seedDefaultProducts() {
  if (inMemoryProducts.size > 0) return;

  books.forEach((book, index) => {
    const id = `prod-book-${index + 1}`;
    inMemoryProducts.set(id, {
      id,
      slug: book.slug,
      title: book.title,
      subtitle: book.subtitle,
      category: book.category,
      productType: book.format.includes('Digital') || book.format.includes('eBook') ? 'BUNDLE' : 'PHYSICAL',
      price: book.price,
      sku: `TDH-BK-${100 + index}`,
      stockCount: book.isFlagship ? 150 : 75,
      inStock: true,
      isFlagship: Boolean(book.isFlagship),
      isPublished: true,
      coverImage: book.cover || '/images/books-cover/final-year-chronicles.jpg',
      format: book.format,
      year: book.year,
      isbn: `978-978-98${index}-0${index + 1}-2`,
      summary: book.summary,
      description: `${book.summary} Published under The Divine Heritage imprint with premium editorial binding and typography.`,
      digitalDownloadUrl: `/assets/downloads/${book.slug}.epub`,
      createdAt: new Date('2026-01-15T00:00:00Z'),
      updatedAt: new Date(),
    });
  });

  // Additional curated resources
  const companionId = 'prod-study-1';
  inMemoryProducts.set(companionId, {
    id: companionId,
    slug: 'heritage-study-companion',
    title: 'Heritage Study Companion',
    subtitle: 'Reflective Notebook & Leadership Journal',
    category: 'Study Guides',
    productType: 'PHYSICAL',
    price: 4500,
    sku: 'TDH-ST-201',
    stockCount: 120,
    inStock: true,
    isFlagship: false,
    isPublished: true,
    coverImage: '/images/books-cover/final-year-chronicles.jpg',
    format: 'Linen Hardcover Notebook',
    year: '2026',
    summary: 'A bespoke 200-page ruled journal with gold-foiled ribbon and monthly contemplation prompts.',
    description: 'Designed specifically to accompany personal study, spiritual devotions, and strategic leadership planning.',
    createdAt: new Date('2026-02-01T00:00:00Z'),
    updatedAt: new Date(),
  });
}

export class ProductRepository {
  private static ensureSeeded() {
    seedDefaultProducts();
  }

  static resetInMemory(): void {
    inMemoryProducts.clear();
  }

  static async getAll(options?: {
    category?: string;
    productType?: string;
    inStockOnly?: boolean;
    publishedOnly?: boolean;
    search?: string;
  }): Promise<ProductItem[]> {
    this.ensureSeeded();
    let items = Array.from(inMemoryProducts.values());

    if (options?.category && options.category !== 'all') {
      items = items.filter((p) => p.category.toLowerCase() === options.category!.toLowerCase());
    }

    if (options?.productType && options.productType !== 'all') {
      items = items.filter((p) => p.productType === options.productType);
    }

    if (options?.inStockOnly) {
      items = items.filter((p) => p.inStock && p.stockCount > 0);
    }

    if (options?.publishedOnly) {
      items = items.filter((p) => p.isPublished);
    }

    if (options?.search) {
      const q = options.search.toLowerCase();
      items = items.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    return items.sort((a, b) => (b.isFlagship ? 1 : 0) - (a.isFlagship ? 1 : 0));
  }

  static async getById(id: string): Promise<ProductItem | null> {
    this.ensureSeeded();
    return inMemoryProducts.get(id) || null;
  }

  static async getBySlug(slug: string): Promise<ProductItem | null> {
    this.ensureSeeded();
    for (const item of inMemoryProducts.values()) {
      if (item.slug === slug) return item;
    }
    return null;
  }

  static async create(input: CreateProductInput): Promise<ProductItem> {
    this.ensureSeeded();
    const id = `prod-${Date.now()}`;
    const slug = input.slug || generateSlug(input.title);
    const sku = input.sku || `TDH-SKU-${Math.floor(1000 + Math.random() * 9000)}`;

    const newItem: ProductItem = {
      id,
      slug,
      title: input.title,
      subtitle: input.subtitle,
      category: input.category,
      productType: input.productType,
      price: input.price,
      salePrice: input.salePrice,
      sku,
      stockCount: input.stockCount,
      inStock: input.inStock ?? input.stockCount > 0,
      isFlagship: Boolean(input.isFlagship),
      isPublished: input.isPublished ?? true,
      coverImage: input.coverImage || '/images/books-cover/final-year-chronicles.jpg',
      format: input.format,
      year: input.year,
      isbn: input.isbn,
      summary: input.summary,
      description: input.description,
      digitalDownloadUrl: input.digitalDownloadUrl,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    inMemoryProducts.set(id, newItem);
    return newItem;
  }

  static async update(input: UpdateProductInput): Promise<ProductItem | null> {
    this.ensureSeeded();
    const existing = inMemoryProducts.get(input.id);
    if (!existing) return null;

    const updated: ProductItem = {
      ...existing,
      ...input,
      inStock: input.stockCount !== undefined ? input.stockCount > 0 : existing.inStock,
      updatedAt: new Date(),
    };

    inMemoryProducts.set(input.id, updated);
    return updated;
  }

  static async delete(id: string): Promise<boolean> {
    this.ensureSeeded();
    return inMemoryProducts.delete(id);
  }

  static async getCategories(): Promise<string[]> {
    this.ensureSeeded();
    const cats = new Set<string>();
    inMemoryProducts.forEach((p) => cats.add(p.category));
    return Array.from(cats);
  }
}

