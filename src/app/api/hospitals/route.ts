import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const district = searchParams.get('district');
  let hospitals = resqStore.getHospitals();
  if (district) {
    hospitals = hospitals.filter((h) => h.district.toLowerCase() === district.toLowerCase());
  }
  return NextResponse.json({ hospitals });
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, availableBeds, availableIcuBeds } = body;
    const updated = resqStore.updateHospitalBeds(id, Number(availableBeds), Number(availableIcuBeds));
    if (!updated) return NextResponse.json({ error: 'Hospital not found' }, { status: 404 });
    return NextResponse.json({ hospital: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update hospital' }, { status: 500 });
  }
}
