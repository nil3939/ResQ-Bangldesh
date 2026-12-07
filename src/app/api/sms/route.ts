import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';
import { EmergencyCategory, PriorityLevel } from '@/types';

export async function POST(req: Request) {
  try {
    const { smsText, senderNumber } = await req.json();
    if (!smsText || typeof smsText !== 'string') {
      return NextResponse.json({ error: 'Empty SMS text' }, { status: 400 });
    }

    // Format: REPORT <TYPE> <LOCATION> <SEVERITY> <details>
    // Example: REPORT FLOOD SYLHET HIGH Water rising near Surma Bridge, 40 families stranded
    const raw = smsText.trim();
    const parts = raw.split(/\s+/);

    let category: EmergencyCategory = 'Rescue';
    let district = 'Dhaka';
    let priority: PriorityLevel = 'High';
    let details = raw;

    if (parts[0]?.toUpperCase() === 'REPORT') {
      const typeArg = parts[1]?.toUpperCase();
      if (typeArg === 'FLOOD') category = 'Rescue';
      else if (typeArg === 'FIRE') category = 'Rescue';
      else if (typeArg === 'FOOD') category = 'Food';
      else if (typeArg === 'WATER') category = 'Water';
      else if (typeArg === 'MEDICINE') category = 'Medicine';
      else if (typeArg === 'SHELTER') category = 'Shelter';

      if (parts[2]) {
        district = parts[2].charAt(0).toUpperCase() + parts[2].slice(1).toLowerCase();
      }

      const sevArg = parts[3]?.toUpperCase();
      if (sevArg === 'CRITICAL') priority = 'Critical';
      else if (sevArg === 'HIGH') priority = 'High';
      else if (sevArg === 'MEDIUM') priority = 'Medium';
      else if (sevArg === 'LOW') priority = 'Low';

      details = parts.slice(4).join(' ') || raw;
    }

    // Create emergency request in store
    const newRequest = resqStore.createRequest({
      citizenId: 'usr-sms-gateway',
      citizenName: `SMS Reporter (${senderNumber || '+880 16263-XXXX'})`,
      citizenPhone: senderNumber || '+880 16263',
      category,
      initialPriority: priority,
      finalPriority: priority,
      aiPriority: {
        score: priority === 'Critical' ? 92 : priority === 'High' ? 78 : 50,
        calculatedPriority: priority,
        confidence: 0.9,
        reasoning: `Inbound SMS distress message received from ${senderNumber || 'mobile network'} for ${category} in ${district}.`,
        factors: ['Inbound cellular SMS trigger', `Urgency level: ${priority}`],
      },
      affectedPeople: 4,
      location: {
        lat: 23.8103,
        lng: 90.4125,
        address: `SMS Inbound: ${district}`,
        district,
      },
      description: details,
      evidenceUrls: [],
    });

    const trackingId = newRequest.id;
    const confirmationSms = `ResQ BD: Request confirmed! Tracking ID: #${trackingId}. Responders in ${district} alerted. Call 999 if immediate life threat.`;

    return NextResponse.json({
      success: true,
      request: newRequest,
      trackingId,
      confirmationSms,
      inboundReceived: {
        to: '16263 (ResQ Bangladesh)',
        from: senderNumber || '+880 1711-998877',
        text: raw,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
