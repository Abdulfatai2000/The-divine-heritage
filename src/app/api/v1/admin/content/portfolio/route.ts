import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const portfolioSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2, 'Title is required'),
  slug: z.string().optional(),
  category: z.string().min(2, 'Category is required'),
  client: z.string().min(2, 'Client is required'),
  summary: z.string().min(5, 'Summary is required'),
  description: z.string().optional(),
  cover: z.string().optional(),
  deliverables: z.array(z.string()).optional(),
  isFeatured: z.boolean().optional(),
  status: z.enum(['PUBLISHED', 'DRAFT']).optional(),
});

export async function GET() {
  try {
    const portfolio = await ContentRepository.getPortfolio();
    return NextResponse.json({ success: true, portfolio });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = portfolioSchema.parse(body);

    const saved = await ContentRepository.savePortfolio(validated);
    return NextResponse.json({ success: true, portfolio: saved }, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

