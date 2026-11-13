import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const updateAboutSchema = z.object({
  mandateStatement: z.string().min(10),
  biographyNarrative: z.array(z.string().min(5)),
  pillars: z.array(
    z.object({
      number: z.string(),
      title: z.string().min(2),
      summary: z.string().min(5),
    })
  ),
  values: z.array(
    z.object({
      title: z.string().min(2),
      description: z.string().min(5),
    })
  ),
});

export async function GET() {
  try {
    const data = await ContentRepository.getAbout();
    return NextResponse.json({ success: true, about: data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = updateAboutSchema.parse(body);

    const updated = await ContentRepository.updateAbout(validated);
    return NextResponse.json({ success: true, about: updated });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

