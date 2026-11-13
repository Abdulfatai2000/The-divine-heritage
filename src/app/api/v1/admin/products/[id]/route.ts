import { NextRequest, NextResponse } from 'next/server';
import { ProductRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const updateProductSchema = z.object({
  title: z.string().min(2).optional(),
  subtitle: z.string().optional(),
  slug: z.string().optional(),
  category: z.string().min(1).optional(),
  productType: z.enum(['PHYSICAL', 'DIGITAL', 'BUNDLE']).optional(),
  price: z.coerce.number().positive().optional(),
  salePrice: z.coerce.number().positive().optional().nullable(),
  sku: z.string().optional(),
  stockCount: z.coerce.number().int().min(0).optional(),
  isFlagship: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  coverImage: z.string().optional(),
  format: z.string().optional(),
  year: z.string().optional(),
  isbn: z.string().optional(),
  summary: z.string().min(10).optional(),
  description: z.string().optional(),
  digitalDownloadUrl: z.string().optional(),
});

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const product = await ProductRepository.getById(id);

    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, product });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const validated = updateProductSchema.parse(body);

    const updated = await ProductRepository.update({
      id,
      ...validated,
      salePrice: validated.salePrice ?? undefined,
    });

    if (!updated) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, product: updated });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const success = await ProductRepository.delete(id);

    if (!success) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

