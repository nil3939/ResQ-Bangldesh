'use client';

import React, { useState } from 'react';
import {
  Stethoscope,
  Send,
  Bot,
  User,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Pill,
  HeartPulse,
  Sparkles,
  PhoneCall,
  Lock,
  UserCheck,
  Activity,
  Flame,
  Waves,
  Zap,
  Eye,
  Thermometer,
  Wind,
  Heart,
  Baby
} from 'lucide-react';

interface PrescriptionItem {
  medicineName: string;
  dosage: string;
  instructions: string;
  doctorPermissionRequired: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  triageTag?: 'CRITICAL_RED' | 'URGENT_YELLOW' | 'STABLE_GREEN';
  topicLabel?: string;
  prescriptions?: PrescriptionItem[];
  warningMessage?: string;
  firstAidSteps?: string[];
}

export default function AiMedicalDoctorAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Hello, I am the ResQ 24/7 AI Emergency Medical Advisor. I provide real-time first-aid guidance, symptom triage, and medical decision support for field emergency conditions. IMPORTANT: I provide guidance only — no medication should ever be administered without a certified medical doctor’s permission and supervision.',
      timestamp: 'Just now',
      triageTag: 'STABLE_GREEN',
      topicLabel: 'Emergency First-Aid Support'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickPresets = [
    {
      label: 'Fever & Chills (Jor / জ্বর)',
      query: 'amr jor and high temperature in flood shelter'
    },
    {
      label: 'Emergency Pregnancy (Pregmnt / গর্ভধারণ)',
      query: 'ami pregmnt having labor pain and contractions in shelter'
    },
    {
      label: 'Snakebite First-Aid (Saap / সাপ)',
      query: 'saape katshe in flood water. What immediate first-aid?'
    },
    {
      label: 'Waterborne Diarrhea / Cholera',
      query: 'patient has severe watery diarrhea pet betha and vomiting'
    },
    {
      label: 'Thermal Burn & Fire Scald',
      query: 'agun laging burnt hands with hot water scalding'
    },
    {
      label: 'Drowning & CPR Protocol',
      query: 'panite duba victim pulled out unconscious not breathing'
    },
    {
      label: 'Bone Fracture Splinting',
      query: 'haddi vanga arm fracture after falling off wall'
    },
    {
      label: 'Electrocution & Shock',
      query: 'current shock from submerged power wire in water'
    }
  ];

  const generateMedicalResponse = (query: string): ChatMessage => {
    const lower = query.toLowerCase();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. FEVER / JOR CLUSTER (amr jor, fever, temp, kash, shordi)
    if (
      lower.includes('jor') ||
      lower.includes('fev') ||
      lower.includes('fever') ||
      lower.includes('temp') ||
      lower.includes('kash') ||
      lower.includes('shordi') ||
      lower.includes('matha betha') ||
      lower.includes('chill')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Acute Fever & Temperature Management (Jor / জ্বর)',
        text: 'FEVER & HIGH TEMPERATURE PROTOCOL (জ্বর ও শরীরের তাপমাত্রা কমানোর নির্দেশিকা): Tepid water sponging on forehead, neck, and armpits is essential. Keep the patient in a cool, well-ventilated sheltered area. Ensure continuous oral fluid intake to prevent dehydration.',
        timestamp: time,
        triageTag: lower.includes('104') || lower.includes('convulsion') || lower.includes('seizure') ? 'CRITICAL_RED' : 'STABLE_GREEN',
        warningMessage: 'If fever exceeds 103°F, is accompanied by a stiff neck, severe abdominal pain, or bleeding gums (dengue risk), seek immediate physician evaluation.',
        firstAidSteps: [
          'Perform tepid (lukewarm) water sponging over forehead, neck, and chest',
          'Dress patient in lightweight breathable cotton clothes',
          'Encourage drinking small sips of clean water or ORS frequently',
          'Monitor body temperature every 2 hours'
        ],
        prescriptions: [
          {
            medicineName: 'Paracetamol 500mg (Adult) / Syrup (Child)',
            dosage: '500mg every 6 hours after food (Max 4g/day)',
            instructions: 'Antipyretic for fever & body pain. Avoid aspirin or ibuprofen if dengue is suspected.',
            doctorPermissionRequired: true
          },
          {
            medicineName: 'Oral Rehydration Solution (ORS)',
            dosage: 'Sip 1-2 Liters daily',
            instructions: 'Prevents dehydration caused by high fever sweating.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 2. PREGNANCY / MATERNITY / PREGMNT CLUSTER (preg, pregmnt, gorbho, baccha, baby, labor, labour, pregnant, delivery)
    if (
      lower.includes('preg') ||
      lower.includes('pregmnt') ||
      lower.includes('preganat') ||
      lower.includes('gorbho') ||
      lower.includes('gorbhoboti') ||
      lower.includes('baccha') ||
      lower.includes('baby') ||
      lower.includes('labor') ||
      lower.includes('labour') ||
      lower.includes('pregnant') ||
      lower.includes('delivery') ||
      lower.includes('ma') ||
      lower.includes('mother')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Emergency Maternity & Pregnancy Care (Pregnancy / গর্ভধারণ)',
        text: 'EMERGENCY MATERNITY & PREGNANCY PROTOCOL (গর্ভবতী মা ও প্রসবকালীন নির্দেশিকা): Place the pregnant mother in a comfortable semi-reclined or left-side position to optimize oxygen flow to the baby. Keep mother calm, warm, and hydrated.',
        timestamp: time,
        triageTag: lower.includes('bleed') || lower.includes('pain') || lower.includes('contraction') ? 'CRITICAL_RED' : 'URGENT_YELLOW',
        warningMessage: 'CRITICAL: If contractions are <5 mins apart, fluid has broken, or severe vaginal bleeding occurs, request immediate Emergency Maternity Boat Dispatch to transport to Upazila Health Complex.',
        firstAidSteps: [
          'Support mother on clean dry sheets in a semi-reclined or left-side position',
          'Prepare clean warm towels, sterile gloves, clean cord ties, and razor',
          'Encourage deep slow breathing during contractions',
          'After delivery, place baby skin-to-skin on mother’s chest immediately and wrap warmly'
        ],
        prescriptions: [
          {
            medicineName: 'Oxytocin 10 IU IM Injection',
            dosage: '10 units IM immediately post-delivery',
            instructions: 'Prevents postpartum hemorrhage. Must be administered by skilled midwife or doctor.',
            doctorPermissionRequired: true
          },
          {
            medicineName: 'Iron & Folic Acid Supplements',
            dosage: '1 tablet daily after food',
            instructions: 'Antenatal care supplement to prevent anemia during pregnancy.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 3. SNAKEBITE CLUSTER (saap, shap, kamor, snake, bite, venom, bish, katshe)
    if (
      lower.includes('saap') ||
      lower.includes('shap') ||
      lower.includes('kamor') ||
      lower.includes('snake') ||
      lower.includes('bite') ||
      lower.includes('venom') ||
      lower.includes('bish') ||
      lower.includes('katshe')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Snakebite Emergency Protocol (Saap / সাপের কামড়)',
        text: 'SNAKEBITE FIRST-AID PROTOCOL (সাপের কামড়ের জন্য প্রাথমিক চিকিৎসা): Keep the victim completely still and calm to slow venom circulation. Immobilize the bitten limb using a rigid splint (wood/bamboo) and soft bandage below heart level.',
        timestamp: time,
        triageTag: 'CRITICAL_RED',
        warningMessage: 'CRITICAL WARNING: DO NOT cut the wound, DO NOT suck out venom, and DO NOT apply a tight tourniquet. Transport immediately to an Upazila Health Complex for Polyvalent Anti-Venom IV.',
        firstAidSteps: [
          'Keep patient strictly still and reassure them to prevent rapid pulse',
          'Immobilize bitten limb with a rigid splint and broad bandage',
          'Gently wash bite area with clean water without rubbing',
          'Mark swelling advancement line with a pen every 15 minutes'
        ],
        prescriptions: [
          {
            medicineName: 'Polyvalent Anti-Venom IV',
            dosage: '10 Vials IV Infusion',
            instructions: 'Administer intravenously over 1 hour under physician supervision in health facility.',
            doctorPermissionRequired: true
          },
          {
            medicineName: 'Tetanus Toxoid Injection',
            dosage: '0.5 ml IM Single Dose',
            instructions: 'Intramuscular injection to prevent secondary bacterial tetanus.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 4. DIARRHEA / CHOLERA / VOMIT CLUSTER (diarrhea, diaroya, cholera, pet betha, patla paykhana, vomit, bomi, loose motion, ors, saline)
    if (
      lower.includes('diarrhea') ||
      lower.includes('diaroya') ||
      lower.includes('cholera') ||
      lower.includes('pet betha') ||
      lower.includes('patla paykhana') ||
      lower.includes('vomit') ||
      lower.includes('bomi') ||
      lower.includes('loose motion') ||
      lower.includes('ors') ||
      lower.includes('saline')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Waterborne Diarrhea & Cholera Protocol (পাতলা পায়খানা ও কলেরা)',
        text: 'WATERBORNE DIARRHEA & CHOLERA PROTOCOL: Begin oral rehydration therapy immediately to replace lost fluids and electrolytes. Mix 1 full packet of ORS in 1 Liter of safe clean water.',
        timestamp: time,
        triageTag: lower.includes('severe') || lower.includes('unconscious') || lower.includes('lethargy') ? 'CRITICAL_RED' : 'URGENT_YELLOW',
        warningMessage: 'If patient is unable to drink or exhibits severe dehydration (sunken eyes, skin tenting, no urine output), request emergency IV Cholera Saline in health tent.',
        firstAidSteps: [
          'Mix 1 ORS packet in exactly 1 Liter of clean safe drinking water',
          'Sip ORS solution constantly after every loose stool',
          'Continue soft easily digestible foods (rice porridge, bananas)',
          'Wash hands thoroughly with soap before handling food or water'
        ],
        prescriptions: [
          {
            medicineName: 'Oral Rehydration Saline (ORS Oralytes)',
            dosage: '1 Packet per 1L safe water after every stool',
            instructions: 'Life-saving rehydration therapy. Sip continuously.',
            doctorPermissionRequired: true
          },
          {
            medicineName: 'Zinc Sulfate 20mg Tablets (For Children)',
            dosage: '20mg daily for 10-14 days',
            instructions: 'Reduces duration and severity of diarrheal episodes in pediatric patients.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 5. CUT / WOUND / RASH / SKIN CLUSTER (khot, kete, ghee, skin, fungal, itching, khujli, wound, blood, dermatitis, rash)
    if (
      lower.includes('khot') ||
      lower.includes('kete') ||
      lower.includes('skin') ||
      lower.includes('fungal') ||
      lower.includes('itching') ||
      lower.includes('khujli') ||
      lower.includes('wound') ||
      lower.includes('blood') ||
      lower.includes('dermatitis') ||
      lower.includes('rash')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Floodwater Dermatitis & Wound Care (ক্ষত ও চর্মরোগ)',
        text: 'FLOODWATER DERMATITIS & CUT WOUND PROTOCOL: Clean open cuts or fungal skin rashes immediately with clean water and antiseptic solution. Dry skin thoroughly before bandaging.',
        timestamp: time,
        triageTag: lower.includes('heavy bleeding') ? 'CRITICAL_RED' : 'STABLE_GREEN',
        warningMessage: 'Apply firm direct pressure with clean cloth for 10 minutes if heavy bleeding occurs. Elevate injured area.',
        firstAidSteps: [
          'Wash wound or rash with clean water and mild soap',
          'Apply Povidone-Iodine solution over open cuts',
          'Cover cuts loosely with clean sterile dressing',
          'Keep affected skin dry and clean'
        ],
        prescriptions: [
          {
            medicineName: 'Miconazole / Clotrimazole 2% Cream',
            dosage: 'Apply clean layer twice daily',
            instructions: 'Topical antifungal cream for floodwater rash and ringworm.',
            doctorPermissionRequired: true
          },
          {
            medicineName: 'Povidone-Iodine 10% Solution',
            dosage: 'Apply to cuts twice daily',
            instructions: 'Antiseptic solution for preventing bacterial wound infection.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 6. BURNS / FIRE CLUSTER (agun, pura, burn, scald, fire, hot water)
    if (
      lower.includes('agun') ||
      lower.includes('pura') ||
      lower.includes('burn') ||
      lower.includes('scald') ||
      lower.includes('fire') ||
      lower.includes('hot water')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Thermal Burn & Scald First-Aid (আগুনে পোড়া ও ছ্যাঁকা)',
        text: 'THERMAL BURN PROTOCOL (আগুনে পোড়া ও ছ্যাঁকার প্রাথমিক চিকিৎসা): Cool the burn immediately under clean cool running water for at least 20 minutes. Cover loosely with clean non-stick sterile plastic wrap or cloth.',
        timestamp: time,
        triageTag: lower.includes('face') || lower.includes('large') ? 'CRITICAL_RED' : 'URGENT_YELLOW',
        warningMessage: 'DO NOT apply toothpaste, ice, butter, or oil to burns. DO NOT break blisters.',
        firstAidSteps: [
          'Cool burn under clean running water for 20 minutes',
          'Cover loosely with clean non-stick sterile cloth',
          'Elevate burned limbs to reduce swelling',
          'Provide small sips of water or ORS if conscious'
        ],
        prescriptions: [
          {
            medicineName: 'Silver Sulfadiazine 1% Ointment',
            dosage: 'Apply sterile 1-2mm layer twice daily',
            instructions: 'Topical antibacterial cream for partial thickness burns after cooling.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 7. DROWNING / UNCONSCIOUS CLUSTER (drown, pani, duba, unconscious, cpr, breath, shash)
    if (
      lower.includes('drown') ||
      lower.includes('pani') ||
      lower.includes('duba') ||
      lower.includes('unconscious') ||
      lower.includes('cpr') ||
      lower.includes('breath') ||
      lower.includes('shash')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Drowning Recovery & CPR Protocol (পানিতে ডোবা ও সিপিআর)',
        text: 'DROWNING CPR PROTOCOL: Place victim flat on hard surface. Check responsiveness. If not breathing normally, perform 5 initial rescue breaths, then begin chest compressions at 100-120 per minute.',
        timestamp: time,
        triageTag: 'CRITICAL_RED',
        warningMessage: 'EMERGENCY: Request immediate rescue boat transport while continuing CPR. If patient resumes breathing, place in side recovery position.',
        firstAidSteps: [
          'Check responsiveness & breathing for 10 seconds',
          'Give 5 initial mouth-to-mouth rescue breaths',
          'Perform 30 hard chest compressions (2 inches deep)',
          'Alternate 30 compressions to 2 rescue breaths until help arrives'
        ],
        prescriptions: [
          {
            medicineName: 'Supplemental High-Flow Oxygen',
            dosage: '10-15 L/min via Non-Rebreather Mask',
            instructions: 'Administer high-flow oxygen immediately upon breathing restoration.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 8. FRACTURE / BONE BREAK CLUSTER (hadd, haddi, vanga, fracture, bone, break, limb, sprain)
    if (
      lower.includes('hadd') ||
      lower.includes('haddi') ||
      lower.includes('vanga') ||
      lower.includes('fracture') ||
      lower.includes('bone') ||
      lower.includes('break') ||
      lower.includes('limb') ||
      lower.includes('sprain')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Bone Fracture & Trauma Splinting (হাড্ডি ভাঙা ও ফ্র্যাকচার)',
        text: 'BONE FRACTURE PROTOCOL: Immobilize injured bone and joints above/below break using rigid splints (wood/bamboo/cardboard). Support limb in position found.',
        timestamp: time,
        triageTag: lower.includes('open') || lower.includes('blood') ? 'CRITICAL_RED' : 'URGENT_YELLOW',
        warningMessage: 'DO NOT attempt to push open broken bones back inside or force limb straight.',
        firstAidSteps: [
          'Support injured limb in position found',
          'Apply rigid splint securing joint above and below break',
          'Check pulse, skin color, and sensation below splint',
          'Keep patient warm and still until transport'
        ],
        prescriptions: [
          {
            medicineName: 'Paracetamol 500mg / Ibuprofen 400mg',
            dosage: '1 tablet after food',
            instructions: 'For severe traumatic pain. Physician must verify no internal hemorrhage.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 9. ELECTROCUTION / SHOCK CLUSTER (current, shock, electric, wire, line, electrocuted)
    if (
      lower.includes('current') ||
      lower.includes('shock') ||
      lower.includes('electric') ||
      lower.includes('wire') ||
      lower.includes('line') ||
      lower.includes('electrocuted')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Electrocution & Electrical Wire Safety (বিদ্যুৎ স্পৃষ্ট হওয়া)',
        text: 'ELECTROCUTION SAFETY PROTOCOL: DO NOT touch victim while in contact with electrical source. Turn off main breaker or push victim away using a dry non-conductive wooden stick.',
        timestamp: time,
        triageTag: 'CRITICAL_RED',
        warningMessage: 'HIGH RISK: Electrical shock causes cardiac arrhythmias and internal burns. Check pulse immediately.',
        firstAidSteps: [
          'Shut off electrical breaker or disconnect main source',
          'Separate victim using dry wooden pole or rubber material',
          'Check breathing and pulse immediately; begin CPR if absent',
          'Treat entry and exit burn wounds with clean dry dressing'
        ],
        prescriptions: [
          {
            medicineName: 'Intravenous Normal Saline (0.9% NaCl)',
            dosage: 'IV fluid resuscitation as ordered by physician',
            instructions: 'Maintains kidney function and treats myoglobinuria from muscle damage.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 10. HEATSTROKE / SUN CLUSTER (gorom, heat, sun, heatstroke, dizzy, sweat)
    if (
      lower.includes('gorom') ||
      lower.includes('heat') ||
      lower.includes('sun') ||
      lower.includes('heatstroke') ||
      lower.includes('dizzy') ||
      lower.includes('sweat')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Heatstroke & High Thermal Stress (হিটস্ট্রোক ও অতিরিক্ত গরম)',
        text: 'HEATSTROKE PROTOCOL: Move victim to shade or air-conditioned shelter immediately. Cool body rapidly by applying cold wet towels to neck, armpits, and groin.',
        timestamp: time,
        triageTag: lower.includes('confused') || lower.includes('unconscious') ? 'CRITICAL_RED' : 'URGENT_YELLOW',
        warningMessage: 'Heatstroke is a life-threatening emergency (>40°C / 104°F). If patient is confused, DO NOT force liquids.',
        firstAidSteps: [
          'Move to shaded, cool, well-ventilated shelter',
          'Apply cold wet sponges to neck, axillae, groin',
          'Fan patient aggressively while wetting skin',
          'Provide small sips of cold ORS if fully alert'
        ],
        prescriptions: [
          {
            medicineName: 'Oral Rehydration Solution (ORS)',
            dosage: 'Sip 200ml every 20-30 minutes',
            instructions: 'Replaces critical electrolytes lost in heavy sweating.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 11. HYPOTHERMIA / COLD CLUSTER (thanda, cold, shiver, hypothermia, exposure)
    if (
      lower.includes('thanda') ||
      lower.includes('cold') ||
      lower.includes('shiver') ||
      lower.includes('hypothermia') ||
      lower.includes('exposure')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Hypothermia & Cold Water Exposure (অতিরিক্ত ঠান্ডা ও হাইপোথার্মিয়া)',
        text: 'HYPOTHERMIA PROTOCOL: Gently move victim out of cold water/wind. Remove wet clothes immediately and wrap patient in dry warm blankets, sleeping bags, or thermal space foil.',
        timestamp: time,
        triageTag: lower.includes('stiff') || lower.includes('confused') ? 'CRITICAL_RED' : 'URGENT_YELLOW',
        warningMessage: 'Handle hypothermia patients gently; rough movement can trigger fatal heart rhythms.',
        firstAidSteps: [
          'Remove wet clothing gently in protected dry area',
          'Wrap body completely in dry warm blankets',
          'Apply warm water bottles wrapped in cloth to chest/groin',
          'Give warm sweet beverages if conscious'
        ],
        prescriptions: [
          {
            medicineName: 'Warm Intravenous Dextrose Saline',
            dosage: 'Warmed IV fluids administered in health clinic',
            instructions: 'Restores core body temperature safely under medical supervision.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // 12. ASTHMA / BREATHING CLUSTER (haap, haphani, breath, asthma, wheezing)
    if (
      lower.includes('haap') ||
      lower.includes('haphani') ||
      lower.includes('breath') ||
      lower.includes('asthma') ||
      lower.includes('wheezing')
    ) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        topicLabel: 'Acute Asthma & Respiratory Distress (হাঁপানি ও শ্বাসকষ্ট)',
        text: 'RESPIRATORY EMERGENCY PROTOCOL: Sit patient upright comfortably. Loosen tight clothing around neck. Help patient administer rescue inhaler (Salbutamol) immediately.',
        timestamp: time,
        triageTag: 'CRITICAL_RED',
        warningMessage: 'If patient cannot speak in full sentences, has blue lips/fingernails, or inhaler yields no relief, seek immediate emergency oxygen.',
        firstAidSteps: [
          'Sit patient upright in supportive chair',
          'Give 2-4 puffs of Salbutamol inhaler with spacer',
          'Wait 4 minutes; if no improvement, give 4 more puffs',
          'Keep patient calm and maintain good ventilation'
        ],
        prescriptions: [
          {
            medicineName: 'Salbutamol 100mcg Inhaler',
            dosage: '2-4 puffs every 4 hours during attack',
            instructions: 'Bronchodilator inhaler to open constricted airways.',
            doctorPermissionRequired: true
          }
        ]
      };
    }

    // DEFAULT DYNAMIC MATCH FOR SPECIFIC UNRECOGNIZED TOPICS
    return {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      topicLabel: `Field Medical Guidance for "${query.trim()}"`,
      text: `SPECIFIC MEDICAL FIELD GUIDANCE FOR YOUR INQUIRY ("${query.trim()}"): Please ensure the patient is placed in a clean, sheltered area. Monitor vital signs (breathing, pulse, body temp) and keep patient hydrated with clean water or ORS.`,
      timestamp: time,
      triageTag: 'STABLE_GREEN',
      warningMessage: 'Please consult a registered doctor or visit shelter health tent for formal clinical evaluation.',
      firstAidSteps: [
        'Keep patient resting comfortably in dry sheltered area',
        'Provide safe clean drinking water or ORS solution',
        'Monitor heart rate, breathing, and body temperature',
        'Contact 999 or field doctor if symptoms worsen'
      ],
      prescriptions: [
        {
          medicineName: 'Paracetamol 500mg / ORS Saline',
          dosage: 'As recommended by attending field physician',
          instructions: 'First-aid support items for field emergency conditions.',
          doctorPermissionRequired: true
        }
      ]
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = generateMedicalResponse(query);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 800);
  };

  const triageBadge = (tag?: string) => {
    if (tag === 'CRITICAL_RED') return 'bg-red-600 text-white animate-pulse';
    if (tag === 'URGENT_YELLOW') return 'bg-amber-100 text-amber-800 border border-amber-300';
    return 'bg-emerald-100 text-emerald-800 border border-emerald-300';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden max-w-4xl mx-auto font-sans">
      {/* Top Banner Disclaimer */}
      <div className="bg-red-600 text-white text-xs px-4 py-2 flex items-center justify-between font-bold">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>SAFETY RULE: AI provides emergency first-aid advice only. NO MEDICINE SHOULD BE GIVEN WITHOUT A CERTIFIED DOCTOR’S PERMISSION.</span>
        </div>
        <a href="tel:999" className="px-2.5 py-1 bg-white text-red-700 rounded-lg text-[10px] font-black uppercase hover:bg-slate-100 transition">
          Call 999
        </a>
      </div>

      {/* Header */}
      <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 rounded-2xl flex items-center justify-center text-slate-900 shadow-md">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <span>24/7 AI Medical Advisor & Tele-Triage Assistant</span>
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-400/30 text-[10px] rounded-full">
                Real-Time Agent
              </span>
            </h3>
            <p className="text-xs text-slate-400">Banglish & English Supported Medical Topic Diagnostic Engine</p>
          </div>
        </div>
      </div>

      {/* Quick Topic Presets */}
      <div className="bg-slate-50 p-4 border-b border-slate-200">
        <div className="text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wider flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Select Any Emergency Medical Topic:</span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {quickPresets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(preset.query)}
              className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 text-xs font-bold rounded-xl whitespace-nowrap shadow-2xs transition"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="p-6 space-y-5 max-h-[460px] overflow-y-auto bg-slate-50/50">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shrink-0 mt-1 shadow-sm">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`max-w-2xl space-y-3 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed inline-block ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-white font-medium rounded-tr-none shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-900 rounded-tl-none shadow-sm'
                }`}
              >
                {msg.sender === 'ai' && msg.topicLabel && (
                  <div className="text-[10px] font-black text-amber-600 uppercase tracking-wider mb-1">
                    [{msg.topicLabel}]
                  </div>
                )}
                {msg.text}
              </div>

              {/* AI Topic Details, First Aid Steps & Prescriptions */}
              {msg.sender === 'ai' && (
                <div className="space-y-3 text-left">
                  {msg.triageTag && (
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-slate-400">Assigned Triage Priority:</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${triageBadge(msg.triageTag)}`}>
                        {msg.triageTag.replace(/_/g, ' ')}
                      </span>
                    </div>
                  )}

                  {msg.warningMessage && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span className="font-bold">{msg.warningMessage}</span>
                    </div>
                  )}

                  {/* Step-by-Step First Aid List */}
                  {msg.firstAidSteps && msg.firstAidSteps.length > 0 && (
                    <div className="bg-slate-100 border border-slate-200 rounded-xl p-3.5 space-y-2">
                      <div className="text-[11px] font-bold text-slate-900 flex items-center gap-1.5 border-b border-slate-200 pb-1.5">
                        <Activity className="w-4 h-4 text-blue-600" />
                        <span>Step-by-Step Emergency First-Aid Actions:</span>
                      </div>
                      <ol className="list-decimal list-inside space-y-1 text-xs text-slate-700">
                        {msg.firstAidSteps.map((step, sIdx) => (
                          <li key={sIdx} className="leading-relaxed">
                            <span className="font-medium text-slate-900">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Prescriptions with Doctor Permission Mandate Badge */}
                  {msg.prescriptions && msg.prescriptions.length > 0 && (
                    <div className="bg-white border border-purple-200 rounded-xl p-3.5 space-y-2.5 shadow-2xs">
                      <div className="text-[11px] font-bold text-purple-900 flex items-center justify-between border-b border-purple-100 pb-2">
                        <div className="flex items-center gap-1.5">
                          <Pill className="w-4 h-4 text-purple-600" />
                          <span>Suggested Clinical Medicines (For Physician Review):</span>
                        </div>
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 font-black text-[9px] rounded-full border border-red-200 flex items-center gap-1">
                          <Lock className="w-3 h-3 text-red-600" />
                          Doctor Approval Required
                        </span>
                      </div>

                      <div className="space-y-2">
                        {msg.prescriptions.map((rx, rIdx) => (
                          <div key={rIdx} className="bg-purple-50/50 p-2.5 rounded-lg border border-purple-100 text-xs">
                            <div className="font-bold text-purple-900 flex items-center justify-between">
                              <span>{rx.medicineName}</span>
                              <span className="text-[10px] bg-purple-200/60 text-purple-900 px-2 py-0.5 rounded-full font-bold">
                                {rx.dosage}
                              </span>
                            </div>
                            <p className="text-slate-600 text-[11px] mt-1">{rx.instructions}</p>
                            <div className="mt-1.5 pt-1 border-t border-purple-100 text-[10px] text-red-600 font-bold flex items-center gap-1">
                              <UserCheck className="w-3 h-3 text-red-600" />
                              <span>Must be approved & prescribed by a certified doctor before administration.</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="text-[10px] text-slate-400 px-1">{msg.timestamp}</div>
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 mt-1 shadow-sm">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-500 italic">
            <Bot className="w-4 h-4 text-amber-500 animate-spin" />
            <span>AI Medical Agent is analyzing query and formulating emergency guidance...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <div className="p-4 bg-white border-t border-slate-200 flex items-center gap-3">
        <input
          type="text"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask in English or Banglish (e.g., amr jor, ami pregmnt, saape katshe, burn, fracture)..."
          className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-amber-500 transition font-medium"
        />
        <button
          onClick={() => handleSendMessage()}
          className="px-5 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-2 transition"
        >
          <span>Ask Agent</span>
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Footer Legal Disclaimer */}
      <div className="bg-slate-100 px-5 py-2.5 border-t border-slate-200 text-[11px] text-slate-600 flex items-center justify-between flex-wrap gap-2">
        <span>
          <strong>Strict Medical Protocol:</strong> AI Agent provides topic-matched emergency first-aid decision support. No medication may be administered without permission from a certified MBBS physician.
        </span>
      </div>
    </div>
  );
}
