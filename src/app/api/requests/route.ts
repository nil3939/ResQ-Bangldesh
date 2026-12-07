import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';
import { calculateAiPriority } from '@/lib/openrouter';
import { PriorityLevel } from '@/types';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const district = searchParams.get('district');
  const status = searchParams.get('status');
  const volunteerId = searchParams.get('volunteerId');
  const citizenId = searchParams.get('citizenId');

  let requests = resqStore.getRequests();

  if (district) requests = requests.filter((r) => r.location.district.toLowerCase() === district.toLowerCase());
  if (status) requests = requests.filter((r) => r.status === status);
  if (volunteerId) requests = requests.filter((r) => r.assignedVolunteerId === volunteerId);
  if (citizenId) requests = requests.filter((r) => r.citizenId === citizenId);

  return NextResponse.json({ requests });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      citizenId,
      citizenName,
      citizenPhone,
      category,
      initialPriority,
      affectedPeople,
      location,
      description,
      evidenceUrls,
      hasChildrenOrElderly,
    } = body;

    // AI Priority scoring
    const aiResult = await calculateAiPriority({
      category: category || 'Rescue',
      affectedPeople: Number(affectedPeople) || 1,
      description: description || '',
      district: location?.district || 'Feni',
      locationAddress: location?.address || '',
      hasChildrenOrElderly: Boolean(hasChildrenOrElderly),
    });

    // Determine final initial priority: prioritize the higher between citizen input & AI calculation
    const priorityRank: Record<PriorityLevel, number> = {
      Low: 1,
      Medium: 2,
      High: 3,
      Critical: 4,
    };

    const cRank = priorityRank[initialPriority as PriorityLevel] || 2;
    const aiRank = priorityRank[aiResult.calculatedPriority];
    const finalPriority: PriorityLevel = aiRank >= cRank ? aiResult.calculatedPriority : (initialPriority as PriorityLevel);

    const newRequest = resqStore.createRequest({
      citizenId: citizenId || 'usr-cit-01',
      citizenName: citizenName || 'Anonymous Citizen',
      citizenPhone: citizenPhone || '+880 1700-000000',
      category: category || 'Rescue',
      initialPriority: initialPriority || 'High',
      aiPriority: aiResult,
      finalPriority,
      affectedPeople: Number(affectedPeople) || 1,
      location: {
        lat: Number(location?.lat) || 23.0159,
        lng: Number(location?.lng) || 91.3976,
        address: location?.address || 'Feni Sadar, Bangladesh',
        district: location?.district || 'Feni',
        landmark: location?.landmark,
      },
      description: description || 'Emergency assistance needed.',
      evidenceUrls: evidenceUrls || [],
    });

    return NextResponse.json({ request: newRequest });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to submit request' }, { status: 500 });
  }
}
