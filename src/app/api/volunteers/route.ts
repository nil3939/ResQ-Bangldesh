import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const district = searchParams.get('district');
  const availability = searchParams.get('availability');

  let volunteers = resqStore.getUsers().filter((u) => u.role === 'volunteer');

  if (district) {
    volunteers = volunteers.filter((v) => v.district.toLowerCase() === district.toLowerCase());
  }
  if (availability) {
    volunteers = volunteers.filter((v) => v.availability === availability);
  }

  return NextResponse.json({ volunteers });
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { action, userId, availability, lat, lng, isVerified } = body;

    if (action === 'availability') {
      const updated = resqStore.updateUserAvailability(userId, availability);
      return NextResponse.json({ volunteer: updated });
    }

    if (action === 'location') {
      const updated = resqStore.updateVolunteerLocation(userId, Number(lat), Number(lng));
      return NextResponse.json({ volunteer: updated });
    }

    if (action === 'verify') {
      const updated = resqStore.verifyVolunteer(userId, Boolean(isVerified));
      return NextResponse.json({ volunteer: updated });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Volunteer update failed' }, { status: 500 });
  }
}
