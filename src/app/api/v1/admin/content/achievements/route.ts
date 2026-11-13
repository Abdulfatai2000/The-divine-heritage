import { NextRequest, NextResponse } from 'next/server';
import { ContentRepository } from '@/lib/database/repositories';
import { z } from 'zod';

const achievementSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2, 'Title is required'),
  year: z.string().min(4, 'Year is required'),
  conferringBody: z.string().min(2, 'Conferring body is required'),
  category: z.enum(['LEADERSHIP', 'AUTHORSHIP', 'MINISTRY', 'ACADEMIC', 'HONOR']),
  citation: z.string().min(5, 'Citation statement is required'),
  authenticityStatus: z.enum(['VERIFIED', 'DOCUMENTED', 'PENDING']),
  documentRef: z.string().optional(),
});

export async function GET() {
  try {
    const list = await ContentRepository.getAchievements();
    return NextResponse.json({ success: true, achievements: list });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = achievementSchema.parse(body);

    const saved = await ContentRepository.saveAchievement(validated);
    return NextResponse.json({ success: true, achievement: saved }, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

