import { NextRequest, NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district') || undefined;
    const verifiedOnly = searchParams.get('verified') === 'true';

    const alerts = resqStore.getAlerts(district, verifiedOnly);
    return NextResponse.json({ success: true, alerts });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const alert = resqStore.createAlert(body);
    return NextResponse.json({ success: true, alert }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Failed to broadcast alert' }, { status: 500 });
  }
}
