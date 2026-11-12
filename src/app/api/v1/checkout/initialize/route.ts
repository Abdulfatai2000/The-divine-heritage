import { NextResponse } from 'next/server';
import { checkoutSchema } from '@/lib/validations';
import { initializePaystackTransaction } from '@/lib/payments';

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = checkoutSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid checkout payload', details: result.error.format() },
        { status: 400 }
      );
    }

    const { email, items } = result.data;

    // TODO: In full implementation, fetch current live variant prices from database
    // For foundation initialization, compute total kobo safely
    // Zero-trust: price is NEVER taken from client
    const dummyCalculatedTotalKobo = items.reduce(
      (acc, item) => acc + item.quantity * 500000, // ₦5,000 baseline per item
      0
    );

    const reference = `tdh_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    // Call Paystack initialization service
    const paystackResult = await initializePaystackTransaction({
      email,
      amountKobo: dummyCalculatedTotalKobo,
      reference,
      callbackUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/order/${reference}`,
      metadata: {
        orderReference: reference,
        itemCount: items.length,
      },
    });

    return NextResponse.json({
      success: true,
      reference,
      authorizationUrl: paystackResult.authorizationUrl,
    });
  } catch (error) {
    console.error('[Checkout API Error]:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'Checkout initialization failed',
      },
      { status: 500 }
    );
  }
}
