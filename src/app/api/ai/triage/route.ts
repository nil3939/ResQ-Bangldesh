import { NextResponse } from 'next/server';
import { calculateAiPriority } from '@/lib/openrouter';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = await calculateAiPriority(body);
    return NextResponse.json({ result });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'AI Triage failed' }, { status: 500 });
  }
}
