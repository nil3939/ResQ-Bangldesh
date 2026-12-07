import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  const leaderboard = resqStore.getLeaderboard();
  return NextResponse.json({ leaderboard });
}
