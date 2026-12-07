import { NextResponse } from 'next/server';
import { verifyPhotoMatchesDescription } from '@/lib/openrouter';

export async function POST(req: Request) {
  try {
    const { description, photoUrl } = await req.json();
    const result = await verifyPhotoMatchesDescription(description, photoUrl);
    return NextResponse.json({ result });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
