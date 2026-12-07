import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const requestId = searchParams.get('requestId');
  if (!requestId) return NextResponse.json({ messages: [] });
  const messages = resqStore.getMessagesByRequest(requestId);
  return NextResponse.json({ messages });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newMsg = resqStore.addMessage(body);
    return NextResponse.json({ message: newMsg });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to send message' }, { status: 500 });
  }
}
