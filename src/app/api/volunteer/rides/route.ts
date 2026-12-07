import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  const rides = resqStore.getVolunteerRides();
  return NextResponse.json({ rides });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newRide = resqStore.offerVolunteerRide(body);
    return NextResponse.json({ ride: newRide });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { rideId, passengerId } = await req.json();
    const result = resqStore.bookRideSeat(rideId, passengerId);
    if (!result.success) {
      return NextResponse.json(result, { status: 400 });
    }
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
