import { NextResponse } from 'next/server';
import { newsletterSchema } from '@/lib/validations';
import { addNewsletterSubscriber } from '@/lib/email';
import { NewsletterRepository } from '@/lib/database/repositories';

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = newsletterSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Valid email is required', details: result.error.format() },
        { status: 400 }
      );
    }

    const { email } = result.data;
    await NewsletterRepository.subscribe({ email, source: 'WEBSITE_FOOTER' });
    const isSubscribed = await addNewsletterSubscriber({ email });

    // Return success to client even in dev mode when API key is pending
    return NextResponse.json({
      success: true,
      syncedWithBrevo: isSubscribed,
      message: 'Subscription confirmed. Welcome to The Heritage Dispatch.',
    });
  } catch (error) {
    console.error('[Newsletter API Error]:', error);
    return NextResponse.json(
      { error: 'Subscription failed' },
      { status: 500 }
    );
  }
}
