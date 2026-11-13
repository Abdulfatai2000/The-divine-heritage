import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const updatePolicySchema = z.object({
  title: z.string().min(2).optional(),
  lastUpdated: z.string().optional(),
  summary: z.string().optional(),
  sections: z.array(
    z.object({
      heading: z.string().min(2),
      body: z.string().min(5),
    })
  ).optional(),
});

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const validated = updatePolicySchema.parse(body);

    const updated = await ContentRepository.savePolicy({
      id,
      ...validated,
    });

    if (!updated) {
      return NextResponse.json({ success: false, error: 'Policy not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, policy: updated });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

