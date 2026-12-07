import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  const modules = resqStore.getTrainingModules();
  return NextResponse.json({ modules });
}

export async function POST(req: Request) {
  try {
    const { userId, moduleId } = await req.json();
    if (!userId || !moduleId) {
      return NextResponse.json({ error: 'userId and moduleId required' }, { status: 400 });
    }
    const result = resqStore.completeTrainingQuiz(userId, moduleId);
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
