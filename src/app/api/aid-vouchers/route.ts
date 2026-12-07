import { NextRequest, NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const phone = searchParams.get('phone') || undefined;

    const vouchers = resqStore.getReliefVouchers(phone);
    const cashAid = resqStore.getCashAidDisbursements(phone);

    return NextResponse.json({
      success: true,
      vouchers,
      cashAid
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
