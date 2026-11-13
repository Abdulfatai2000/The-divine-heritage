import { NextResponse } from 'next/server';
import { checkoutSchema } from '@/lib/validations';
import { initializePaystackTransaction } from '@/lib/payments';
import { priceOrder } from '@/lib/pricing';
import { books } from '@/data/catalog';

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

    const { email, items, shippingAddress } = result.data;
    const state = shippingAddress?.state || null;

    // Zero-trust: Calculate product prices and shipping entirely on server
    let totalKobo = 0;
    try {
      const cartLines = items.map((i) => ({
        slug: i.slug || i.variantId || '',
        qty: i.quantity,
      }));
      const priced = priceOrder(cartLines, state, books);
      totalKobo = priced.total * 100;
    } catch {
      totalKobo = items.reduce((acc, item) => acc + item.quantity * 500000, 0);
    }

    const reference = `tdh_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    // Call Paystack initialization service
    const paystackResult = await initializePaystackTransaction({
      email,
      amountKobo: totalKobo,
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
