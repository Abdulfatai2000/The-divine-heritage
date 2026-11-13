import { NextRequest, NextResponse } from 'next/server';
import { NewsletterRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const createSubscriberSchema = z.object({
  email: z.string().email('Valid email is required'),
  fullName: z.string().optional(),
  source: z.string().default('ADMIN_IMPORT'),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || undefined;
    const search = searchParams.get('search') || undefined;

    const list = await NewsletterRepository.getAll({ status, search });
    return NextResponse.json({ success: true, subscribers: list });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = createSubscriberSchema.parse(body);

    const result = await NewsletterRepository.subscribe(validated);
    return NextResponse.json({ success: true, ...result }, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

