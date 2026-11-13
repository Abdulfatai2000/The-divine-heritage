import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const updatePortfolioSchema = z.object({
  title: z.string().min(2).optional(),
  slug: z.string().optional(),
  category: z.string().optional(),
  client: z.string().optional(),
  summary: z.string().optional(),
  description: z.string().optional(),
  cover: z.string().optional(),
  deliverables: z.array(z.string()).optional(),
  isFeatured: z.boolean().optional(),
  status: z.enum(['PUBLISHED', 'DRAFT']).optional(),
});

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const item = await ContentRepository.getPortfolioById(id);

    if (!item) {
      return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, project: item });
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
    const validated = updatePortfolioSchema.parse(body);

    const existing = await ContentRepository.getPortfolioById(id);
    if (!existing) {
      return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 });
    }

    const saved = await ContentRepository.savePortfolio({
      id,
      title: validated.title || existing.title,
      ...validated,
    });

    return NextResponse.json({ success: true, project: saved });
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
    const success = await ContentRepository.deletePortfolio(id);

    if (!success) {
      return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

