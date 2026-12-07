import { NextResponse } from 'next/server';
import { suggestTypeAndSeverity } from '@/lib/openrouter';

export async function POST(req: Request) {
  try {
    const { description } = await req.json();
    const result = await suggestTypeAndSeverity(description);
    return NextResponse.json({ result });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
