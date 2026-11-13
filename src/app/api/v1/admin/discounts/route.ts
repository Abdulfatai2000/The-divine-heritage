import { NextRequest, NextResponse } from 'next/server';
import { DiscountRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const createDiscountSchema = z.object({
  code: z.string().min(3, 'Code must be at least 3 characters').regex(/^[A-Za-z0-9_-]+$/, 'Alphanumeric code only'),
  type: z.enum(['PERCENTAGE', 'FIXED']),
  value: z.coerce.number().positive('Value must be positive'),
  minOrderAmount: z.coerce.number().min(0).default(0),
  maxDiscountAmount: z.coerce.number().positive().optional(),
  usageLimit: z.coerce.number().int().positive().optional(),
  isActive: z.boolean().default(true),
  expiresAt: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || undefined;

    const list = await DiscountRepository.getAll({ search });
    return NextResponse.json({ success: true, discounts: list });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = createDiscountSchema.parse(body);

    const existing = await DiscountRepository.findByCode(validated.code);
    if (existing) {
      return NextResponse.json({ success: false, error: 'A discount code with this identifier already exists.' }, { status: 400 });
    }

    const discount = await DiscountRepository.create({
      ...validated,
      expiresAt: validated.expiresAt ? new Date(validated.expiresAt) : undefined,
    });

    return NextResponse.json({ success: true, discount }, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
