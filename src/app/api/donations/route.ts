import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';

export async function GET() {
  try {
    const donations = resqStore.getMonetaryDonations();
    const ledger = resqStore.getDonationLedger();
    const inKindPledges = resqStore.getInKindPledges();

    // Calculate live totals
    const totalRaised = donations.reduce((sum, d) => sum + d.amount, 1202000); // base + live donations
    const campaignGoal = 2500000;
    const totalDonors = donations.length + 6;

    // Focus areas breakdown
    const focusAreas = [
      { name: 'General Relief Fund', raised: 412500, goal: 800000, color: 'bg-blue-600' },
      { name: 'Flood Relief — Sylhet', raised: 298000, goal: 500000, color: 'bg-rose-600' },
      { name: "Cyclone Relief — Cox's Bazar", raised: 176500, goal: 400000, color: 'bg-amber-600' },
      { name: 'Shelter Rebuilding', raised: 221000, goal: 450000, color: 'bg-emerald-600' },
      { name: 'Medical Aid & Supplies', raised: 94000, goal: 350000, color: 'bg-indigo-600' },
    ];

    // In-kind stats
    const totalInKindPledges = inKindPledges.length;
    const inKindReceived = inKindPledges.filter((p) => p.status === 'Received').length;
    const inKindAwaiting = inKindPledges.filter((p) => p.status === 'Pledged').length;
    const uniqueCategories = new Set(inKindPledges.map((p) => p.category)).size;

    return NextResponse.json({
      success: true,
      donations,
      ledger,
      inKindPledges,
      campaign: {
        title: 'Nationwide Monsoon Relief 2026',
        totalRaised,
        campaignGoal,
        totalDonors,
        focusAreas,
      },
      inKindStats: {
        totalPledges: totalInKindPledges,
        categoriesCovered: uniqueCategories,
        received: inKindReceived,
        awaiting: inKindAwaiting,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const action = body.action || 'monetary';

    if (action === 'inkind') {
      const { category, itemDescription, quantity, unit, donorName, contactNumber, district, handoverMethod } = body;

      if (!category || !itemDescription || !donorName || !contactNumber || !district) {
        return NextResponse.json(
          { success: false, message: 'Category, description, name, contact and district are required.' },
          { status: 400 }
        );
      }

      const newPledge = resqStore.createInKindPledge({
        category,
        itemDescription: itemDescription.trim(),
        quantity: Number(quantity) || 1,
        unit: unit || 'units',
        donorName: donorName.trim(),
        contactNumber: contactNumber.trim(),
        district: district.trim(),
        handoverMethod: handoverMethod || 'I can drop it off',
      });

      return NextResponse.json({ success: true, pledge: newPledge }, { status: 201 });
    } else {
      // Monetary donation
      const { amount, focusArea, donorName, email, phone, paymentMethod, message, isAnonymous } = body;

      if (!amount || !focusArea || !donorName || !phone) {
        return NextResponse.json(
          { success: false, message: 'Amount, focus area, donor name and phone are required.' },
          { status: 400 }
        );
      }

      const dummyTxn =
        paymentMethod === 'bKash'
          ? `BK-${Math.floor(10000000 + Math.random() * 90000000)}`
          : paymentMethod === 'Nagad'
          ? `NG-${Math.floor(10000000 + Math.random() * 90000000)}`
          : `CRD-${Math.floor(1000000 + Math.random() * 9000000)}`;

      const newDonation = resqStore.createMonetaryDonation({
        amount: Number(amount),
        focusArea,
        donorName: donorName.trim(),
        email: email?.trim() || 'receipt@resq.gov.bd',
        phone: phone.trim(),
        paymentMethod: paymentMethod || 'bKash',
        message: message?.trim() || undefined,
        isAnonymous: Boolean(isAnonymous),
        transactionId: dummyTxn,
      });

      return NextResponse.json({ success: true, donation: newDonation }, { status: 201 });
    }
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
