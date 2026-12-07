import { NextRequest, NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district') || undefined;
    const reports = resqStore.getWaterDepthReports(district);
    return NextResponse.json({ success: true, reports });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { citizenName, district, locationArea, depthTag, trend, notes } = body;

    if (!depthTag || !locationArea) {
      return NextResponse.json({ success: false, error: 'depthTag and locationArea required' }, { status: 400 });
    }

    let depthInFeet = 1.5;
    if (depthTag.includes('0.5')) depthInFeet = 0.5;
    else if (depthTag.includes('1.5')) depthInFeet = 1.5;
    else if (depthTag.includes('3.0')) depthInFeet = 3.0;
    else if (depthTag.includes('4.5')) depthInFeet = 4.5;
    else if (depthTag.includes('8+')) depthInFeet = 8.5;

    const newReport = resqStore.createWaterDepthReport({
      citizenName: citizenName || 'Anonymous Citizen',
      district: district || 'Feni',
      locationArea,
      depthTag,
      depthInFeet,
      trend: trend || 'Rising',
      notes
    });

    return NextResponse.json({ success: true, report: newReport }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
