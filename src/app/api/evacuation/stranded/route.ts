import { NextRequest, NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { citizenName, citizenPhone, district = 'Feni', routeId, currentCoords, notes } = body;

    if (!citizenName || !currentCoords) {
      return NextResponse.json({ success: false, error: 'Name and currentCoords are required' }, { status: 400 });
    }

    const report = resqStore.createStrandedReport({
      citizenName,
      citizenPhone: citizenPhone || '+880 1700-000001',
      district,
      routeId,
      currentCoords,
      notes: notes || 'Water rose rapidly; cut off from high ground.'
    });

    return NextResponse.json({
      success: true,
      report,
      message: 'High-priority distress ping broadcasted to local army and speedboat rescue coordinators!'
    }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
