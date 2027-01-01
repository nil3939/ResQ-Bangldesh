import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { query, history = [] } = await req.json();
    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ fallback: true, reason: 'missing_api_key' }, { status: 200 });
    }

    const primaryModel = process.env.OPENROUTER_MODEL || 'google/gemma-4-31b-it:free';
    const fallbackModel = process.env.OPENROUTER_FALLBACK_MODEL || 'nvidia/nemotron-3.5-lightning:free';
    const modelsToTry = Array.from(new Set([primaryModel, fallbackModel].filter(Boolean)));

    const systemPrompt = `You are the Last Hope 24/7 AI Emergency Medical & Disaster Assistant for Bangladesh.
You converse naturally like ChatGPT/Gemini in English, Bengali (বাংলা), or natural Bangladeshi Banglish — strictly match the user's language and NEVER mix in Hindi or Urdu words.
- Always refer to yourself as "Last Hope AI" (never "ResQ").
- If the user says a greeting (e.g., "hi", "hello", "assalamualaikum", "kemon acho") or asks a general question, reply warmly and conversationally, and omit firstAidSteps/prescriptions (set them to []).
- If the user describes a medical symptom, injury, or disaster emergency, provide clear, tailored, empathetic guidance with appropriate triageTag, firstAidSteps, and optional physician-review prescriptions.
- STRICT SAFETY RULE: NEVER prescribe or instruct administering any medicine without a certified MBBS doctor's approval.

Respond ONLY with valid JSON in this exact structure:
{
  "topicLabel": "<short topic title, e.g. 'Greeting' or 'Fever & Chills'>",
  "triageTag": "CRITICAL_RED" | "URGENT_YELLOW" | "STABLE_GREEN" | null,
  "text": "<natural, helpful conversational reply>",
  "warningMessage": "<optional critical warning string or null>",
  "firstAidSteps": [],
  "prescriptions": []
}`;

    const recentHistory = Array.isArray(history)
      ? history.slice(-6).map((m: any) => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: String(m.text || ''),
        }))
      : [];

    for (const model of modelsToTry) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
            'HTTP-Referer': 'https://last-hope-bd.vercel.app',
            'X-Title': 'Last Hope AI Medical Advisor',
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: systemPrompt },
              ...recentHistory,
              { role: 'user', content: query },
            ],
            response_format: { type: 'json_object' },
            temperature: 0.4,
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
              topicLabel: parsed.topicLabel || 'AI Medical Assistant',
              triageTag: ['CRITICAL_RED', 'URGENT_YELLOW', 'STABLE_GREEN'].includes(parsed.triageTag)
                ? parsed.triageTag
                : undefined,
              text: parsed.text || 'How can I help you today?',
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

    return NextResponse.json({ fallback: true, reason: 'api_error' }, { status: 200 });
  } catch {
    return NextResponse.json({ fallback: true, reason: 'server_error' }, { status: 200 });
  }
}
