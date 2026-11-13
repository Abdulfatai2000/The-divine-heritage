import { NextRequest, NextResponse } from 'next/server';
import { EnquiryRepository } from '@/lib/database/repositories';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || undefined;
    const category = searchParams.get('category') || undefined;
    const search = searchParams.get('search') || undefined;

    const list = await EnquiryRepository.getAll({ status, category, search });
    return NextResponse.json({ success: true, enquiries: list });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

