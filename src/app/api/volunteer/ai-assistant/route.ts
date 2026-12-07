import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { query, location, missionTitle } = await req.json();
    const lower = (query || '').toLowerCase();

    let responseText = "Emergency protocol noted. Keep calm, check your safety harness/life vest, and maintain line-of-sight with your team leader.";
    let actionButtons: { label: string; action: string }[] = [
      { label: 'Share Current GPS', action: 'SHARE_LOCATION' },
      { label: 'Contact Team Leader', action: 'CONTACT_LEADER' }
    ];

    if (lower.includes('water') || lower.includes('rising') || lower.includes('submerged') || lower.includes('flood')) {
      responseText = "⚠️ RAPID WATER SURGE ADVISORY: Move team and evacuees immediately to 2nd floor or designated elevated high-ground shelter. Avoid submerged electrical conduits and fast-flowing currents above knee level.";
      actionButtons = [
        { label: 'Report Emergency Flood Level', action: 'REPORT_FLOOD' },
        { label: 'Request Boat Evacuation', action: 'REQUEST_BOAT' },
        { label: 'Share GPS', action: 'SHARE_LOCATION' }
      ];
    } else if (lower.includes('fuel') || lower.includes('engine') || lower.includes('boat')) {
      responseText = "🚤 FIELD ENGINE/FUEL ADVISORY: Anchor or secure boat safely out of main river current. Broadcast VHF Channel 16 signal or notify nearest Volunteer Base Camp with exact GPS coordinates for fuel resupply.";
      actionButtons = [
        { label: 'Report Equipment Issue', action: 'REPORT_EQUIPMENT' },
        { label: 'Request Fuel Resupply', action: 'REQUEST_FUEL' }
      ];
    } else if (lower.includes('snake') || lower.includes('bite') || lower.includes('medical')) {
      responseText = "🏥 CRITICAL MEDICAL ADVISORY: Immobilize bitten limb below heart level. Keep victim quiet. Do NOT cut wound or apply tourniquet. Dispatch immediate boat to nearest hospital with polyvalent antivenom.";
      actionButtons = [
        { label: 'Call Medical SOS', action: 'CALL_MEDICAL_SOS' },
        { label: 'View First Aid Triage Card', action: 'VIEW_FIRST_AID' }
      ];
    }

    return NextResponse.json({
      reply: responseText,
      actions: actionButtons,
      timestamp: new Date().toLocaleTimeString()
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
