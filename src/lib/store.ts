import fs from 'fs';
import path from 'path';
import { calculateDonorEligibility } from './blood-engine';
import {
  User,
  EmergencyRequest,
  Shelter,
  Hospital,
  ReliefResource,
  HazardReport,
  DisasterAlert,
  ChatMessage,
  CyberTrafficSample,
  ClusterDiscovery,
  AvailabilityStatus,
  ReliefDemandRequest,
  EmergencyContactEntry,
  SafetyCheckIn,
  MissingPersonReport,
  BloodDonationRequest,
  BloodDonorRegistration,
  PreparednessGuideline,
  RecoveryDemand,
  MonetaryDonation,
  DonationLedgerEntry,
  InKindPledge,
  RiverGaugeStation,
  WeatherThreatRadar,
  FamilyCircleMember,
  CrowdsourcedWaterDepth,
  ReliefAidVoucher,
  CashAidDisbursement,
  EvacuationRoute,
  RouteStrandedReport,
  EvacuationTravelMode,
  InstitutionalBloodStock,
  EmergencyChargingHub,
  LivestockEvacuationZone,
  NeighborAidItem,
  DisasterFactCheck,
  CitizenVulnerabilityProfile,
  SatelliteInundationForecast,
  DroneDropZoneSafety,
  TrainingModule,
  VolunteerShift,
  VolunteerTeam,
  VolunteerRide,
  FieldReport,
  LeaderboardEntry,
  VolunteerCertificate,
} from '@/types';
import {
  SEED_USERS,
  SEED_REQUESTS,
  SEED_SHELTERS,
  SEED_HOSPITALS,
  SEED_RESOURCES,
  SEED_HAZARDS,
  SEED_ALERTS,
  SEED_RELIEF_DEMANDS,
  SEED_SAFETY_CHECKINS,
  SEED_MISSING_PERSONS,
  SEED_BLOOD_REQUESTS,
  SEED_BLOOD_DONORS,
  SEED_EMERGENCY_CONTACTS,
  SEED_RECOVERY_DEMANDS,
  SEED_MONETARY_DONATIONS,
  SEED_DONATION_LEDGER,
  SEED_IN_KIND_PLEDGES,
  SEED_PREPAREDNESS_GUIDELINES,
  SEED_RIVER_GAUGES,
  SEED_WEATHER_RADAR,
  SEED_FAMILY_CIRCLE,
  SEED_WATER_DEPTH_REPORTS,
  SEED_RELIEF_VOUCHERS,
  SEED_CASH_AID_DISBURSEMENTS,
  SEED_EVACUATION_ROUTES,
  SEED_INSTITUTIONAL_BLOOD_STOCKS,
  SEED_CHARGING_HUBS,
  SEED_LIVESTOCK_ZONES,
  SEED_NEIGHBOR_AID,
  SEED_FACT_CHECKS,
  SEED_SATELLITE_INUNDATION,
  SEED_DRONE_DROP_ZONES,
  SEED_TRAINING_MODULES,
  SEED_VOLUNTEER_SHIFTS,
  SEED_VOLUNTEER_TEAMS,
  SEED_VOLUNTEER_RIDES,
  SEED_FIELD_REPORTS,
  SEED_LEADERBOARD,
  createSeedTrafficSamples,
} from './seed-data';
import { generatePcaClusters, evaluateTrafficSample } from './ids-engine';

