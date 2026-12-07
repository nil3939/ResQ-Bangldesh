import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  const shifts = resqStore.getVolunteerShifts();
  return NextResponse.json({ shifts });
}

export async function POST(req: Request) {
  try {
    const { userId, userName, shiftId } = await req.json();
    if (!userId || !shiftId) {
      return NextResponse.json({ error: 'userId and shiftId required' }, { status: 400 });
    }
    const result = resqStore.bookVolunteerShift(userId, userName || 'Volunteer', shiftId);
    if (!result.success) {
      return NextResponse.json(result, { status: 409 });
    }
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
