import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from '@/features/authentication/services/auth-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    const result = await AuthService.requestPasswordReset(email);

    return NextResponse.json(result);
  } catch (error) {
    console.error('[Forgot Password API Error]:', error);
    return NextResponse.json(
      { error: 'An unexpected internal error occurred.' },
      { status: 500 }
    );
  }
}

