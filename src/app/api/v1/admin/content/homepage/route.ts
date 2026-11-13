import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const updateHomepageSchema = z.object({
  eyebrow: z.string().min(2),
  heroHeading: z.string().min(5),
  heroSubtitle: z.string().min(10),
  heroQuote: z.string().min(10),
  heroQuoteAuthor: z.string().min(2),
  featuredBookSlug: z.string().min(1),
  featuredProjectSlugs: z.array(z.string()).optional(),
  bannerNotice: z.string().optional(),
});

export async function GET() {
  try {
    const data = await ContentRepository.getHomepage();
    return NextResponse.json({ success: true, homepage: data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = updateHomepageSchema.parse(body);

    const updated = await ContentRepository.updateHomepage(validated);
    return NextResponse.json({ success: true, homepage: updated });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

