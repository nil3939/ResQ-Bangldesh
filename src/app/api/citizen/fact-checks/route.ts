import { NextRequest, NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  try {
    const factChecks = resqStore.getFactChecks();
    return NextResponse.json({ success: true, factChecks });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
