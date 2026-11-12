import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from '@/features/authentication/services/auth-service';
import { ADMIN_SESSION_COOKIE_NAME } from '@/features/authentication/session';
import { env } from '@/lib/config/env';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    const result = await AuthService.login(email, password);

    if (!result.success || !result.sessionToken) {
      return NextResponse.json(
        { error: result.error || 'Invalid credentials' },
        { status: result.isLocked ? 423 : 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
      user: result.user,
    });

    const isProduction = env.NODE_ENV === 'production';
    const maxAge = env.AUTH_SESSION_MAX_AGE || 86400 * 7;

    response.cookies.set({
      name: ADMIN_SESSION_COOKIE_NAME,
      value: result.sessionToken,
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      path: '/',
      maxAge,
    });

    return response;
  } catch (error) {
    console.error('[Login API Error]:', error);
    return NextResponse.json(
      { error: 'An unexpected internal error occurred.' },
      { status: 500 }
    );
  }
}