// Singleton in-memory store for ResQ Bangladesh
class ResQDataStore {
  private users: User[] = [...SEED_USERS];
  private requests: EmergencyRequest[] = [...SEED_REQUESTS];
  private shelters: Shelter[] = [...SEED_SHELTERS];
  private hospitals: Hospital[] = [...SEED_HOSPITALS];
  private resources: ReliefResource[] = [...SEED_RESOURCES];
  private demands: ReliefDemandRequest[] = [...SEED_RELIEF_DEMANDS];
  private safetyCheckIns: SafetyCheckIn[] = [...SEED_SAFETY_CHECKINS];
  private missingPersons: MissingPersonReport[] = [...SEED_MISSING_PERSONS];
  private bloodRequests: BloodDonationRequest[] = [...SEED_BLOOD_REQUESTS];
  private bloodDonors: BloodDonorRegistration[] = [...SEED_BLOOD_DONORS];
  private preparednessGuidelines: PreparednessGuideline[] = [...SEED_PREPAREDNESS_GUIDELINES];
  private riverGauges: RiverGaugeStation[] = [...SEED_RIVER_GAUGES];
  private weatherRadar: WeatherThreatRadar = { ...SEED_WEATHER_RADAR };
  private familyCircle: FamilyCircleMember[] = [...SEED_FAMILY_CIRCLE];
  private waterDepthReports: CrowdsourcedWaterDepth[] = [...SEED_WATER_DEPTH_REPORTS];
  private reliefVouchers: ReliefAidVoucher[] = [...SEED_RELIEF_VOUCHERS];
  private cashAidDisbursements: CashAidDisbursement[] = [...SEED_CASH_AID_DISBURSEMENTS];
  private evacuationRoutes: EvacuationRoute[] = [...SEED_EVACUATION_ROUTES];
  private strandedReports: RouteStrandedReport[] = [];
  private institutionalBloodStocks: InstitutionalBloodStock[] = [...SEED_INSTITUTIONAL_BLOOD_STOCKS];
  private chargingHubs: EmergencyChargingHub[] = [...SEED_CHARGING_HUBS];
  private livestockZones: LivestockEvacuationZone[] = [...SEED_LIVESTOCK_ZONES];
  private neighborAidList: NeighborAidItem[] = [...SEED_NEIGHBOR_AID];
  private factChecks: DisasterFactCheck[] = [...SEED_FACT_CHECKS];
  private vulnerabilityProfiles: CitizenVulnerabilityProfile[] = [];
  private satelliteInundation: SatelliteInundationForecast[] = [...SEED_SATELLITE_INUNDATION];
  private droneDropZones: DroneDropZoneSafety[] = [...SEED_DRONE_DROP_ZONES];
  private trainingModules: TrainingModule[] = [...SEED_TRAINING_MODULES];
  private volunteerShifts: VolunteerShift[] = [...SEED_VOLUNTEER_SHIFTS];
  private volunteerTeams: VolunteerTeam[] = [...SEED_VOLUNTEER_TEAMS];
  private volunteerRides: VolunteerRide[] = [...SEED_VOLUNTEER_RIDES];
  private fieldReports: FieldReport[] = [...SEED_FIELD_REPORTS];
  private leaderboard: LeaderboardEntry[] = [...SEED_LEADERBOARD];
  private recoveryDemands: RecoveryDemand[] = [...SEED_RECOVERY_DEMANDS];
  private monetaryDonations: MonetaryDonation[] = [...SEED_MONETARY_DONATIONS];
  private donationLedger: DonationLedgerEntry[] = [...SEED_DONATION_LEDGER];
  private inKindPledges: InKindPledge[] = [...SEED_IN_KIND_PLEDGES];
  private emergencyContacts: EmergencyContactEntry[] = [...SEED_EMERGENCY_CONTACTS];
  private hazards: HazardReport[] = [...SEED_HAZARDS];
  private alerts: DisasterAlert[] = [...SEED_ALERTS];
  private chatMessages: ChatMessage[] = [
    {
      id: 'msg-01',
      requestId: 'req-bd-101',
      senderId: 'usr-cit-01',
      senderName: 'Anwar Hossain',
      senderRole: 'citizen',
      text: 'Water is touching the roof edge now. Please hurry with the boat!',
      timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    },
    {
      id: 'msg-02',
      requestId: 'req-bd-101',
      senderId: 'usr-vol-01',
      senderName: 'Tanvir Ahmed',
      senderRole: 'volunteer',
      text: 'We are on our rescue speedboat passing Fulgazi Bazar. ETA 15 minutes. Stay tight on the roof with life vests if you have them!',
      timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    },
  ];
  private trafficSamples: CyberTrafficSample[] = createSeedTrafficSamples();
  private clusters: ClusterDiscovery[] = generatePcaClusters();

  // Socket broadcast callback
  private broadcastListener?: (event: string, data: any) => void;

  public setBroadcastListener(listener: (event: string, data: any) => void) {
    this.broadcastListener = listener;
  }

  private notify(event: string, data: any) {
    if (this.broadcastListener) {
      try {
        this.broadcastListener(event, data);
      } catch (err) {
        console.error('Broadcast notification error:', err);
      }
    }
  }

  // --- Users (persisted to local JSON file so registered accounts survive restarts) ---
  private getUsersFilePath(): string {
    return path.join(process.cwd(), 'data', 'registered-users.json');
  }

  private loadRegisteredUsers(): User[] {
    try {
      const filePath = this.getUsersFilePath();
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.error('Failed to read registered users file:', err);
    }
    return [];
  }

  private saveRegisteredUsers(registeredUsers: User[]): void {
    try {
      const filePath = this.getUsersFilePath();
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(filePath, JSON.stringify(registeredUsers, null, 2), 'utf8');
    } catch (err) {
      console.error('Failed to persist registered users file:', err);
    }
  }

  private getAllUsersMerged(): User[] {
    const registered = this.loadRegisteredUsers();
    const seenEmails = new Set(registered.map((u) => u.email.toLowerCase()));
    const seedOnly = this.users.filter((u) => !seenEmails.has(u.email.toLowerCase()));
    return [...registered, ...seedOnly];
  }

  public getUsers(): User[] {
    return this.getAllUsersMerged();
  }

  public getUserById(id: string): User | undefined {
    return this.getAllUsersMerged().find((u) => u.id === id);
  }

