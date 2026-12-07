import { NextRequest, NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const citizenId = searchParams.get('citizenId') || undefined;
    const members = resqStore.getFamilyCircle(citizenId);
    return NextResponse.json({ success: true, members });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { citizenId, relativeName, relationship, phone, status, lastLocation, district, medicalNote } = body;

    if (!relativeName || !phone) {
      return NextResponse.json({ success: false, error: 'Name and phone are required' }, { status: 400 });
    }

    const member = resqStore.addFamilyMember({
      citizenId: citizenId || 'cit-01',
      relativeName,
      relationship: relationship || 'Relative',
      phone,
      status: status || 'Safe',
      lastLocation: lastLocation || 'Home / District Center',
      district: district || 'Feni',
      medicalNote
    });

    return NextResponse.json({ success: true, member }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, lastLocation } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'ID and status required' }, { status: 400 });
    }

    const updated = resqStore.updateFamilyMemberStatus(id, status, lastLocation);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Member not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, member: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
