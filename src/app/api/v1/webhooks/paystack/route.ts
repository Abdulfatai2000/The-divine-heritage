import { NextResponse } from 'next/server';
import { verifyPaystackWebhookSignature } from '@/lib/payments';

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-paystack-signature');

    // 1. Signature Verification
    if (!verifyPaystackWebhookSignature(rawBody, signature)) {
      return NextResponse.json(
        { error: 'Invalid webhook signature' },
        { status: 401 }
      );
    }

    const event = JSON.parse(rawBody);

    // 2. Event Handling
    switch (event.event) {
      case 'charge.success': {
        const { reference, amount } = event.data;
        // TODO: Idempotent payment processing:
        // 1. Check if order with reference is already marked PAID in database
        // 2. If already PAID, return 200 OK immediately
        // 3. If not, transition order status to PAID
        // 4. If order contains digital assets, generate DownloadEntitlements
        // 5. Send order confirmation email via Brevo
        console.log(`[Paystack Webhook]: Payment successful for ${reference} (₦${amount / 100})`);
        break;
      }
      default:
        console.log(`[Paystack Webhook]: Unhandled event ${event.event}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('[Paystack Webhook Processing Error]:', error);
    return NextResponse.json(
      { error: 'Webhook processing error' },
      { status: 500 }
    );
  }
}
