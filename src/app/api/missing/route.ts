import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district');
    const status = searchParams.get('status');
    const query = searchParams.get('q');

    let reports = resqStore.getMissingPersons();

    if (district && district !== 'All Districts') {
      reports = reports.filter((m) => m.district.toLowerCase() === district.toLowerCase());
    }

    if (status && status !== 'all') {
      reports = reports.filter((m) => m.status === status);
    }

    if (query) {
      const q = query.toLowerCase();
      reports = reports.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.lastSeenLocation.toLowerCase().includes(q) ||
          m.district.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q) ||
          m.contactNumber.includes(q)
      );
    }

    return NextResponse.json({ success: true, reports });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, age, lastSeenLocation, district, description, photoUrl, reporterName, contactNumber } = body;

    if (!name || !lastSeenLocation || !description || !reporterName || !contactNumber) {
      return NextResponse.json(
        { success: false, message: 'Name, last seen location, description, reporter name, and contact are required.' },
        { status: 400 }
      );
    }

    const newReport = resqStore.createMissingPerson({
      name: name.trim(),
      age: Number(age) || 0,
      lastSeenLocation: lastSeenLocation.trim(),
      district: district || 'Feni',
      description: description.trim(),
      photoUrl: photoUrl || undefined,
      reporterName: reporterName.trim(),
      contactNumber: contactNumber.trim(),
    });

    return NextResponse.json({ success: true, report: newReport }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, foundLocation } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: 'Report ID is required.' }, { status: 400 });
    }

    const updated = resqStore.markMissingPersonFound(id, foundLocation);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Missing person record not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, report: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
