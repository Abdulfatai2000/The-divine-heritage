import { NextRequest, NextResponse } from 'next/server';
import { EnquiryRepository, EnquiryStatus } from '@/lib/database/repositories';
import { z } from 'zod';

const updateSchema = z.object({
  status: z.enum(['NEW', 'READ', 'IN_PROGRESS', 'RESOLVED', 'ARCHIVED']).optional(),
  replyMessage: z.string().optional(),
  adminNotes: z.string().optional(),
});

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const enquiry = await EnquiryRepository.getById(id);

    if (!enquiry) {
      return NextResponse.json({ success: false, error: 'Enquiry not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, enquiry });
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
    const validated = updateSchema.parse(body);

    let enquiry = await EnquiryRepository.getById(id);
    if (!enquiry) {
      return NextResponse.json({ success: false, error: 'Enquiry not found' }, { status: 404 });
    }

    if (validated.status) {
      enquiry = await EnquiryRepository.updateStatus(id, validated.status as EnquiryStatus);
    }

    if (validated.replyMessage) {
      enquiry = await EnquiryRepository.addReply(id, validated.replyMessage);
    }

    if (validated.adminNotes !== undefined) {
      enquiry = await EnquiryRepository.updateNotes(id, validated.adminNotes);
    }

    return NextResponse.json({ success: true, enquiry });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

