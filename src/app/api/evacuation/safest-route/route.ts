import { NextRequest, NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';
import { EvacuationTravelMode } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { district = 'Feni', origin = 'Feni Sadar', mode = 'foot' } = body;

    const route = resqStore.calculateSafestRoute(district, origin, mode as EvacuationTravelMode);

    return NextResponse.json({
      success: true,
      route
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district') || 'Feni';
    const mode = (searchParams.get('mode') as EvacuationTravelMode) || 'foot';

    const route = resqStore.calculateSafestRoute(district, undefined, mode);

    return NextResponse.json({
      success: true,
      route
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
