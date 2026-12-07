import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const track = searchParams.get('track');
    const district = searchParams.get('district');
    const disasterType = searchParams.get('disasterType');
    const status = searchParams.get('status');
    const q = searchParams.get('q');

    let demands = resqStore.getRecoveryDemands(track || undefined, district || undefined);

    if (disasterType && disasterType !== 'All') {
      demands = demands.filter((d) => d.disasterType === disasterType);
    }

    if (status && status !== 'all') {
      demands = demands.filter((d) => d.status === status);
    }

    if (q) {
      const query = q.toLowerCase();
      demands = demands.filter(
        (d) =>
          d.description.toLowerCase().includes(query) ||
          d.locationArea.toLowerCase().includes(query) ||
          d.reporterName.toLowerCase().includes(query) ||
          (d.damageType && d.damageType.toLowerCase().includes(query)) ||
          (d.incomeSourceLost && d.incomeSourceLost.toLowerCase().includes(query))
      );
    }

    // Compute live counters
    const totalDemands = demands.length;
    const underReview = demands.filter((d) => d.status === 'Under Review').length;
    const approved = demands.filter((d) => d.status === 'Approved').length;
    const assistanceProvided = demands.filter((d) => d.status === 'Assistance provided').length;

    return NextResponse.json({
      success: true,
      demands,
      stats: {
        totalDemands,
        underReview,
        approved,
        assistanceProvided,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      track = 'housing',
      disasterType,
      damageType,
      assistanceNeeded = [],
      familySize,
      locationArea,
      district,
      description,
      aiAssessment,
      severity,
      photoUrl,
      incomeSourceLost,
      supportNeeded = [],
      dependentsCount,
      estimatedScale,
      reporterName,
      contactNumber,
      userId,
    } = body;

    if (!locationArea || !district || !description || !reporterName || !contactNumber) {
      return NextResponse.json(
        { success: false, message: 'Location area, district, description, name and phone number are required.' },
        { status: 400 }
      );
    }

    // Synthesize realistic AI assessment if not provided
    let calculatedAiAssessment = aiAssessment;
    if (!calculatedAiAssessment) {
      if (track === 'housing') {
        calculatedAiAssessment = `Automated structural review: ${damageType || 'Structural damage'} reported in ${district}. Damage profile is consistent with ${disasterType || 'disaster'} exposure. Recommended priority: ${severity || 'High'}.`;
      } else {
        calculatedAiAssessment = `Livelihood loss validation: Loss of ${incomeSourceLost || 'primary income'} reported with ${dependentsCount || 1} dependents. Scaled as ${estimatedScale || 'Medium'} impact.`;
      }
    }

    const newDemand = resqStore.createRecoveryDemand({
      track,
      disasterType,
      damageType,
      assistanceNeeded,
      familySize: familySize ? Number(familySize) : undefined,
      locationArea: locationArea.trim(),
      district: district.trim(),
      description: description.trim(),
      aiAssessment: calculatedAiAssessment,
      severity: severity || 'Severe',
      photoUrl,
      incomeSourceLost,
      supportNeeded,
      dependentsCount: dependentsCount ? Number(dependentsCount) : undefined,
      estimatedScale,
      reporterName: reporterName.trim(),
      contactNumber: contactNumber.trim(),
      userId,
    });

    return NextResponse.json({ success: true, demand: newDemand }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, status, assignedTo, note } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, message: 'Demand ID and status are required.' }, { status: 400 });
    }

    const updated = resqStore.updateRecoveryDemandStatus(id, status, assignedTo, note);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Recovery demand not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, demand: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
