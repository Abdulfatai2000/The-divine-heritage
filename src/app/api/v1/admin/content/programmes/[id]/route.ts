import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const updateProgrammeSchema = z.object({
  title: z.string().min(2).optional(),
  cohort: z.string().optional(),
  targetAudience: z.string().optional(),
  duration: z.string().optional(),
  status: z.enum(['INTERNAL_STAGING', 'CURRICULUM_DRAFT', 'ON_HOLD']).optional(),
  summary: z.string().optional(),
  curriculumModules: z.array(z.string()).optional(),
  internalNotes: z.string().optional(),
});

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const validated = updateProgrammeSchema.parse(body);

    const saved = await ContentRepository.saveProgramme({
      id,
      title: validated.title || 'Fellowship',
      ...validated,
    });

    return NextResponse.json({ success: true, programme: saved });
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
    const success = await ContentRepository.deleteProgramme(id);

    if (!success) {
      return NextResponse.json({ success: false, error: 'Programme not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

