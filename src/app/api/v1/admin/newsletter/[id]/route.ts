import { NextRequest, NextResponse } from 'next/server';
import { NewsletterRepository } from '@/lib/database/repositories';

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const subscribers = await NewsletterRepository.getAll();
    const sub = subscribers.find((s) => s.id === id);

    if (!sub) {
      return NextResponse.json({ success: false, error: 'Subscriber not found' }, { status: 404 });
    }

    if (body.action === 'UNSUBSCRIBE') {
      await NewsletterRepository.unsubscribe(sub.email);
    } else if (body.action === 'RESUBSCRIBE') {
      await NewsletterRepository.subscribe({ email: sub.email, fullName: sub.fullName });
    }

    const updated = await NewsletterRepository.findByEmail(sub.email);
    return NextResponse.json({ success: true, subscriber: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const success = await NewsletterRepository.delete(id);

    if (!success) {
      return NextResponse.json({ success: false, error: 'Subscriber not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

