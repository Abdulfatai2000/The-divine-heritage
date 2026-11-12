import { NextResponse } from 'next/server';
import { verifyPaystackTransaction } from '@/lib/payments';

export async function POST(request: Request) {
  try {
    const { reference } = await request.json();

    if (!reference || typeof reference !== 'string') {
      return NextResponse.json(
        { error: 'Valid transaction reference is required' },
        { status: 400 }
      );
    }

    const verification = await verifyPaystackTransaction(reference);

    return NextResponse.json({
      success: true,
      status: verification.status,
      reference: verification.reference,
      amountKobo: verification.amountKobo,
      paidAt: verification.paidAt,
    });
  } catch (error) {
    console.error('[Payment Verification API Error]:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'Verification failed',
      },
      { status: 500 }
    );
  }
}
