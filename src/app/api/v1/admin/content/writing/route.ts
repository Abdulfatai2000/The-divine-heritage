import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const articleSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2, 'Title is required'),
  slug: z.string().optional(),
  category: z.string().min(2, 'Category is required'),
  categorySlug: z.string().optional(),
  excerpt: z.string().min(10, 'Excerpt must be at least 10 characters'),
  content: z.array(z.string().min(1)),
  readingTimeMinutes: z.coerce.number().int().min(1).default(5),
  publishedDate: z.string().optional(),
  isEditorialFramework: z.boolean().optional(),
});

export async function GET() {
  try {
    const list = await ContentRepository.getArticles();
    return NextResponse.json({ success: true, articles: list });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = articleSchema.parse(body);

    const saved = await ContentRepository.saveArticle({
      ...validated,
      categorySlug: validated.categorySlug || validated.category.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    });

    return NextResponse.json({ success: true, article: saved }, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

