import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const bloodGroup = searchParams.get('bloodGroup');
    const district = searchParams.get('district');
    const type = searchParams.get('type'); // 'requests' | 'donors' | 'stocks' | 'all'

    let requests = resqStore.getBloodRequests();
    let donors = resqStore.getBloodDonors();
    let stocks = resqStore.getInstitutionalBloodStocks(district || undefined);

    if (bloodGroup && bloodGroup !== 'All') {
      requests = requests.filter((r) => r.bloodGroup === bloodGroup);
      donors = donors.filter((d) => d.bloodGroup === bloodGroup);
    }

    if (district && district !== 'All Districts' && district !== 'All') {
      requests = requests.filter((r) => r.district.toLowerCase() === district.toLowerCase());
      donors = donors.filter((d) => d.district.toLowerCase() === district.toLowerCase());
    }

    if (type === 'requests') {
      return NextResponse.json({ success: true, requests });
    }
    if (type === 'donors') {
      return NextResponse.json({ success: true, donors });
    }
    if (type === 'stocks') {
      return NextResponse.json({ success: true, stocks });
    }

    return NextResponse.json({ success: true, requests, donors, stocks });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const action = body.action || (body.type === 'donor' ? 'register_donor' : 'create_request');

    if (action === 'register_donor') {
      const {
        name,
        bloodGroup,
        district,
        area,
        contactNumber,
        availability,
        userId,
        lastDonationDate,
        totalDonationsCount,
        isAvailableNightCall
      } = body;

      if (!name || !bloodGroup || !district || !contactNumber) {
        return NextResponse.json(
          { success: false, message: 'Name, blood group, district, and contact number are required.' },
          { status: 400 }
        );
      }

      const donor = resqStore.registerBloodDonor({
        name: name.trim(),
        bloodGroup,
        district: district.trim(),
        area: area?.trim() || undefined,
        contactNumber: contactNumber.trim(),
        availability: availability || 'Available',
        userId: userId || undefined,
        lastDonationDate: lastDonationDate || undefined,
        totalDonationsCount: Number(totalDonationsCount) || 1,
        isAvailableNightCall: isAvailableNightCall ?? true
      });

      return NextResponse.json({ success: true, donor }, { status: 201 });
    }

    if (action === 'update_availability') {
      const { donorId, availability, isNightCall } = body;
      if (!donorId) {
        return NextResponse.json({ success: false, message: 'donorId is required.' }, { status: 400 });
      }

      const updated = resqStore.updateDonorAvailability(donorId, availability, isNightCall);
      if (!updated) {
        return NextResponse.json({ success: false, message: 'Donor not found.' }, { status: 404 });
      }

      return NextResponse.json({ success: true, donor: updated });
    }

    if (action === 'respond') {
      const { requestId } = body;
      if (!requestId) {
        return NextResponse.json({ success: false, message: 'requestId is required.' }, { status: 400 });
      }

      const updated = resqStore.respondToBloodRequest(requestId);
      if (!updated) {
        return NextResponse.json({ success: false, message: 'Blood request not found.' }, { status: 404 });
      }

      return NextResponse.json({ success: true, request: updated });
    }

    // Default: create_request
    const {
      bloodGroup,
      unitsNeeded,
      urgency,
      patientName,
      district,
      hospitalLocation,
      contactNumber,
      requesterId,
      requesterRole
    } = body;

    if (!bloodGroup || !patientName || !hospitalLocation || !contactNumber) {
      return NextResponse.json(
        { success: false, message: 'Patient name, blood group, hospital location, and contact number are required.' },
        { status: 400 }
      );
    }

    const newRequest = resqStore.createBloodRequest({
      bloodGroup,
      unitsNeeded: Number(unitsNeeded) || 1,
      urgency: urgency || 'Critical',
      patientName: patientName.trim(),
      district: district || 'Dhaka',
      hospitalLocation: hospitalLocation.trim(),
      contactNumber: contactNumber.trim(),
      requesterId: requesterId || undefined,
      requesterRole: requesterRole || undefined,
    });

    return NextResponse.json({ success: true, request: newRequest }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
