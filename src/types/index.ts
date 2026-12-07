export type UserRole = 'citizen' | 'volunteer' | 'admin';

export type AvailabilityStatus = 'Available' | 'Busy' | 'Offline' | 'On Emergency Duty';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  role: UserRole;
  district: string;
  address: string;
  avatar?: string;
  isVerified: boolean;
  skills?: string[];
  availability?: AvailabilityStatus;
  currentLocation?: { lat: number; lng: number };
  emergencyContact?: { name: string; phone: string; relation: string };
  stats?: {
    missionsCompleted: number;
    peopleHelped: number;
    rating: number;
    hoursContributed: number;
  };
  badges?: string[];
  nidNumber?: string;
  verificationStatus?: 'Pending' | 'Verified' | 'Suspended';
  equipmentInventory?: string[];
  reliabilityScore?: number;
  certificates?: VolunteerCertificate[];
  medicalInfo?: {
    bloodGroup?: string;
    allergies?: string;
    conditions?: string;
  };
}

export type EmergencyCategory =
  | 'Food'
  | 'Water'
  | 'Medicine'
  | 'Shelter'
  | 'Rescue'
  | 'Clothing'
  | 'Transportation'
  | 'Other';

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type RequestStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Accepted'
  | 'Volunteer Assigned'
  | 'In Progress'
  | 'Completed'
  | 'Rejected';

