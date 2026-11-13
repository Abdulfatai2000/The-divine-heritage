import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const updateArticleSchema = z.object({
  title: z.string().min(2).optional(),
  slug: z.string().optional(),
  category: z.string().optional(),
  categorySlug: z.string().optional(),
  excerpt: z.string().optional(),
  content: z.array(z.string()).optional(),
  readingTimeMinutes: z.coerce.number().int().min(1).optional(),
  publishedDate: z.string().optional(),
  isEditorialFramework: z.boolean().optional(),
});

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const article = await ContentRepository.getArticleById(id);

    if (!article) {
      return NextResponse.json({ success: false, error: 'Article not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, article });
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
    const validated = updateArticleSchema.parse(body);

    const existing = await ContentRepository.getArticleById(id);
    if (!existing) {
      return NextResponse.json({ success: false, error: 'Article not found' }, { status: 404 });
    }

    const saved = await ContentRepository.saveArticle({
      id,
      title: validated.title || existing.title,
      ...validated,
    });

    return NextResponse.json({ success: true, article: saved });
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
    const success = await ContentRepository.deleteArticle(id);

    if (!success) {
      return NextResponse.json({ success: false, error: 'Article not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

