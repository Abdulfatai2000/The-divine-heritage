import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const programmeSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2, 'Title is required'),
  cohort: z.string().min(2, 'Cohort is required'),
  targetAudience: z.string().min(2, 'Target audience is required'),
  duration: z.string().min(2, 'Duration is required'),
  status: z.enum(['INTERNAL_STAGING', 'CURRICULUM_DRAFT', 'ON_HOLD']).default('INTERNAL_STAGING'),
  summary: z.string().min(5, 'Summary is required'),
  curriculumModules: z.array(z.string()).default([]),
  internalNotes: z.string().default('Internal only.'),
});

export async function GET() {
  try {
    const list = await ContentRepository.getProgrammes();
    return NextResponse.json({ success: true, programmes: list });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = programmeSchema.parse(body);

    const saved = await ContentRepository.saveProgramme(validated);
    return NextResponse.json({ success: true, programme: saved }, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

