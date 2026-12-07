import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  const hazards = resqStore.getHazards();
  return NextResponse.json({ hazards });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const hazard = resqStore.createHazard(body);
    return NextResponse.json({ hazard });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to report hazard' }, { status: 500 });
  }
}
