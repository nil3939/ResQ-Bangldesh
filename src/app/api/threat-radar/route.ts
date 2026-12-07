import { NextRequest, NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district') || undefined;

    const riverGauges = resqStore.getRiverGauges(district);
    const weatherRadar = resqStore.getWeatherThreatRadar();

    return NextResponse.json({
      success: true,
      riverGauges,
      weatherRadar
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
