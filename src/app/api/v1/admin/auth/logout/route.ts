import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from '@/features/authentication/services/auth-service';
import { ADMIN_SESSION_COOKIE_NAME } from '@/features/authentication/session';

export async function POST(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get(ADMIN_SESSION_COOKIE_NAME)?.value;

    if (sessionToken) {
      await AuthService.logout(sessionToken);
    }

    const response = NextResponse.json({ success: true });
    response.cookies.delete(ADMIN_SESSION_COOKIE_NAME);
    return response;
  } catch (error) {
    console.error('[Logout API Error]:', error);
    return NextResponse.json(
      { error: 'An unexpected internal error occurred.' },
      { status: 500 }
    );
  }
}

