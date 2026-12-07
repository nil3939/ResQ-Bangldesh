import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const request = resqStore.getRequestById(params.id);
  if (!request) {
    return NextResponse.json({ error: 'Request not found' }, { status: 404 });
  }
  return NextResponse.json({ request });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const { status, assignedVolunteerId, assignedVolunteerName, assignedVolunteerPhone, assignedTeam, estimatedResponseTimeMinutes, completionProof, feedback, finalPriority } = body;

    const updated = resqStore.updateRequestStatus(params.id, status, {
      assignedVolunteerId,
      assignedVolunteerName,
      assignedVolunteerPhone,
      assignedTeam,
      estimatedResponseTimeMinutes,
      completionProof,
      feedback,
      finalPriority,
    });

    if (!updated) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 });
    }

    return NextResponse.json({ request: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update request' }, { status: 500 });
  }
}
