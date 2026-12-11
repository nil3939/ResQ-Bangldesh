import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { query } = await req.json();
    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ fallback: true }, { status: 200 });
    }

    const primaryModel = process.env.OPENROUTER_MODEL || 'google/gemma-4-31b-it:free';
    const fallbackModel = process.env.OPENROUTER_FALLBACK_MODEL || 'nvidia/nemotron-3.5-lightning:free';
    const modelsToTry = Array.from(new Set([primaryModel, fallbackModel].filter(Boolean)));

    const systemPrompt = `You are the ResQ Bangladesh 24/7 AI Emergency Medical Advisor.
You support English, Bengali, and Banglish (e.g., "amr jor", "ami pregmnt", "saape katshe", "pet betha").
STRICT SAFETY RULE: You provide emergency first-aid guidance and triage only. NEVER prescribe or instruct administering any medicine without a certified MBBS doctor's approval. Every suggested medicine MUST be marked for physician review only.

Respond ONLY with valid JSON in this exact structure:
{
  "topicLabel": "<short topic title>",
  "triageTag": "CRITICAL_RED" | "URGENT_YELLOW" | "STABLE_GREEN",
  "text": "<clear, empathetic 2-4 sentence emergency guidance tailored to the exact symptom>",
  "warningMessage": "<optional critical warning string or null>",
  "firstAidSteps": ["<step 1>", "<step 2>", "<step 3>", "<step 4>"],
  "prescriptions": [
    {
      "medicineName": "<name>",
      "dosage": "<general reference / doctor-determined>",
      "instructions": "<safety note>",
      "doctorPermissionRequired": true
    }
  ]
}`;

    for (const model of modelsToTry) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
            'HTTP-Referer': 'https://resq-bangladesh.gov.bd',
            'X-Title': 'ResQ Bangladesh AI Medical Advisor',
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: query },
            ],
            response_format: { type: 'json_object' },
            temperature: 0.2,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) continue;

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) {
          const parsed = JSON.parse(content);
          return NextResponse.json({
            fallback: false,
            model,
            response: {
              topicLabel: parsed.topicLabel || 'Emergency Medical Guidance',
              triageTag: ['CRITICAL_RED', 'URGENT_YELLOW', 'STABLE_GREEN'].includes(parsed.triageTag)
                ? parsed.triageTag
                : 'URGENT_YELLOW',
              text: parsed.text || 'Please consult an attending field physician immediately.',
              warningMessage: parsed.warningMessage || undefined,
              firstAidSteps: Array.isArray(parsed.firstAidSteps) ? parsed.firstAidSteps : [],
              prescriptions: Array.isArray(parsed.prescriptions)
                ? parsed.prescriptions.map((rx: any) => ({
                    medicineName: rx.medicineName || 'Physician-Approved Medication',
                    dosage: rx.dosage || 'As prescribed by MBBS doctor',
                    instructions: rx.instructions || 'Requires certified doctor approval.',
                    doctorPermissionRequired: true,
                  }))
                : [],
            },
          });
        }
      } catch {
        clearTimeout(timeoutId);
      }
    }

    return NextResponse.json({ fallback: true }, { status: 200 });
  } catch {
    return NextResponse.json({ fallback: true }, { status: 200 });
  }
}
