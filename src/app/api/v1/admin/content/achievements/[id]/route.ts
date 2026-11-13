import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const updateSchema = z.object({
  title: z.string().min(2).optional(),
  year: z.string().optional(),
  conferringBody: z.string().optional(),
  category: z.enum(['LEADERSHIP', 'AUTHORSHIP', 'MINISTRY', 'ACADEMIC', 'HONOR']).optional(),
  citation: z.string().optional(),
  authenticityStatus: z.enum(['VERIFIED', 'DOCUMENTED', 'PENDING']).optional(),
  documentRef: z.string().optional(),
});

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const validated = updateSchema.parse(body);

    const saved = await ContentRepository.saveAchievement({
      id,
      title: validated.title || 'Honour',
      ...validated,
    });

    return NextResponse.json({ success: true, achievement: saved });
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
    const success = await ContentRepository.deleteAchievement(id);

    if (!success) {
      return NextResponse.json({ success: false, error: 'Achievement not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

