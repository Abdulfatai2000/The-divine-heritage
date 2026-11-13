import { NextRequest, NextResponse } from 'next/server';
import { ProductRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const createProductSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  subtitle: z.string().optional(),
  slug: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  productType: z.enum(['PHYSICAL', 'DIGITAL', 'BUNDLE']),
  price: z.coerce.number().positive('Price must be greater than zero'),
  salePrice: z.coerce.number().positive().optional().nullable(),
  sku: z.string().optional(),
  stockCount: z.coerce.number().int().min(0, 'Stock cannot be negative'),
  isFlagship: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  coverImage: z.string().optional(),
  format: z.string().optional(),
  year: z.string().optional(),
  isbn: z.string().optional(),
  summary: z.string().min(10, 'Summary must be at least 10 characters'),
  description: z.string().optional(),
  digitalDownloadUrl: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || undefined;
    const productType = searchParams.get('productType') || undefined;
    const search = searchParams.get('search') || undefined;

    const products = await ProductRepository.getAll({ category, productType, search });
    return NextResponse.json({ success: true, products });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = createProductSchema.parse(body);

    const product = await ProductRepository.create({
      ...validated,
      salePrice: validated.salePrice ?? undefined,
    });

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

