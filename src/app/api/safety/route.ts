import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district');
    const query = searchParams.get('q');

    let checkIns = resqStore.getSafetyCheckIns();

    if (district && district !== 'All Districts') {
      checkIns = checkIns.filter((c) => c.district.toLowerCase() === district.toLowerCase());
    }

    if (query) {
      const q = query.toLowerCase();
      checkIns = checkIns.filter(
        (c) =>
          c.fullName.toLowerCase().includes(q) ||
          c.currentLocation.toLowerCase().includes(q) ||
          c.phoneNumber.includes(q) ||
          c.district.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ success: true, checkIns });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, currentLocation, district, phoneNumber, status, notes } = body;

    if (!fullName || !currentLocation || !phoneNumber) {
      return NextResponse.json(
        { success: false, message: 'Full name, current location, and phone number are required.' },
        { status: 400 }
      );
    }

    const newCheckIn = resqStore.createSafetyCheckIn({
      fullName: fullName.trim(),
      currentLocation: currentLocation.trim(),
      district: district || 'Feni',
      phoneNumber: phoneNumber.trim(),
      status: status || 'SAFE',
      notes: notes?.trim() || undefined,
    });

    return NextResponse.json({ success: true, checkIn: newCheckIn }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
