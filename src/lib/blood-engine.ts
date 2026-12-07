import { BloodGroupType, BloodDonorRegistration } from '@/types';

export interface BloodCompatibilityRule {
  canReceiveFrom: BloodGroupType[];
  canDonateTo: BloodGroupType[];
  isUniversalDonor?: boolean;
  isUniversalReceiver?: boolean;
  rhFactor: '+' | '-';
}

export const BLOOD_COMPATIBILITY_MAP: Record<BloodGroupType, BloodCompatibilityRule> = {
  'A+': {
    canReceiveFrom: ['A+', 'A-', 'O+', 'O-'],
    canDonateTo: ['A+', 'AB+'],
    rhFactor: '+'
  },
  'A-': {
    canReceiveFrom: ['A-', 'O-'],
    canDonateTo: ['A+', 'A-', 'AB+', 'AB-'],
    rhFactor: '-'
  },
  'B+': {
    canReceiveFrom: ['B+', 'B-', 'O+', 'O-'],
    canDonateTo: ['B+', 'AB+'],
    rhFactor: '+'
  },
  'B-': {
    canReceiveFrom: ['B-', 'O-'],
    canDonateTo: ['B+', 'B-', 'AB+', 'AB-'],
    rhFactor: '-'
  },
  'AB+': {
    canReceiveFrom: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    canDonateTo: ['AB+'],
    isUniversalReceiver: true,
    rhFactor: '+'
  },
  'AB-': {
    canReceiveFrom: ['AB-', 'A-', 'B-', 'O-'],
    canDonateTo: ['AB+', 'AB-'],
    rhFactor: '-'
  },
  'O+': {
    canReceiveFrom: ['O+', 'O-'],
    canDonateTo: ['O+', 'A+', 'B+', 'AB+'],
    rhFactor: '+'
  },
  'O-': {
    canReceiveFrom: ['O-'],
    canDonateTo: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    isUniversalDonor: true,
    rhFactor: '-'
  }
};

/**
 * Calculates biological 90-day cooldown for a donor based on last donation date
 */
export function calculateDonorEligibility(lastDonationDate?: string): {
  readyToDonate: boolean;
  daysRemaining: number;
  badgeStatus: 'Eligible Now' | 'Cooldown';
} {
  if (!lastDonationDate) {
    return { readyToDonate: true, daysRemaining: 0, badgeStatus: 'Eligible Now' };
  }

  const lastDate = new Date(lastDonationDate).getTime();
  if (isNaN(lastDate)) {
    return { readyToDonate: true, daysRemaining: 0, badgeStatus: 'Eligible Now' };
  }

  const now = Date.now();
  const diffDays = Math.floor((now - lastDate) / (1000 * 60 * 60 * 24));
  const cooldownPeriod = 90;

  if (diffDays >= cooldownPeriod) {
    return { readyToDonate: true, daysRemaining: 0, badgeStatus: 'Eligible Now' };
  }

  return {
    readyToDonate: false,
    daysRemaining: cooldownPeriod - diffDays,
    badgeStatus: 'Cooldown'
  };
}

/**
 * Checks if a donor blood group is compatible for a patient
 */
export function isBloodCompatible(patientGroup: BloodGroupType, donorGroup: BloodGroupType): {
  isCompatible: boolean;
  matchType: 'Exact Match' | 'Universal Compatible' | 'Incompatible';
} {
  if (patientGroup === donorGroup) {
    return { isCompatible: true, matchType: 'Exact Match' };
  }

  const allowed = BLOOD_COMPATIBILITY_MAP[patientGroup]?.canReceiveFrom || [];
  if (allowed.includes(donorGroup)) {
    return { isCompatible: true, matchType: 'Universal Compatible' };
  }

  return { isCompatible: false, matchType: 'Incompatible' };
}

/**
 * Returns list of blood groups that a patient can safely receive from
 */
export function getCompatibleBloodGroups(patientGroup: BloodGroupType): BloodGroupType[] {
  return BLOOD_COMPATIBILITY_MAP[patientGroup]?.canReceiveFrom || [patientGroup];
}


/**
 * Generates formatted emergency broadcast text for 1-tap WhatsApp / SMS sharing
 */
export function generateEmergencyBloodBroadcast(params: {
  patientName: string;
  bloodGroup: BloodGroupType;
  unitsNeeded: number;
  urgency: string;
  hospitalLocation: string;
  district: string;
  contactNumber: string;
}): string {
  const compatible = BLOOD_COMPATIBILITY_MAP[params.bloodGroup]?.canReceiveFrom.join(', ');
  return `🚨 CRITICAL BLOOD EMERGENCY (${params.urgency.toUpperCase()})
Patient: ${params.patientName}
Blood Group: ${params.bloodGroup} (${params.unitsNeeded} Unit${params.unitsNeeded > 1 ? 's' : ''})
Acceptable Donor Groups: ${compatible}
Location: ${params.hospitalLocation}, ${params.district}
Direct Phone: ${params.contactNumber}

Please forward to nearby blood donors immediately! Powered by ResQ Bangladesh.`;
}
