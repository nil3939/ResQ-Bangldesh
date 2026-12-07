import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  const teams = resqStore.getVolunteerTeams();
  return NextResponse.json({ teams });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newTeam = resqStore.createVolunteerTeam(body);
    return NextResponse.json({ team: newTeam });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { teamId, taskId, status } = await req.json();
    const success = resqStore.updateKanbanTaskStatus(teamId, taskId, status);
    return NextResponse.json({ success });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
