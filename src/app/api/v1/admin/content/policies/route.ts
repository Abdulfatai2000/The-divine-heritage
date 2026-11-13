import { NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';

export async function GET() {
  try {
    const list = await ContentRepository.getPolicies();
    return NextResponse.json({ success: true, policies: list });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

