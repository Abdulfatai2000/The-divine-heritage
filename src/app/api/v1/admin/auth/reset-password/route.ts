import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from '@/features/authentication/services/auth-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token, password } = body;

    const result = await AuthService.resetPassword(token, password);

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('[Reset Password API Error]:', error);
    return NextResponse.json(
      { error: 'An unexpected internal error occurred.' },
      { status: 500 }
    );
  }
}