export interface EmergencyRequest {
  id: string;
  citizenId: string;
  citizenName: string;
  citizenPhone: string;
  category: EmergencyCategory;
  initialPriority: PriorityLevel;
  aiPriority: {
    score: number; // 0 - 100
    calculatedPriority: PriorityLevel;
    confidence: number;
    reasoning: string;
    factors: string[];
  };
  finalPriority: PriorityLevel;
  affectedPeople: number;
  location: {
    lat: number;
    lng: number;
    address: string;
    district: string;
    landmark?: string;
  };
  description: string;
  evidenceUrls: string[];
  status: RequestStatus;
  assignedVolunteerId?: string;
  assignedVolunteerName?: string;
  assignedVolunteerPhone?: string;
  assignedTeam?: string;
  estimatedResponseTimeMinutes?: number;
  completionProof?: {
    photos: string[];
    notes: string;
    deliveredResources: { item: string; qty: number }[];
    peopleAssisted: number;
    timestamp: string;
  };
  feedback?: {
    rating: number;
    comment: string;
    createdAt: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Shelter {
  id: string;
  name: string;
  district: string;
  location: { lat: number; lng: number; address: string };
  capacity: number;
  currentOccupancy: number;
  facilities: string[];
  condition?: 'Good' | 'Fair' | 'Poor';
  status: 'Active' | 'Near Capacity' | 'Full' | 'Inactive' | 'Open' | 'Nearly Full';
  contactPerson: string;
  contactPhone: string;
}

export interface ReliefDemandRequest {
  id: string;
  requestingFor: 'family' | 'shelter';
  requesterName: string;
  familySize?: number;
  shelterName?: string;
  district: string;
  contactNumber: string;
  locationArea: string;
  resourceNeeded: string;
  quantity: number | string;
  status: 'pending' | 'allocated' | 'dispatched';
  createdAt: string;
}

export interface EmergencyContactEntry {
  id: string;
  name: string;
  category: 'police' | 'fire_service' | 'hospital' | 'blood_bank' | 'control_room';
  district: string;
  area: string;
  phone: string;
  alternatePhone?: string;
  address: string;
  is24x7: boolean;
}

export interface SafetyCheckIn {
  id: string;
  fullName: string;
  currentLocation: string;
  district: string;
  phoneNumber: string;
  status: 'SAFE' | 'EVACUATING' | 'SHELTERED';
  notes?: string;
  createdAt: string;
}

export interface MissingPersonReport {
  id: string;
  name: string;
  age: number;
  lastSeenLocation: string;
  district: string;
  description: string;
  photoUrl?: string;
  reporterName: string;
  contactNumber: string;
  status: 'MISSING' | 'FOUND';
  foundAt?: string;
  createdAt: string;
}

export interface BloodDonationRequest {
  id: string;
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  unitsNeeded: number;
  urgency: 'Critical' | 'Urgent' | 'Routine';
  patientName: string;
  district: string;
  hospitalLocation: string;
  contactNumber: string;
  requesterId?: string;
  requesterRole?: UserRole;
  status: 'active' | 'fulfilled';
  respondedDonorsCount: number;
  createdAt: string;
}

export type BloodGroupType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export interface BloodDonorRegistration {
  id: string;
  name: string;
  bloodGroup: BloodGroupType;
  district: string;
  area?: string;
  contactNumber: string;
  availability: 'Available' | 'Recently Donated' | 'Unavailable';
  userId?: string;
  lastDonationDate?: string;
  totalDonationsCount?: number;
  badgeTier?: 'Bronze' | 'Silver' | 'Gold';
  isAvailableNightCall?: boolean;
  daysRemainingCooldown?: number;
  readyToDonate?: boolean;
  createdAt: string;
}

export interface InstitutionalBloodStock {
  id: string;
  centerName: string;
  centerType: 'Red Crescent' | 'Sandhani' | 'Quantum' | 'Hospital Bank';
  district: string;
  address: string;
  contactPhone: string;
  operatingHours: string;
  stock: Record<BloodGroupType, number>;
  lastUpdated: string;
}

export interface Hospital {
  id: string;
  name: string;
  district: string;
  location: { lat: number; lng: number; address: string };
  totalBeds: number;
  availableBeds: number;
  icuBeds: number;
  availableIcuBeds: number;
  medicalSupplies: string[];
  emergencyContact: string;
  status: 'Operational' | 'Overwhelmed' | 'Standby';
}

export interface ReliefResource {
  id: string;
  category: 'Food' | 'Water' | 'Medicine' | 'Clothing' | 'Emergency Equipment' | 'Vehicles' | 'Shelter';
  name: string;
  quantity: number;
  unit: string;
  allocated: number;
  remaining: number;
  districtWarehouse: string;
  status: 'In Stock' | 'Low Stock' | 'Critical Shortage';
}

export interface HazardReport {
  id: string;
  reportedBy: string;
  type: 'Blocked Road' | 'Damaged Infrastructure' | 'Missing Person' | 'Urgent Shortage' | 'Flash Flood Surge';
  district: string;
  location: { lat: number; lng: number; address: string };
  severity: 'Low' | 'Moderate' | 'Severe' | 'Hazardous';
  description: string;
  photoUrl?: string;
  verified: boolean;
  createdAt: string;
}

export interface DisasterAlert {
  id: string;
  title: string;
  message: string;
  severity: 'Advisory' | 'Warning' | 'Severe Warning' | 'Evacuation Order';
  targetDistricts: string[];
  issuedBy: string;
  broadcastTime: string;
  active: boolean;
  isVerified?: boolean;
  directiveType?: 'Evacuate Now' | 'Avoid Route' | 'Shelter in Place' | 'Boil Water' | 'Flash Flood Warning';
  affectedAreas?: string[];
  avoidRoutes?: string[];
  recommendedShelterId?: string;
  verifiedByAuthority?: string;
}

export interface ChatMessage {
  id: string;
  requestId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  timestamp: string;
}

// Project 05 Cybersecurity Types
export interface CyberTrafficSample {
  id: string;
  timestamp: string;
  srcIp: string;
  dstIp: string;
  protocol: 'TCP' | 'UDP' | 'ICMP';
  srcPort: number;
  dstPort: number;
  flowDuration: number;
  flowBytesPerSec: number;
  packetLengthStd: number;
  synFlagCount: number;
  finFlagCount: number;
  detection: {
    status: 'NORMAL' | 'KNOWN_ATTACK' | 'UNKNOWN_ZERO_DAY';
    predictedClass: string;
    confidence: number;
    xgbScore: number;
    autoencoderError: number;
    ocsvmScore: number;
    isoForestScore: number;
    wosrScore: number;
    isAlert: boolean;
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
  };
}

export interface ClusterDiscovery {
  clusterId: number;
  name: string;
  sampleCount: number;
  purity: number;
  topFeatures: string[];
  pcaCoordinates: { x: number; y: number; trueType?: string }[];
  pseudoLabel?: string;
  status: 'Pending Review' | 'Pseudo-Labeled' | 'Retrained';
}

// ==========================================
// 1. RECOVERY & REBUILD DEMAND TYPES
// ==========================================
export type RecoveryTrack = 'housing' | 'livelihood';
export type RecoveryDisasterType = 'Flood' | 'Cyclone' | 'Fire' | 'Earthquake' | 'Landslide';
export type RecoverySeverity = 'Severe' | 'Moderate' | 'Low';
export type RecoveryStatus = 'Submitted' | 'Under Review' | 'Approved' | 'Assistance provided';

export interface RecoveryDemand {
  id: string;
  track: RecoveryTrack;
  // Housing track fields
  disasterType?: RecoveryDisasterType;
  damageType?: string;
  assistanceNeeded?: string[];
  familySize?: number;
  locationArea: string;
  district: string;
  description: string;
  aiAssessment?: string;
  severity?: RecoverySeverity;
  photoUrl?: string;

  // Livelihood track fields
  incomeSourceLost?: string;
  supportNeeded?: string[];
  dependentsCount?: number;
  estimatedScale?: 'Small' | 'Medium' | 'Large';

  // Common fields
  reporterName: string;
  contactNumber: string;
  status: RecoveryStatus;
  assignedTo?: string;
  note?: string;
  userId?: string;
  createdAt: string;
}

// ==========================================
// 2. DONATIONS (MONEY & IN-KIND) TYPES
// ==========================================
export type PaymentMethod = 'bKash' | 'Nagad' | 'Card';

export interface MonetaryDonation {
  id: string;
  amount: number;
  focusArea: string;
  donorName: string;
  email: string;
  phone: string;
  paymentMethod: PaymentMethod;
  message?: string;
  isAnonymous: boolean;
  transactionId: string;
  receiptNumber: string;
  createdAt: string;
}

export interface DonationLedgerEntry {
  id: string;
  fund: string;
  itemPurchased: string;
  deliveredTo: string;
  date: string;
  amount: number;
}

export interface InKindPledge {
  id: string;
  category: string;
  itemDescription: string;
  quantity: number;
  unit: string;
  donorName: string;
  contactNumber: string;
  district: string;
  handoverMethod: 'I can drop it off' | 'Please arrange pickup';
  status: 'Pledged' | 'Received';
  createdAt: string;
}

// ==========================================
// 3. DISASTER PREPAREDNESS GUIDELINES TYPES
// ==========================================
export type GuidelineDisasterType = 'Flood' | 'Fire' | 'Cyclone' | 'Earthquake' | 'Landslide' | 'Medical Emergency';

export interface PreparednessGuideline {
  id: string;
  disasterType: GuidelineDisasterType;
  titleBangla: string;
  titleEnglish: string;
  tagline: string;
  imageUrl: string;
  severityRating: 'Extreme' | 'High' | 'Moderate';
  beforeSteps: { title: string; desc: string; icon?: string }[];
  duringSteps: { title: string; desc: string; icon?: string }[];
  afterSteps: { title: string; desc: string; icon?: string }[];
  knowledgeAndSkills: { skillName: string; description: string; instructions: string[] }[];
  emergencyKitList: { itemName: string; purpose: string; priority: 'Critical' | 'Recommended' }[];
  hotlines: { label: string; number: string }[];
}

// ==========================================
// 4. ADVANCED DISASTER CITIZEN MODULES TYPES
// ==========================================

export interface RiverGaugeStation {
  id: string;
  riverName: string;
  stationName: string;
  district: string;
  waterLevel: number; // in meters
  dangerLevel: number; // in meters
  difference: number; // waterLevel - dangerLevel
  trend: 'Rising' | 'Falling' | 'Steady';
  status: 'Normal' | 'Warning' | 'Above Danger Level';
  hourlyChangeCm: number;
  lastUpdated: string;
}

export interface WeatherThreatRadar {
  cycloneSignal: number; // 1 to 10
  signalName: string;
  signalCategory: 'Cautionary' | 'Warning' | 'Danger' | 'Great Danger';
  windSpeedKmh: number;
  gustSpeedKmh: number;
  centralPressureHpa: number;
  landfallLocation: string;
  landfallEtaHours: number;
  advisoryText: string;
  radarScanTime: string;
}

export interface FamilyCircleMember {
  id: string;
  citizenId: string;
  relativeName: string;
  relationship: 'Mother' | 'Father' | 'Spouse' | 'Brother' | 'Sister' | 'Son' | 'Daughter' | 'Grandparent' | 'Relative';
  phone: string;
  status: 'Safe' | 'Needs Assistance' | 'En Route' | 'Unreachable';
  lastLocation: string;
  district: string;
  lastUpdated: string;
  medicalNote?: string;
}

export type WaterDepthTag =
  | 'Ankle-deep (0.5 ft)'
  | 'Knee-deep (1.5 ft)'
  | 'Waist-deep (3.0 ft)'
  | 'Chest-deep (4.5 ft)'
  | 'Submerged / Roof-level (8+ ft)';

export interface CrowdsourcedWaterDepth {
  id: string;
  citizenName: string;
  district: string;
  locationArea: string;
  depthTag: WaterDepthTag;
  depthInFeet: number;
  trend: 'Rising' | 'Falling' | 'Steady';
  reportedAt: string;
  verifiedByResponders: boolean;
  notes?: string;
}

export interface ReliefAidVoucher {
  id: string;
  voucherCode: string;
  qrPayload: string;
  beneficiaryName: string;
  beneficiaryNid: string;
  beneficiaryPhone: string;
  district: string;
  aidPackageTitle: string;
  itemsList: string[];
  pickupShelterName: string;
  pickupAddress: string;
  validUntil: string;
  status: 'Ready for Pickup' | 'Redeemed' | 'Processing';
  generatedAt: string;
}

export interface CashAidDisbursement {
  id: string;
  programName: string;
  beneficiaryName: string;
  beneficiaryPhone: string;
  district: string;
  walletProvider: 'bKash' | 'Nagad' | 'Rocket';
  amount: number;
  transactionRef?: string;
  status: 'Eligibility Verified' | 'Fund Allocated' | 'Disbursed to Wallet';
  estimatedDisbursementDate: string;
  disbursedAt?: string;
}

// ==========================================
// 5. AI SAFEST ESCAPE ROUTE & STRANDED TYPES
// ==========================================

export type EvacuationTravelMode = 'foot' | 'boat' | 'vehicle';

export interface RouteHazardAvoided {
  name: string;
  hazardType: string;
  reason: string;
  waterDepthFeet?: number;
  coords: [number, number];
}

export interface RouteWaypoint {
  step: number;
  instruction: string;
  landmark: string;
  distanceMeters: number;
  elevation: string;
  isSafeHighGround: boolean;
}

export interface EvacuationRoute {
  id: string;
  district: string;
  originName: string;
  originCoords: { lat: number; lng: number };
  destinationShelterId: string;
  destinationShelterName: string;
  destinationCoords: { lat: number; lng: number };
  shelterFreeBeds: number;
  shelterCondition: 'Good' | 'Fair' | 'Poor';
  shelterPhone: string;
  travelMode: EvacuationTravelMode;
  distanceKm: number;
  estimatedMinutes: number;
  elevationProfile: string; // e.g., '+2.2m above floodline'
  roadCondition: string;
  safePathCoords: [number, number][];
  blockedPathCoords?: [number, number][];
  avoidedHazards: RouteHazardAvoided[];
  aiRationale: string;
  waypoints: RouteWaypoint[];
  offlineGuideSummary: string;
  generatedAt: string;
}

export interface RouteStrandedReport {
  id: string;
  citizenName: string;
  citizenPhone: string;
  district: string;
  routeId?: string;
  currentCoords: { lat: number; lng: number };
  status: 'PENDING_RESCUE' | 'DISPATCHED' | 'RESCUED';
  notes: string;
  timestamp: string;
}


// ==========================================
// 10 ADVANCED CITIZEN LIFE-SAVING EXTENSIONS
// ==========================================

export type VulnerabilityCategory = 
  | 'Pregnant Mother (3rd Trimester)'
  | 'Infant / Newborn (<1 yr)'
  | 'Elderly (Non-ambulatory)'
  | 'Dialysis / Oxygen Dependent'
  | 'Wheelchair / Physically Challenged'
  | 'Critical Medication Needed';

export interface CitizenVulnerabilityProfile {
  id: string;
  userId?: string;
  citizenName: string;
  contactNumber: string;
  district: string;
  address: string;
  categories: VulnerabilityCategory[];
  medicalNotes: string;
  householdHeadPhone?: string;
  priorityLevel: 'CRITICAL_IMMEDIATE' | 'HIGH_PRIORITY' | 'MONITORED';
  updatedAt: string;
}

export interface EmergencyChargingHub {
  id: string;
  name: string;
  district: string;
  area: string;
  address: string;
  powerSource: 'Solar Microgrid' | 'Diesel Generator' | 'Municipal Backup' | 'Community Battery Bank';
  totalPorts: number;
  availablePorts: number;
  operatingHours: string;
  contactPerson: string;
  contactPhone: string;
  isFreeOfCost: boolean;
  status: 'ONLINE' | 'INTERMITTENT' | 'OFFLINE';
  lastReported: string;
}

export interface LivestockEvacuationZone {
  id: string;
  name: string;
  district: string;
  zoneType: 'High-Ground Mound (Killa)' | 'Elevated Embankment' | 'Cyclone Shelter Corrals' | 'College Ground';
  capacityLivestock: number;
  currentOccupancy: number;
  hasFodderSupply: boolean;
  hasFreshWater: boolean;
  vetOfficerOnSite: boolean;
  vetEmergencyPhone: string;
  address: string;
  status: 'OPEN_ACCEPTING' | 'NEAR_CAPACITY' | 'FULL';
}

export interface NeighborAidItem {
  id: string;
  type: 'OFFER' | 'NEED';
  category: 'Country Boat / Speedboat' | 'Dry Rooftop Refuge' | 'Clean Drinking Water' | 'Baby Food / Milk' | 'Mobile Solar Charging' | 'General Mutual Aid';
  title: string;
  description: string;
  district: string;
  neighborhood: string;
  contactName: string;
  contactPhone: string;
  status: 'ACTIVE' | 'FULFILLED' | 'EXPIRED';
  timestamp: string;
}

export interface DisasterFactCheck {
  id: string;
  claim: string;
  verdict: 'VERIFIED_TRUE' | 'FALSE_RUMOR' | 'SCAM_ALERT';
  officialClarification: string;
  verifiedBy: string;
  issuedAt: string;
  evidenceUrl?: string;
  safeDonationAccount?: {
    organization: string;
    channel: 'bKash Merchant' | 'Nagad Merchant' | 'Bank Account';
    accountNumber: string;
  };
}

export interface FirstAidTriageCard {
  id: string;
  title: string;
  emergencyType: 'Snakebite' | 'Drowning & CPR' | 'Water Purification' | 'Cholera & Dehydration' | 'Electrocution & Floods';
  urgencyLevel: 'Immediate (0-5 min)' | 'Urgent (15-30 min)' | 'Essential Prevention';
  dos: string[];
  donts: string[];
  calculatorFormula?: string;
}

export interface GoBagCategoryItem {
  id: string;
  title: string;
  category: 'Critical Documents' | 'Survival Rations' | 'First Aid & Meds' | 'Infant & Special Needs' | 'Power & Signal';
  essentialNote: string;
  isChecked?: boolean;
}


export interface SatelliteInundationForecast {
  id: string;
  district: string;
  subDistrict: string;
  currentWaterDepthCm: number;
  projectedWaterDepth6hCm: number;
  projectedWaterDepth12hCm: number;
  riskTrend: 'SURGING_RAPIDLY' | 'STABLE_ELEVATED' | 'RECEDING';
  radarSatelliteSource: 'Sentinel-1 SAR / Sentinel-2 ESA + BWDB Telemetry';
  lastSatellitePass: string;
  safetyAdvisory: string;
  criticalFloodHours: string;
}

export interface DroneDropZoneSafety {
  id: string;
  citizenName: string;
  contactNumber: string;
  district: string;
  address: string;
  rooftopDimensionsSqM: number;
  hasObstructionsWires: boolean;
  markedWithWhiteX: boolean;
  peopleCountAwaitingAirDrop: number;
  airDropStatus: 'PENDING_RECON' | 'VERIFIED_DROP_ZONE' | 'DROP_COMPLETED';
  isSafeForHelicopterWinch: boolean;
  reEntryInspectionPassed: boolean;
  electricalCleared: boolean;
  gasLineCleared: boolean;
  structuralCracksReported: boolean;
  notes: string;
  createdAt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface TrainingModule {
  id: string;
  title: string;
  category: 'Disaster Response' | 'First Aid & Triage' | 'Fire & Electrical Safety' | 'Water Rescue & Navigation' | 'Emergency Communications';
  description: string;
  durationMinutes: number;
  lessonsCount: number;
  progressPercent: number;
  completed: boolean;
  quizQuestions: QuizQuestion[];
  unlockedSkillBadge?: string;
}

export interface VolunteerCertificate {
  id: string;
  title: string;
  issueDate: string;
  certificateCode: string;
  qrUrl?: string;
  moduleTitle: string;
}

export interface VolunteerShift {
  id: string;
  date: string;
  timeSlot: string;
  missionId: string;
  missionTitle: string;
  district: string;
  volunteerId?: string;
  volunteerName?: string;
  roleRequired: string;
  status: 'Available' | 'Booked' | 'Conflict' | 'Pending';
}

export interface KanbanTask {
  id: string;
  title: string;
  assignedTo?: string;
  status: 'Backlog' | 'In Progress' | 'Field Verification' | 'Done';
  urgency: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface VolunteerTeam {
  id: string;
  name: string;
  missionId: string;
  missionTitle: string;
  leaderId: string;
  leaderName: string;
  district: string;
  requiredRoles: string[];
  memberIds: string[];
  maxMembers: number;
  kanbanTasks: KanbanTask[];
  createdAt: string;
}

export interface VolunteerRide {
  id: string;
  vehicleType: 'Boat' | 'Car' | 'Bus' | 'Truck';
  driverName: string;
  driverPhone: string;
  origin: string;
  destination: string;
  departureTime: string;
  departureDate: string;
  totalSeats: number;
  availableSeats: number;
  passengerIds: string[];
  notes?: string;
}

export interface FieldReport {
  id: string;
  volunteerId: string;
  volunteerName: string;
  volunteerPhone: string;
  category: 'Medical' | 'Transport' | 'Food' | 'Rescue' | 'Equipment' | 'Safety' | 'Other';
  description: string;
  location: string;
  district: string;
  urgency: 'Critical' | 'High' | 'Medium' | 'Low';
  photoUrl?: string;
  status: 'Pending Review' | 'Acknowledged' | 'Action Taken' | 'Resolved';
  createdAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  volunteerId: string;
  name: string;
  avatar?: string;
  district: string;
  missionsCount: number;
  hoursCount: number;
  peopleAssisted: number;
  emergencyMissions: number;
  certificatesCount: number;
  impactScore: number;
  badges: string[];
}

export interface GearItem {
  id: string;
  name: string;
  category: 'Boat' | 'First Aid' | 'Communication' | 'Lighting' | 'Power' | 'Heavy Tool';
  serialNumber: string;
  status: 'Available' | 'Checked Out' | 'Maintenance';
  checkedOutTo?: string;
  checkedOutTime?: string;
  batteryPercent?: number;
}

export interface PsychCheckIn {
  id: string;
  volunteerId: string;
  fatigueLevel: number; // 1 - 10
  stressLevel: 'Mild' | 'Moderate' | 'Severe' | 'Extreme';
  notes?: string;
  timestamp: string;
}

export interface FieldHazardItem {
  id: string;
  title: string;
  category: 'Submerged Cable' | 'Fallen Pole' | 'Snake Hotspot' | 'Whirlpool' | 'Washed Road';
  location: string;
  district: string;
  urgency: 'Critical' | 'High' | 'Medium';
  reportedAt: string;
}

export interface MicroInsuranceClaim {
  id: string;
  volunteerId: string;
  volunteerName: string;
  injuryType: string;
  hospitalName: string;
  claimAmount: number;
  status: 'Pending Review' | 'Approved' | 'Disbursed';
  timestamp: string;
}

export interface DroneWinchTask {
  id: string;
  citizenName: string;
  address: string;
  district: string;
  rooftopDimensionsSqM: number;
  markedWithX: boolean;
  airDropStatus: 'PENDING_RECON' | 'VERIFIED_DROP_ZONE' | 'DROP_COMPLETED';
  peopleCount: number;
  notes: string;
}

export interface PeerEndorsement {
  id: string;
  fromVolunteerName: string;
  toVolunteerId: string;
  skillEndorsed: string;
  comment: string;
  timestamp: string;
}

export interface GpsSessionLog {
  id: string;
  volunteerId: string;
  missionId: string;
  missionTitle: string;
  checkInTime: string;
  checkOutTime?: string;
  totalHours: number;
  gpsCoords: string;
  status: 'Active' | 'Completed';
}

// --- 8 New Advanced Disaster Features Types ---

export interface AiMatchResult {
  id: string;
  sosId: string;
  citizenName: string;
  hazardType: string;
  district: string;
  locationArea: string;
  distanceKm: number;
  matchScore: number;
  requiredSkills: string[];
  requiredGear: string[];
  status: 'Unassigned' | 'Self-Dispatched' | 'Resolved';
  createdAt: string;
}

export interface ReunificationCase {
  id: string;
  personName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  status: 'MISSING' | 'SHELTERED' | 'FOUND_REUNITED';
  lastKnownDistrict: string;
  shelterName?: string;
  clothingDescription: string;
  reporterContact: string;
  matchedShelterRecordId?: string;
  photoUrl?: string;
  reportedDate: string;
}

export interface ReliefLedgerEntry {
  id: string;
  packageBatchId: string;
  packageName: string;
  contents: string[];
  targetDistrict: string;
  shelterOrArea: string;
  beneficiaryNid: string;
  beneficiaryName: string;
  householdSize: number;
  verifiedByVolunteerId: string;
  verifiedByVolunteerName: string;
  qrCodeSerial: string;
  timestamp: string;
  status: 'Dispatched' | 'Delivered' | 'Verified';
}

export interface ShelterSensorData {
  id: string;
  shelterName: string;
  district: string;
  capacity: number;
  occupancy: number;
  toiletCount: number;
  femaleSafeZoneAvailable: boolean;
  infantFoodStockDays: number;
  waterSupplyLitres: number;
  medicalOfficerName: string;
  status: 'Normal' | 'Near Capacity' | 'Critical Overcrowded';
  lastUpdated: string;
}

export interface TubeWellSafetyRecord {
  id: string;
  tubeWellId: string;
  areaLocation: string;
  district: string;
  gpsCoords: { lat: number; lng: number };
  waterQualityStatus: 'Safe Drinking' | 'High Salinity' | 'Contaminated (Cholera/Arsenic)';
  phLevel: number;
  turbidityNtu: number;
  testedByVolunteerName: string;
  tabletsDistributedCount: number;
  testedDate: string;
}

export interface LivestockRescueTask {
  id: string;
  farmerName: string;
  contactPhone: string;
  district: string;
  locationArea: string;
  animalType: 'Cattle/Cows' | 'Goats/Sheep' | 'Poultry/Ducks';
  headCount: number;
  assignedMujibKillaName: string;
  transportMethod: 'Livestock Boat Trailer' | 'Tractor Float' | 'High-Ground Herding';
  volunteerSquadAssigned: string;
  status: 'Pending Rescue' | 'In Transit' | 'Safe at Killa';
  createdAt: string;
}

export interface GearStoreItem {
  id: string;
  name: string;
  category: 'Safety' | 'Navigation' | 'Lighting' | 'Telecom' | 'Medical';
  pointsCost: number;
  stockAvailable: number;
  description: string;
  imageUrl?: string;
}

export interface FieldMessStation {
  id: string;
  name: string;
  district: string;
  locationArea: string;
  gpsCoords: { lat: number; lng: number };
  mealType: 'Hot Cooked Meals (Kichuri/Beef)' | 'Dry Rations & Energy Bars' | 'Clean Bottled Water & ORS';
  currentServingsAvailable: number;
  restBedsAvailable: number;
  chargingPortsCount: number;
  operatingHours: string;
  managedByOrganization: string;
  status: 'OPEN_SERVING' | 'PREPARING' | 'SUPPLIES_LOW';
  contactPhone: string;
}

export interface RescueBuddyPair {
  id: string;
  primaryVolunteerName: string;
  buddyVolunteerName: string;
  squadName: string;
  district: string;
  lastCheckInTime: string;
  safetyStatus: 'SAFE' | 'CHECKIN_DUE' | 'DISTRESS_ALERT';
  checkInIntervalMinutes: number;
}

export interface MedicalTriageTag {
  id: string;
  patientIdTag: string;
  gender: 'Male' | 'Female' | 'Child';
  estimatedAge: number;
  triageCategory: 'RED_CRITICAL' | 'YELLOW_URGENT' | 'GREEN_MINOR' | 'BLACK_DECEASED';
  primaryInjury: string;
  pulseRateBpm: number;
  spo2Percent: number;
  locationFound: string;
  district: string;
  loggedByVolunteerName: string;
  timestamp: string;
}

export interface RescueKnotItem {
  id: string;
  nameBangla: string;
  nameEnglish: string;
  category: 'Anchor' | 'Joiner' | 'Loop' | 'Zipline High-Line';
  difficulty: 'Basic' | 'Intermediate' | 'Advanced';
  useCase: string;
  steps: string[];
  svgDiagramType: 'figure8' | 'bowline' | 'clove' | 'water' | 'square' | 'zipline';
}

export interface WeatherLightningAlert {
  id: string;
  district: string;
  locationSector: string;
  stormSeverity: 'Light Rain' | 'Severe Thunderstorm' | 'Extreme Squall';
  lightningStrikeCount: number;
  windSpeedKph: number;
  riverSurgeMeters: number;
  safetyAdvice: string;
  active: boolean;
  updatedAt: string;
}

export interface AmphibiousRoute {
  id: string;
  startLocation: string;
  destination: string;
  district: string;
  waterDepthFeet: number;
  recommendedVehicle: 'Engine Speedboat' | 'Amphibious Truck' | 'High-Clearance 4x4' | 'Rescue Kayak';
  passable: boolean;
  roadSubmergedPercent: number;
  notes: string;
}

export interface VoiceSosLoopState {
  id: string;
  messageText: string;
  language: 'Bangla' | 'English';
  isPlaying: boolean;
  repeatCount: number;
  broadcastRadiusMeters: number;
}

export interface VolunteerCvData {
  volunteerName: string;
  volunteerId: string;
  nidVerifiedStatus: string;
  district: string;
  totalMissionsCompleted: number;
  totalFieldHours: number;
  peopleRescuedCount: number;
  reliabilityScorePercent: number;
  certifications: string[];
  badges: string[];
  skills: string[];
  serviceHistorySummary: string;
}

// --- 11 New Advanced Features Types ---

export interface RareBloodDroneDispatch {
  id: string;
  patientName: string;
  bloodGroup: 'O-' | 'AB-' | 'A-' | 'B-';
  unitsNeeded: number;
  hospitalOrTent: string;
  district: string;
  distanceKm: number;
  coldBoxTempCelsius: number;
  flightEtaMinutes: number;
  status: 'DONOR_MATCHED' | 'DRONE_IN_FLIGHT' | 'DELIVERED';
  droneSerial: string;
}

export interface CryptographicDeedRecord {
  id: string;
  documentType: 'Smart NID' | 'Land Ownership Deed' | 'Emergency Relief Voucher' | 'Birth Certificate';
  ownerName: string;
  nidNumber: string;
  district: string;
  encryptedHash: string;
  fileSizeBytes: number;
  isBackedUpOffline: boolean;
  timestamp: string;
}

export interface CoastalSonarAlert {
  id: string;
  buoyStationName: string;
  coastalDistrict: string;
  seismicMagnitude: number;
  waterRecedenceMeters: number;
  waveSpeedKph: number;
  tsunamiOrSurgeLevel: 'Normal' | 'Surge Warning' | 'Tsunami Red Alert';
  sirenBroadcastTriggered: boolean;
  updatedAt: string;
}

export interface RiverErosionPrediction {
  id: string;
  riverName: 'Jamuna' | 'Padma' | 'Meghna' | 'Brahmaputra';
  embankmentSector: string;
  district: string;
  slumpingRiskPercent: number;
  hoursUntilCollapse: number;
  affectedHouseholdsCount: number;
  evacuationStatus: 'MONITORING' | 'EVACUATION_ORDERED' | 'DISMANTLED';
  aiConfidenceScore: number;
}

export interface AntiVenomInventory {
  id: string;
  healthComplexName: string;
  district: string;
  cobraVialsCount: number;
  kraitVialsCount: number;
  vipersVialsCount: number;
  emergencyDoctorOnDuty: string;
  contactPhone: string;
  courierBoatStatus: 'READY' | 'EN_ROUTE';
}

export interface HamRadioPacketMessage {
  id: string;
  callsign: string;
  frequencyMhz: number;
  mode: 'Winlink HF' | 'APRS VHF' | 'AX.25 Packet';
  originDistrict: string;
  targetCallsign: string;
  payloadText: string;
  signalStrengthRsi: number;
  timestamp: string;
}

export interface SubmergedGridBreakerStatus {
  id: string;
  substationName: string;
  utilityCompany: 'BREB (Rural Electrification)' | 'PDB (Power Dev Board)' | 'DPDC';
  district: string;
  waterLevelInchesAboveTransformer: number;
  autoBreakerStatus: 'NORMAL_ON' | 'TRIPPED_SAFE' | 'MANUAL_ISOLATED';
  riskElectrocutionZone: string;
  lastSignalTime: string;
}

export interface MaternalEmergencyRecord {
  id: string;
  motherName: string;
  husbandOrGuardian: string;
  pregnancyGestationalWeeks: number;
  expectedDeliveryDate: string;
  unionOrVillage: string;
  district: string;
  contactPhone: string;
  assignedEmergencyBoat: string;
  evacuationStatus: 'PRE_REGISTERED' | 'BOAT_DISPATCHED' | 'SAFE_AT_MATERNITY_WARD';
}

export interface TeleIcuSurgerySession {
  id: string;
  fieldMedicalTentId: string;
  patientInitials: string;
  district: string;
  seniorSurgeonName: string;
  hospitalAffiliation: 'Dhaka Medical College Hospital' | 'Sylhet Osmani Medical' | 'Chittagong Medical';
  satelliteBandwidthMbps: number;
  surgeryType: 'Trauma Debridement' | 'Emergency Laparotomy' | 'Vascular Repair';
  connectionStatus: 'CONNECTED_4K' | 'ENCRYPTED_SATELLITE_LINK';
}

export interface HillTractLandslideSensor {
  id: string;
  hillSectorName: string;
  district: 'Rangamati' | 'Bandarban' | 'Khagrachari' | 'Chittagong';
  soilMoisturePercent: number;
  vibrationHz: number;
  landslideProbabilityPercent: number;
  hoursUntilSlide: number;
  sirenActivated: boolean;
  status: 'STABLE' | 'WARNING' | 'EVACUATE_IMMEDIATELY';
}

export interface SalineCropSeedGrant {
  id: string;
  farmerName: string;
  contactPhone: string;
  coastalDistrict: string;
  floodedPaddyAreaDecimals: number;
  assignedSeedVariety: 'BRRI Dhan-47 (Salt Tolerant)' | 'BRRI Dhan-67' | 'BINA Dhan-10';
  seedQuantityKg: number;
  rehabilitationGrantAmountBdt: number;
  status: 'APPROVED' | 'DISPATCHED' | 'RECEIVED';
}

export interface WaterPathogenAnalysis {
  id: string;
  waterSourceLocation: string;
  district: string;
  pathogenType: 'Vibrio Cholerae' | 'E. Coli' | 'Arsenic High' | 'Safe Water';
  contaminationLevelPercent: number;
  safeForDrinking: boolean;
  testTimestamp: string;
  recommendedAction: string;
}

export interface MicroGpsObstacle {
  id: string;
  obstacleType: 'Washed-Away Culvert' | 'Fallen Power Line' | 'Submerged Tree' | 'Collapsed Bridge Segment';
  locationName: string;
  district: string;
  coordinates: string;
  severity: 'CRITICAL_BLOCK' | 'PASSABLE_BOAT_ONLY' | 'CAUTION_SLOW';
  reportedByCallsign: string;
  confirmationsCount: number;
  reportedTime: string;
}

export interface IotVolunteerVital {
  id: string;
  volunteerName: string;
  squadRole: string;
  heartRateBpm: number;
  coreBodyTempCelsius: number;
  hydrationPercent: number;
  fatigueLevel: 'NORMAL' | 'ELEVATED' | 'HIGH_RISK_RECALL';
  riskAlert: 'None' | 'Heatstroke Hazard' | 'Hypothermia Risk' | 'Extreme Exhaustion';
  lastSyncTime: string;
}

export interface TraumaPtsdSession {
  id: string;
  volunteerInitials: string;
  recentIncident: string;
  ptsdScoreIndex: number;
  assignedPeerCounselor: string;
  sessionStatus: 'ASSESSMENT_COMPLETE' | 'COUNSELING_ACTIVE' | 'RESOLVED_HEALTHY';
  nextCheckInDate: string;
}

export interface AntiVenomColdChainUnit {
  id: string;
  coolerUnitSerial: string;
  assignedBoatName: string;
  district: string;
  currentTempCelsius: number;
  batteryPercent: number;
  storageStatus: 'OPTIMAL_COLD' | 'WARNING_WARMING' | 'CRITICAL_TEMP';
  lastAlertTime: string;
}

export interface HumanitarianCreditRecord {
  id: string;
  volunteerName: string;
  verifiedFieldHours: number;
  cpdCreditsEarned: number;
  badgeTier: 'Bronze Volunteer' | 'Silver Rescuer' | 'Gold Commander' | 'Diamond Veteran';
  unPartnerOrganization: 'UNICEF / BDRCS Verified' | 'UNHCR Disaster Wing' | 'IFRC Certified';
  issuedDate: string;
  qrCertificateHash: string;
}





