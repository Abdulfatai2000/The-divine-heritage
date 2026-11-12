import { Product, ProductCategory } from '@/types';

export interface GetProductsParams {
  categorySlug?: string;
  isFeatured?: boolean;
  limit?: number;
}

export class ProductService {
  static async getFeaturedProducts(): Promise<Product[]> {
    // TODO: Connect database queries once PostgreSQL provider is confirmed
    return [];
  }

  static async getProductBySlug(_slug: string): Promise<Product | null> {
    // TODO: Connect database queries
    return null;
  }

  static async getCategories(): Promise<ProductCategory[]> {
    // TODO: Connect database queries
    return [];
  }
}

export * from '@/types';

