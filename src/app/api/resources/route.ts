import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  const resources = resqStore.getResources();
  return NextResponse.json({ resources });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, id, quantity } = body;

    if (action === 'allocate') {
      const updated = resqStore.allocateResource(id, Number(quantity));
      if (!updated) return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
      return NextResponse.json({ resource: updated });
    }

    if (action === 'restock') {
      const updated = resqStore.addResourceStock(id, Number(quantity));
      if (!updated) return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
      return NextResponse.json({ resource: updated });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update resources' }, { status: 500 });
  }
}
