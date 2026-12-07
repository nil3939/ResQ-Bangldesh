import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  const reports = resqStore.getFieldReports();
  return NextResponse.json({ reports });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const report = resqStore.submitFieldReport(body);
    return NextResponse.json({ report });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
