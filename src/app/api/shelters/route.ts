import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const district = searchParams.get('district');
  let shelters = resqStore.getShelters();
  if (district) {
    shelters = shelters.filter((s) => s.district.toLowerCase() === district.toLowerCase());
  }
  return NextResponse.json({ shelters });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newShelter = resqStore.addShelter(body);
    return NextResponse.json({ shelter: newShelter });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to add shelter' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, occupancy } = body;
    const updated = resqStore.updateShelterOccupancy(id, Number(occupancy));
    if (!updated) return NextResponse.json({ error: 'Shelter not found' }, { status: 404 });
    return NextResponse.json({ shelter: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update shelter' }, { status: 500 });
  }
}
