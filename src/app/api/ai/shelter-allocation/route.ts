import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';
import { recommendShelterAllocation } from '@/lib/openrouter';

export async function POST(req: Request) {
  try {
    const shelters = resqStore.getShelters();
    const result = await recommendShelterAllocation(shelters);
    return NextResponse.json({ result });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