  public getUserByEmail(email: string): User | undefined {
    return this.getAllUsersMerged().find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  public createUser(user: Omit<User, 'id'>): User {
    const newUser: User = {
      ...user,
      id: `usr-${Date.now()}`,
    };
    const registered = this.loadRegisteredUsers();
    registered.unshift(newUser);
    this.saveRegisteredUsers(registered);
    this.users.unshift(newUser);
    return newUser;
  }

  public updateUserAvailability(userId: string, status: AvailabilityStatus): User | null {
    const user = this.users.find((u) => u.id === userId);
    if (!user) return null;
    user.availability = status;
    this.notify('volunteer:availability', { userId, availability: status });
    return user;
  }

  public updateVolunteerLocation(userId: string, lat: number, lng: number): User | null {
    const user = this.users.find((u) => u.id === userId);
    if (!user) return null;
    user.currentLocation = { lat, lng };
    this.notify('volunteer:location', { userId, lat, lng });
    return user;
  }

  public verifyVolunteer(userId: string, isVerified: boolean): User | null {
    const user = this.users.find((u) => u.id === userId);
    if (!user) return null;
    user.isVerified = isVerified;
    return user;
  }

  // --- Emergency Requests ---
  public getRequests(): EmergencyRequest[] {
    return this.requests;
  }

  public getRequestById(id: string): EmergencyRequest | undefined {
    return this.requests.find((r) => r.id === id);
  }

  public createRequest(reqData: Omit<EmergencyRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>): EmergencyRequest {
    const newReq: EmergencyRequest = {
      ...reqData,
      id: `req-bd-${Date.now()}`,
      status: 'Submitted',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.requests.unshift(newReq);
    this.notify('request:new', newReq);
    return newReq;
  }

  public updateRequestStatus(
    id: string,
    status: EmergencyRequest['status'],
    details?: {
      assignedVolunteerId?: string;
      assignedVolunteerName?: string;
      assignedVolunteerPhone?: string;
      assignedTeam?: string;
      estimatedResponseTimeMinutes?: number;
      completionProof?: EmergencyRequest['completionProof'];
      feedback?: EmergencyRequest['feedback'];
      finalPriority?: EmergencyRequest['finalPriority'];
    }
  ): EmergencyRequest | null {
    const req = this.requests.find((r) => r.id === id);
    if (!req) return null;

    req.status = status;
    req.updatedAt = new Date().toISOString();

    if (details) {
      if (details.assignedVolunteerId !== undefined) req.assignedVolunteerId = details.assignedVolunteerId;
      if (details.assignedVolunteerName !== undefined) req.assignedVolunteerName = details.assignedVolunteerName;
      if (details.assignedVolunteerPhone !== undefined) req.assignedVolunteerPhone = details.assignedVolunteerPhone;
      if (details.assignedTeam !== undefined) req.assignedTeam = details.assignedTeam;
      if (details.estimatedResponseTimeMinutes !== undefined) req.estimatedResponseTimeMinutes = details.estimatedResponseTimeMinutes;
      if (details.completionProof !== undefined) req.completionProof = details.completionProof;
      if (details.feedback !== undefined) req.feedback = details.feedback;
      if (details.finalPriority !== undefined) req.finalPriority = details.finalPriority;
    }

    this.notify('request:updated', req);
    return req;
  }

  // --- Shelters ---
  public getShelters(): Shelter[] {
    return this.shelters;
  }

  public updateShelterOccupancy(id: string, newOccupancy: number): Shelter | null {
    const shelter = this.shelters.find((s) => s.id === id);
    if (!shelter) return null;
    shelter.currentOccupancy = newOccupancy;
    if (newOccupancy >= shelter.capacity) {
      shelter.status = 'Full';
    } else if (newOccupancy >= shelter.capacity * 0.85) {
      shelter.status = 'Near Capacity';
    } else {
      shelter.status = 'Active';
    }
    this.notify('shelter:updated', shelter);
    return shelter;
  }

  public addShelter(shelter: Omit<Shelter, 'id'>): Shelter {
    const newShelter: Shelter = { ...shelter, id: `shl-${Date.now()}` };
    this.shelters.push(newShelter);
    return newShelter;
  }

  // --- Hospitals ---
  public getHospitals(): Hospital[] {
    return this.hospitals;
  }

  public updateHospitalBeds(id: string, availableBeds: number, availableIcuBeds: number): Hospital | null {
    const hosp = this.hospitals.find((h) => h.id === id);
    if (!hosp) return null;
    hosp.availableBeds = availableBeds;
    hosp.availableIcuBeds = availableIcuBeds;
    this.notify('hospital:updated', hosp);
    return hosp;
  }

  // --- Resources ---
  public getResources(): ReliefResource[] {
    return this.resources;
  }

  public allocateResource(id: string, quantityToAllocate: number): ReliefResource | null {
    const res = this.resources.find((r) => r.id === id);
    if (!res) return null;
    res.allocated += quantityToAllocate;
    res.remaining = Math.max(0, res.quantity - res.allocated);
    if (res.remaining === 0) {
      res.status = 'Critical Shortage';
    } else if (res.remaining < res.quantity * 0.25) {
      res.status = 'Low Stock';
    } else {
      res.status = 'In Stock';
    }
    this.notify('resource:updated', res);
    return res;
  }

  public addResourceStock(id: string, additionalQty: number): ReliefResource | null {
    const res = this.resources.find((r) => r.id === id);
    if (!res) return null;
    res.quantity += additionalQty;
    res.remaining = res.quantity - res.allocated;
    res.status = res.remaining > res.quantity * 0.25 ? 'In Stock' : 'Low Stock';
    this.notify('resource:updated', res);
    return res;
  }

  // --- Relief Demand Requests ---
  public getDemands(): ReliefDemandRequest[] {
    return this.demands;
  }

  public createDemand(demand: Omit<ReliefDemandRequest, 'id' | 'createdAt' | 'status'>): ReliefDemandRequest {
    const newDemand: ReliefDemandRequest = {
      ...demand,
      id: `dem-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    this.demands.unshift(newDemand);
    this.notify('demand:new', newDemand);
    return newDemand;
  }

  // --- Safety Check-Ins ---
  public getSafetyCheckIns(): SafetyCheckIn[] {
    return this.safetyCheckIns;
  }

  public createSafetyCheckIn(checkIn: Omit<SafetyCheckIn, 'id' | 'createdAt'>): SafetyCheckIn {
    const newCheckIn: SafetyCheckIn = {
      ...checkIn,
      id: `chk-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    this.safetyCheckIns.unshift(newCheckIn);
    this.notify('safety:checkin', newCheckIn);
    return newCheckIn;
  }

  // --- Missing Persons ---
  public getMissingPersons(): MissingPersonReport[] {
    return this.missingPersons;
  }

  public createMissingPerson(report: Omit<MissingPersonReport, 'id' | 'createdAt' | 'status'>): MissingPersonReport {
    const newReport: MissingPersonReport = {
      ...report,
      id: `mis-${Date.now()}`,
      status: 'MISSING',
      createdAt: new Date().toISOString(),
    };
    this.missingPersons.unshift(newReport);
    this.notify('missing:new', newReport);
    return newReport;
  }

  public markMissingPersonFound(id: string, foundAt?: string): MissingPersonReport | null {
    const person = this.missingPersons.find((p) => p.id === id);
    if (!person) return null;
    person.status = 'FOUND';
    person.foundAt = foundAt || 'Safely located and reunited';
    this.notify('missing:found', person);
    return person;
  }

  // --- Blood Bank: Requests & Donors ---
  public getBloodRequests(): BloodDonationRequest[] {
    return this.bloodRequests;
  }

  public createBloodRequest(req: Omit<BloodDonationRequest, 'id' | 'createdAt' | 'status' | 'respondedDonorsCount'>): BloodDonationRequest {
    const newReq: BloodDonationRequest = {
      ...req,
      id: `br-${Date.now().toString().slice(-4)}`,
      status: 'active',
      respondedDonorsCount: 0,
      createdAt: new Date().toISOString(),
    };
    this.bloodRequests.unshift(newReq);
    this.notify('blood:request:new', newReq);
    return newReq;
  }

  public respondToBloodRequest(id: string): BloodDonationRequest | null {
    const req = this.bloodRequests.find((b) => b.id === id);
    if (!req) return null;
    req.respondedDonorsCount += 1;
    this.notify('blood:request:updated', req);
    return req;
  }

  public getBloodDonors(): BloodDonorRegistration[] {
    return this.bloodDonors;
  }

  public registerBloodDonor(donor: Omit<BloodDonorRegistration, 'id' | 'createdAt'>): BloodDonorRegistration {
    const eligibility = calculateDonorEligibility(donor.lastDonationDate);
    const newDonor: BloodDonorRegistration = {
      ...donor,
      id: `don-${Date.now().toString().slice(-4)}`,
      totalDonationsCount: donor.totalDonationsCount || 1,
      badgeTier: donor.totalDonationsCount && donor.totalDonationsCount >= 6 ? 'Gold' : donor.totalDonationsCount && donor.totalDonationsCount >= 3 ? 'Silver' : 'Bronze',
      isAvailableNightCall: donor.isAvailableNightCall ?? true,
      readyToDonate: eligibility.readyToDonate,
      daysRemainingCooldown: eligibility.daysRemaining,
      availability: eligibility.readyToDonate ? 'Available' : 'Recently Donated',
      createdAt: new Date().toISOString(),
    };
    this.bloodDonors.unshift(newDonor);
    this.notify('blood:donor:new', newDonor);
    return newDonor;
  }

  public getInstitutionalBloodStocks(district?: string): InstitutionalBloodStock[] {
    if (!district || district === 'All') return this.institutionalBloodStocks;
    return this.institutionalBloodStocks.filter((s) => s.district.toLowerCase() === district.toLowerCase());
  }

  public updateDonorAvailability(id: string, availability: BloodDonorRegistration['availability'], isNightCall?: boolean): BloodDonorRegistration | null {
    const donor = this.bloodDonors.find((d) => d.id === id);
    if (!donor) return null;
    donor.availability = availability;
    if (isNightCall !== undefined) donor.isAvailableNightCall = isNightCall;
    this.notify('blood:donor:updated', donor);
    return donor;
  }

  // --- Emergency Contacts Directory ---
  public getEmergencyContacts(district?: string, category?: string): EmergencyContactEntry[] {
    let list = this.emergencyContacts;
    if (district && district !== 'All Districts') {
      list = list.filter((c) => c.district.toLowerCase() === district.toLowerCase());
    }
    if (category && category !== 'all') {
      list = list.filter((c) => c.category === category);
    }
    return list;
  }

  // --- Hazard Reports ---
  public getHazards(): HazardReport[] {
    return this.hazards;
  }

  public createHazard(report: Omit<HazardReport, 'id' | 'createdAt' | 'verified'>): HazardReport {
    const newHazard: HazardReport = {
      ...report,
      id: `haz-${Date.now()}`,
      verified: false,
      createdAt: new Date().toISOString(),
    };
    this.hazards.unshift(newHazard);
    this.notify('hazard:new', newHazard);
    return newHazard;
  }

  // --- Alerts ---
  public getAlerts(district?: string, verifiedOnly?: boolean): DisasterAlert[] {
    let filtered = this.alerts;
    if (verifiedOnly) {
      filtered = filtered.filter((a) => a.isVerified === true);
    }
    if (district) {
      filtered = filtered.filter((a) =>
        a.targetDistricts.some((d) => d.toLowerCase() === district.toLowerCase())
      );
    }
    return filtered;
  }

  public createAlert(alertData: Omit<DisasterAlert, 'id' | 'broadcastTime' | 'active'>): DisasterAlert {
    const newAlert: DisasterAlert = {
      ...alertData,
      id: `alt-${Date.now()}`,
      broadcastTime: new Date().toISOString(),
      active: true,
    };
    this.alerts.unshift(newAlert);
    this.notify('alert:broadcast', newAlert);
    return newAlert;
  }

  // --- Chat ---
  public getMessagesByRequest(requestId: string): ChatMessage[] {
    return this.chatMessages.filter((m) => m.requestId === requestId);
  }

  public addMessage(msg: Omit<ChatMessage, 'id' | 'timestamp'>): ChatMessage {
    const newMsg: ChatMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    this.chatMessages.push(newMsg);
    this.notify('chat:message', newMsg);
    return newMsg;
  }

  // --- Project 05 Cybersecurity IDS ---
  public getTrafficSamples(): CyberTrafficSample[] {
    return this.trafficSamples;
  }

  public addTrafficSample(sample: Omit<CyberTrafficSample, 'id' | 'timestamp' | 'detection'>, hint?: string): CyberTrafficSample {
    const detection = evaluateTrafficSample(sample, hint);
    const newSample: CyberTrafficSample = {
      ...sample,
      id: `flw-live-${Date.now()}`,
      timestamp: new Date().toISOString(),
      detection,
    };
    this.trafficSamples.unshift(newSample);
    if (this.trafficSamples.length > 50) this.trafficSamples.pop();

    if (detection.isAlert) {
      this.notify('security:alert', newSample);
    }
    return newSample;
  }

  public getClusters(): ClusterDiscovery[] {
    return this.clusters;
  }

  public updateClusterLabel(clusterId: number, pseudoLabel: string): ClusterDiscovery | null {
    const cluster = this.clusters.find((c) => c.clusterId === clusterId);
    if (!cluster) return null;
    cluster.pseudoLabel = pseudoLabel;
    cluster.status = 'Pseudo-Labeled';
    return cluster;
  }

  public triggerContinualRetraining(clusterId: number): { success: boolean; message: string; updatedClusters: ClusterDiscovery[] } {
    const cluster = this.clusters.find((c) => c.clusterId === clusterId);
    if (cluster) {
      cluster.status = 'Retrained';
    }
    this.notify('security:retrained', { clusterId, message: 'Incremental model weights updated via continual learning pipeline' });
    return {
      success: true,
      message: `Model weights updated for cluster #${clusterId} (${cluster?.pseudoLabel || 'New Family'}). WOSR threshold calibrated.`,
      updatedClusters: this.clusters,
    };
  }
  // --- Recovery & Rebuild Demands ---
  public getRecoveryDemands(track?: string, district?: string): RecoveryDemand[] {
    let list = this.recoveryDemands;
    if (track && track !== 'all') {
      list = list.filter((r) => r.track === track);
    }
    if (district && district !== 'All Districts') {
      list = list.filter((r) => r.district.toLowerCase() === district.toLowerCase());
    }
    return list;
  }

  public createRecoveryDemand(demand: Omit<RecoveryDemand, 'id' | 'createdAt' | 'status'>): RecoveryDemand {
    const prefix = demand.track === 'housing' ? 'RD' : 'LH';
    const newDemand: RecoveryDemand = {
      ...demand,
      id: `${prefix}-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Submitted',
      createdAt: new Date().toISOString(),
    };
    this.recoveryDemands.unshift(newDemand);
    this.notify('recovery:new', newDemand);
    return newDemand;
  }

  public updateRecoveryDemandStatus(id: string, status: any, assignedTo?: string, note?: string): RecoveryDemand | null {
    const demand = this.recoveryDemands.find((d) => d.id === id);
    if (!demand) return null;
    demand.status = status;
    if (assignedTo) demand.assignedTo = assignedTo;
    if (note) demand.note = note;
    this.notify('recovery:updated', demand);
    return demand;
  }

  // --- Monetary Donations ---
  public getMonetaryDonations(): MonetaryDonation[] {
    return this.monetaryDonations;
  }

  public createMonetaryDonation(donation: Omit<MonetaryDonation, 'id' | 'createdAt' | 'receiptNumber'>): MonetaryDonation {
    const receiptNum = `RESQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newDonation: MonetaryDonation = {
      ...donation,
      id: `don-m-${Date.now()}`,
      receiptNumber: receiptNum,
      createdAt: new Date().toISOString(),
    };
    this.monetaryDonations.unshift(newDonation);
    this.notify('donation:new', newDonation);
    return newDonation;
  }

  public getDonationLedger(): DonationLedgerEntry[] {
    return this.donationLedger;
  }

  // --- In-Kind Goods Pledges ---
  public getInKindPledges(): InKindPledge[] {
    return this.inKindPledges;
  }

  public createInKindPledge(pledge: Omit<InKindPledge, 'id' | 'createdAt' | 'status'>): InKindPledge {
    const newPledge: InKindPledge = {
      ...pledge,
      id: `IK-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Pledged',
      createdAt: new Date().toISOString(),
    };
    this.inKindPledges.unshift(newPledge);
    this.notify('inkind:new', newPledge);
    return newPledge;
  }

  // --- Disaster Preparedness Guidelines ---
  public getPreparednessGuidelines(type?: string): PreparednessGuideline[] {
    if (!type || type === 'all') return this.preparednessGuidelines;
    return this.preparednessGuidelines.filter(
      (g) => g.disasterType.toLowerCase() === type.toLowerCase()
    );
  }
  // --- River Gauges & Weather Threat Radar ---
  public getRiverGauges(district?: string): RiverGaugeStation[] {
    if (!district) return this.riverGauges;
    return this.riverGauges.filter((rg) => rg.district.toLowerCase() === district.toLowerCase());
  }

  public getWeatherThreatRadar(): WeatherThreatRadar {
    return this.weatherRadar;
  }

  // --- Family Safety Circle ---
  public getFamilyCircle(citizenId?: string): FamilyCircleMember[] {
    if (!citizenId) return this.familyCircle;
    return this.familyCircle.filter((m) => m.citizenId === citizenId);
  }

  public addFamilyMember(member: Omit<FamilyCircleMember, 'id' | 'lastUpdated'>): FamilyCircleMember {
    const newMember: FamilyCircleMember = {
      ...member,
      id: `fam-${Date.now()}`,
      lastUpdated: 'Just now'
    };
    this.familyCircle.unshift(newMember);
    this.notify('family:updated', newMember);
    return newMember;
  }

  public updateFamilyMemberStatus(id: string, status: FamilyCircleMember['status'], lastLocation?: string): FamilyCircleMember | null {
    const member = this.familyCircle.find((m) => m.id === id);
    if (!member) return null;
    member.status = status;
    if (lastLocation) member.lastLocation = lastLocation;
    member.lastUpdated = 'Just now';
    this.notify('family:updated', member);
    return member;
  }

  // --- Crowdsourced Water Depth ---
  public getWaterDepthReports(district?: string): CrowdsourcedWaterDepth[] {
    if (!district) return this.waterDepthReports;
    return this.waterDepthReports.filter((w) => w.district.toLowerCase() === district.toLowerCase());
  }

  public createWaterDepthReport(report: Omit<CrowdsourcedWaterDepth, 'id' | 'reportedAt' | 'verifiedByResponders'>): CrowdsourcedWaterDepth {
    const newReport: CrowdsourcedWaterDepth = {
      ...report,
      id: `wd-${Date.now()}`,
      reportedAt: 'Just now',
      verifiedByResponders: true
    };
    this.waterDepthReports.unshift(newReport);
    this.notify('waterdepth:new', newReport);
    return newReport;
  }

  // --- Relief Vouchers & Cash Aid ---
  public getReliefVouchers(phone?: string): ReliefAidVoucher[] {
    if (!phone) return this.reliefVouchers;
    return this.reliefVouchers.filter((v) => v.beneficiaryPhone === phone);
  }

  public getCashAidDisbursements(phone?: string): CashAidDisbursement[] {
    if (!phone) return this.cashAidDisbursements;
    return this.cashAidDisbursements.filter((c) => c.beneficiaryPhone === phone);
  }
  // --- AI Safest Escape Routes ---
  public calculateSafestRoute(district?: string, origin?: string, mode: EvacuationTravelMode = 'foot'): EvacuationRoute {
    const d = district || 'Feni';
    const match = this.evacuationRoutes.find(
      (r) => r.district.toLowerCase() === d.toLowerCase() && r.travelMode === mode
    );

    if (match) return match;

    // Default fallback to first foot route or first available
    return this.evacuationRoutes[0];
  }

  public getEvacuationRoutes(district?: string): EvacuationRoute[] {
    if (!district) return this.evacuationRoutes;
    return this.evacuationRoutes.filter((r) => r.district.toLowerCase() === district.toLowerCase());
  }

  public createStrandedReport(data: Omit<RouteStrandedReport, 'id' | 'timestamp' | 'status'>): RouteStrandedReport {
    const report: RouteStrandedReport = {
      ...data,
      id: `str-${Date.now()}`,
      status: 'PENDING_RESCUE',
      timestamp: new Date().toISOString()
    };
    this.strandedReports.unshift(report);
    this.notify('stranded:new', report);
    return report;
  }

  public getStrandedReports(district?: string): RouteStrandedReport[] {
    if (!district) return this.strandedReports;
    return this.strandedReports.filter((s) => s.district.toLowerCase() === district.toLowerCase());
  }

  // --- 10 Citizen Life-Saving Feature Accessors ---
  public getChargingHubs(district?: string): EmergencyChargingHub[] {
    if (!district || district === 'All Districts') return this.chargingHubs;
    return this.chargingHubs.filter(h => h.district.toLowerCase() === district.toLowerCase());
  }

  public registerChargingHub(hub: Omit<EmergencyChargingHub, 'id' | 'lastReported'>): EmergencyChargingHub {
    const newHub: EmergencyChargingHub = {
      ...hub,
      id: 'chg-' + Date.now(),
      lastReported: 'Just now'
    };
    this.chargingHubs.unshift(newHub);
    this.notify('charging:new', newHub);
    return newHub;
  }

  public getLivestockZones(district?: string): LivestockEvacuationZone[] {
    if (!district || district === 'All Districts') return this.livestockZones;
    return this.livestockZones.filter(z => z.district.toLowerCase() === district.toLowerCase());
  }

  public getNeighborAid(district?: string): NeighborAidItem[] {
    if (!district || district === 'All Districts') return this.neighborAidList;
    return this.neighborAidList.filter(n => n.district.toLowerCase() === district.toLowerCase());
  }

  public createNeighborAid(item: Omit<NeighborAidItem, 'id' | 'status' | 'timestamp'>): NeighborAidItem {
    const newItem: NeighborAidItem = {
      ...item,
      id: 'na-' + Date.now(),
      status: 'ACTIVE',
      timestamp: 'Just now'
    };
    this.neighborAidList.unshift(newItem);
    this.notify('neighborAid:new', newItem);
    return newItem;
  }

  public getFactChecks(): DisasterFactCheck[] {
    return this.factChecks;
  }

  public saveVulnerabilityProfile(profile: Omit<CitizenVulnerabilityProfile, 'id' | 'updatedAt'>): CitizenVulnerabilityProfile {
    const existingIndex = this.vulnerabilityProfiles.findIndex(p => p.contactNumber === profile.contactNumber);
    const newProfile: CitizenVulnerabilityProfile = {
      ...profile,
      id: existingIndex >= 0 ? this.vulnerabilityProfiles[existingIndex].id : 'vul-' + Date.now(),
      updatedAt: new Date().toISOString()
    };
    if (existingIndex >= 0) {
      this.vulnerabilityProfiles[existingIndex] = newProfile;
    } else {
      this.vulnerabilityProfiles.unshift(newProfile);
    }
    this.notify('vulnerability:updated', newProfile);
    return newProfile;
  }

  public getVulnerabilityProfiles(district?: string): CitizenVulnerabilityProfile[] {
    if (!district || district === 'All Districts') return this.vulnerabilityProfiles;
    return this.vulnerabilityProfiles.filter(p => p.district.toLowerCase() === district.toLowerCase());
  }

  public getSatelliteInundation(district?: string): SatelliteInundationForecast[] {
    if (!district || district === 'All Districts') return this.satelliteInundation;
    return this.satelliteInundation.filter(i => i.district.toLowerCase() === district.toLowerCase());
  }

  public getDroneDropZones(district?: string): DroneDropZoneSafety[] {
    if (!district || district === 'All Districts') return this.droneDropZones;
    return this.droneDropZones.filter(d => d.district.toLowerCase() === district.toLowerCase());
  }


  // --- VOLUNTEER PORTAL STORE METHODS ---

  public getTrainingModules(): TrainingModule[] {
    return this.trainingModules;
  }

  public completeTrainingQuiz(userId: string, moduleId: string): { success: boolean; certificate?: VolunteerCertificate; module?: TrainingModule } {
    const module = this.trainingModules.find(m => m.id === moduleId);
    if (!module) return { success: false };

    module.progressPercent = 100;
    module.completed = true;

    // Grant user certificate and skill badge
    const user = this.users.find(u => u.id === userId);
    let cert: VolunteerCertificate | undefined;

    if (user) {
      if (!user.badges) user.badges = [];
      if (module.unlockedSkillBadge && !user.badges.includes(module.unlockedSkillBadge)) {
        user.badges.push(module.unlockedSkillBadge);
      }
      if (!user.skills) user.skills = [];
      if (!user.skills.includes(module.category)) {
        user.skills.push(module.category);
      }

      cert = {
        id: 'cert-' + Date.now(),
        title: module.title + ' Certificate of Excellence',
        issueDate: new Date().toISOString().split('T')[0],
        certificateCode: 'RESQ-CERT-' + Math.floor(100000 + Math.random() * 900000),
        moduleTitle: module.title,
        qrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=VERIFIED_VOLUNTEER_' + userId + '_' + module.id
      };

      if (!user.certificates) user.certificates = [];
      user.certificates.unshift(cert);
    }

    this.notify('training:completed', { userId, moduleId, cert });
    return { success: true, certificate: cert, module };
  }

  public getVolunteerShifts(): VolunteerShift[] {
    return this.volunteerShifts;
  }

  public bookVolunteerShift(userId: string, userName: string, shiftId: string): { success: boolean; message?: string; shift?: VolunteerShift } {
    const targetShift = this.volunteerShifts.find(s => s.id === shiftId);
    if (!targetShift) return { success: false, message: 'Shift slot not found.' };

    if (targetShift.status === 'Booked' && targetShift.volunteerId !== userId) {
      return { success: false, message: 'This shift is already booked by another volunteer.' };
    }

    // Check conflict: Does user have any OTHER booked shift with same date and timeSlot?
    const hasConflict = this.volunteerShifts.some(s => 
      s.id !== shiftId &&
      s.volunteerId === userId &&
      s.status === 'Booked' &&
      s.date === targetShift.date &&
      s.timeSlot === targetShift.timeSlot
    );

    if (hasConflict) {
      targetShift.status = 'Conflict';
      this.notify('shift:conflict', { userId, shiftId });
      return { success: false, message: 'Shift Conflict Detected! You are already booked in an overlapping time slot on this date.' };
    }

    targetShift.volunteerId = userId;
    targetShift.volunteerName = userName;
    targetShift.status = 'Booked';

    this.notify('shift:booked', targetShift);
    return { success: true, shift: targetShift };
  }

  public getVolunteerTeams(): VolunteerTeam[] {
    return this.volunteerTeams;
  }

  public createVolunteerTeam(teamData: Omit<VolunteerTeam, 'id' | 'createdAt' | 'kanbanTasks'>): VolunteerTeam {
    const newTeam: VolunteerTeam = {
      ...teamData,
      id: 'vt-' + Date.now(),
      createdAt: 'Just now',
      kanbanTasks: [
        { id: 'kt-' + Date.now() + '-1', title: 'Assemble gear & confirm headcounts', status: 'In Progress', urgency: 'High' },
        { id: 'kt-' + Date.now() + '-2', title: 'Establish field communication link', status: 'Backlog', urgency: 'Medium' }
      ]
    };
    this.volunteerTeams.unshift(newTeam);
    this.notify('team:new', newTeam);
    return newTeam;
  }

  public updateKanbanTaskStatus(teamId: string, taskId: string, newStatus: 'Backlog' | 'In Progress' | 'Field Verification' | 'Done'): boolean {
    const team = this.volunteerTeams.find(t => t.id === teamId);
    if (!team) return false;
    const task = team.kanbanTasks.find(k => k.id === taskId);
    if (!task) return false;
    task.status = newStatus;
    this.notify('team:kanbanUpdated', { teamId, taskId, newStatus });
    return true;
  }

  public getVolunteerRides(): VolunteerRide[] {
    return this.volunteerRides;
  }

  public offerVolunteerRide(rideData: Omit<VolunteerRide, 'id' | 'passengerIds'>): VolunteerRide {
    const newRide: VolunteerRide = {
      ...rideData,
      id: 'vr-' + Date.now(),
      passengerIds: []
    };
    this.volunteerRides.unshift(newRide);
    this.notify('ride:new', newRide);
    return newRide;
  }

  public bookRideSeat(rideId: string, passengerId: string): { success: boolean; message?: string; ride?: VolunteerRide } {
    const ride = this.volunteerRides.find(r => r.id === rideId);
    if (!ride) return { success: false, message: 'Ride option not found.' };
    if (ride.availableSeats <= 0) return { success: false, message: 'No available seats remaining on this transport.' };
    if (ride.passengerIds.includes(passengerId)) return { success: false, message: 'You have already requested a seat on this ride.' };

    ride.passengerIds.push(passengerId);
    ride.availableSeats -= 1;
    this.notify('ride:booked', ride);
    return { success: true, ride };
  }

  public getFieldReports(): FieldReport[] {
    return this.fieldReports;
  }

  public submitFieldReport(report: Omit<FieldReport, 'id' | 'createdAt' | 'status'>): FieldReport {
    const newReport: FieldReport = {
      ...report,
      id: 'fr-' + Date.now(),
      status: 'Pending Review',
      createdAt: 'Just now'
    };
    this.fieldReports.unshift(newReport);
    this.notify('fieldReport:new', newReport);
    return newReport;
  }

  public getLeaderboard(): LeaderboardEntry[] {
    return this.leaderboard
      .map(entry => {
        const impactScore = 
          (entry.missionsCount * 20) +
          (entry.hoursCount * 2) +
          (entry.peopleAssisted * 3) +
          (entry.emergencyMissions * 30) +
          (entry.certificatesCount * 10);
        return { ...entry, impactScore };
      })
      .sort((a, b) => b.impactScore - a.impactScore)
      .map((entry, index) => ({ ...entry, rank: index + 1 }));
  }


  public registerDroneDropZone(zone: Omit<DroneDropZoneSafety, 'id' | 'createdAt' | 'airDropStatus'>): DroneDropZoneSafety {
    const newZone: DroneDropZoneSafety = {
      ...zone,
      id: 'dz-' + Date.now(),
      airDropStatus: 'PENDING_RECON',
      createdAt: 'Just now'
    };
    this.droneDropZones.unshift(newZone);
    this.notify('droneZone:new', newZone);
    return newZone;
  }


}

// Export singleton instance across the application
export const resqStore = new ResQDataStore();
