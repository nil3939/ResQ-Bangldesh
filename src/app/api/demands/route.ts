import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  try {
    const demands = resqStore.getDemands();
    return NextResponse.json({ demands });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { requestingFor, requesterName, familySize, shelterName, district, contactNumber, locationArea, resourceNeeded, quantity } = body;

    if (!requesterName || !district || !resourceNeeded) {
      return NextResponse.json({ error: 'Missing required demand fields' }, { status: 400 });
    }

    const demand = resqStore.createDemand({
      requestingFor: requestingFor || 'family',
      requesterName,
      familySize: familySize ? Number(familySize) : undefined,
      shelterName,
      district,
      contactNumber: contactNumber || '+880 1800-000000',
      locationArea: locationArea || district,
      resourceNeeded,
      quantity: quantity || 1,
    });

    return NextResponse.json({ demand }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
