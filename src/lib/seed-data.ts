import {
  User,
  EmergencyRequest,
  Shelter,
  Hospital,
  ReliefResource,
  HazardReport,
  DisasterAlert,
  CyberTrafficSample,
  ReliefDemandRequest,
  EmergencyContactEntry,
  SafetyCheckIn,
  MissingPersonReport,
  BloodDonationRequest,
  BloodDonorRegistration,
  RiverGaugeStation,
  WeatherThreatRadar,
  FamilyCircleMember,
  CrowdsourcedWaterDepth,
  ReliefAidVoucher,
  CashAidDisbursement,
  EvacuationRoute,
  RouteStrandedReport,
  InstitutionalBloodStock,
  CitizenVulnerabilityProfile,
  EmergencyChargingHub,
  LivestockEvacuationZone,
  NeighborAidItem,
  DisasterFactCheck,
  FirstAidTriageCard,
  GoBagCategoryItem,
  SatelliteInundationForecast,
  DroneDropZoneSafety,
  TrainingModule,
  VolunteerShift,
  VolunteerTeam,
  VolunteerRide,
  FieldReport,
  LeaderboardEntry,
  GearItem,
  PsychCheckIn,
  FieldHazardItem,
  MicroInsuranceClaim,
  DroneWinchTask,
  PeerEndorsement,
  GpsSessionLog,
} from '@/types';
import { evaluateTrafficSample } from './ids-engine';

export const SEED_USERS: User[] = [
  {
    id: 'usr-admin-01',
    name: 'Major Rafiqul Islam (Retd.)',
    email: 'admin@resq.gov.bd',
    phone: '+880 1711-001122',
    password: 'password123',
    role: 'admin',
    district: 'Dhaka',
    address: 'National Disaster Operations Center, Agargaon, Dhaka',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    isVerified: true,
  },
  {
    id: 'usr-vol-01',
    name: 'Tanvir Ahmed',
    email: 'tanvir.volunteer@resq.gov.bd',
    phone: '+880 1819-234567',
    password: 'password123',
    role: 'volunteer',
    district: 'Feni',
    address: 'Trunk Road, Feni Sadar',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    isVerified: true,
    skills: ['Boat Pilot', 'Swiftwater Rescue', 'First Aid Responder', 'Drone Mapping'],
    availability: 'On Emergency Duty',
    currentLocation: { lat: 23.0159, lng: 91.3976 },
    emergencyContact: { name: 'Shahidul Alam', phone: '+880 1819-998877', relation: 'Brother' },
    stats: {
      missionsCompleted: 34,
      peopleHelped: 412,
      rating: 4.95,
      hoursContributed: 168,
    },
    badges: ['Flood Hero 2024', 'Rapid Responder', 'Water Rescue Specialist'],
  },
  {
    id: 'usr-vol-02',
    name: 'Dr. Sumaiya Khan',
    email: 'sumaiya.medic@resq.gov.bd',
    phone: '+880 1712-345678',
    password: 'password123',
    role: 'volunteer',
    district: 'Sylhet',
    address: 'Ambarkhana, Sylhet Sadar',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    isVerified: true,
    skills: ['Emergency Medicine', 'Pediatrics', 'Waterborne Disease Triage', 'Mental Health Counseling'],
    availability: 'Available',
    currentLocation: { lat: 24.8949, lng: 91.8687 },
    emergencyContact: { name: 'Farhana Khan', phone: '+880 1712-990011', relation: 'Mother' },
    stats: {
      missionsCompleted: 28,
      peopleHelped: 530,
      rating: 4.98,
      hoursContributed: 142,
    },
    badges: ['Medical Corps', 'Lifesaver Elite'],
  },
  {
    id: 'usr-cit-01',
    name: 'Anwar Hossain',
    email: 'anwar.citizen@gmail.com',
    phone: '+880 1912-789012',
    password: 'password123',
    role: 'citizen',
    district: 'Feni',
    address: 'Village: Uttar Anandapur, Fulgazi Upazila, Feni',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    isVerified: true,
    currentLocation: { lat: 23.0768, lng: 91.4312 },
    emergencyContact: { name: 'Mizanur Rahman', phone: '+880 1912-000111', relation: 'Neighbor' },
  },
];

export const SEED_REQUESTS: EmergencyRequest[] = [
  {
    id: 'req-bd-101',
    citizenId: 'usr-cit-01',
    citizenName: 'Anwar Hossain',
    citizenPhone: '+880 1912-789012',
    category: 'Rescue',
    initialPriority: 'Critical',
    aiPriority: {
      score: 96,
      calculatedPriority: 'Critical',
      confidence: 0.98,
      reasoning: 'Critical danger: 14 villagers including 4 infants stranded on tin roof with water reaching ceiling level.',
      factors: ['Rapidly rising flood surge', 'Infants & elderly present', 'Speedboat evacuation mandatory'],
    },
    finalPriority: 'Critical',
    affectedPeople: 14,
    location: {
      lat: 23.0768,
      lng: 91.4312,
      address: 'Fulgazi High School Road, Ward 3, Fulgazi, Feni',
      district: 'Feni',
      landmark: 'Near Fulgazi Union Parishad Building',
    },
    description: 'Muhuri river dam collapsed. Water is at 8 feet. 14 people are on the tin roof of our house. We have no food or drinking water since yesterday. Urgent rescue boat needed!',
    evidenceUrls: ['https://images.unsplash.com/photo-1547683905-f686c993aae5?w=600&auto=format&fit=crop&q=80'],
    status: 'In Progress',
    assignedVolunteerId: 'usr-vol-01',
    assignedVolunteerName: 'Tanvir Ahmed',
    assignedVolunteerPhone: '+880 1819-234567',
    assignedTeam: 'Feni Red Crescent Speedboat Unit Alpha',
    estimatedResponseTimeMinutes: 20,
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-bd-102',
    citizenId: 'usr-cit-02',
    citizenName: 'Rahima Begum',
    citizenPhone: '+880 1611-334455',
    category: 'Medicine',
    initialPriority: 'High',
    aiPriority: {
      score: 84,
      calculatedPriority: 'Critical',
      confidence: 0.94,
      reasoning: 'Snakebite report and acute diarrhea outbreak in flooded shelter with 22 people.',
      factors: ['Anti-venom requirement', 'Waterborne epidemic risk', 'Cut-off road access'],
    },
    finalPriority: 'Critical',
    affectedPeople: 22,
    location: {
      lat: 22.8695,
      lng: 91.0998,
      address: 'Kabirhat Cyclone Center, Ward 2',
      district: 'Noakhali',
      landmark: 'Behind Kabirhat Bazar Mosque',
    },
    description: 'Multiple children have high fever and vomiting. A woman was bitten by a snake while wading through flood water. We desperately need doctor and anti-venom + saline packs.',
    evidenceUrls: ['https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=600&auto=format&fit=crop&q=80'],
    status: 'Volunteer Assigned',
    assignedVolunteerId: 'usr-vol-02',
    assignedVolunteerName: 'Dr. Sumaiya Khan',
    assignedVolunteerPhone: '+880 1712-345678',
    assignedTeam: 'Sylhet-Noakhali Mobile Medical Wing',
    estimatedResponseTimeMinutes: 35,
    createdAt: new Date(Date.now() - 75 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-bd-103',
    citizenId: 'usr-cit-03',
    citizenName: 'Moniruzzaman Monir',
    citizenPhone: '+880 1715-998822',
    category: 'Water',
    initialPriority: 'High',
    aiPriority: {
      score: 74,
      calculatedPriority: 'High',
      confidence: 0.91,
      reasoning: 'Tube-wells submerged in flood water; 55 people without potable drinking water for 36 hours.',
      factors: ['Water contamination', 'Dehydration risk', 'High headcount'],
    },
    finalPriority: 'High',
    affectedPeople: 55,
    location: {
      lat: 25.0345,
      lng: 91.4023,
      address: 'Dharampasha Primary School ground',
      district: 'Sunamganj',
      landmark: 'Near Dharampasha Ferry Ghat',
    },
    description: 'All 4 tube-wells in our village are completely submerged by brown flood water. 55 villagers including children are having stomach ache from drinking contaminated water. Need water purification tablets and clean bottles.',
    evidenceUrls: ['https://images.unsplash.com/photo-1546422904-90eab23c3d7e?w=600&auto=format&fit=crop&q=80'],
    status: 'Under Review',
    createdAt: new Date(Date.now() - 110 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-bd-104',
    citizenId: 'usr-cit-04',
    citizenName: 'Bilkis Akter',
    citizenPhone: '+880 1823-112233',
    category: 'Food',
    initialPriority: 'Medium',
    aiPriority: {
      score: 62,
      calculatedPriority: 'Medium',
      confidence: 0.89,
      reasoning: 'Dry ration exhaustion for 12 flood victims housed on higher embankment.',
      factors: ['Food shortage', 'Isolated embankment road'],
    },
    finalPriority: 'Medium',
    affectedPeople: 12,
    location: {
      lat: 24.8949,
      lng: 91.8687,
      address: 'Gowainghat Riverbank Embankment, Sylhet',
      district: 'Sylhet',
    },
    description: 'Dry rations finished. Need rice, lentils, chira and matches to cook on raised mud stove.',
    evidenceUrls: [],
    status: 'Completed',
    assignedVolunteerId: 'usr-vol-02',
    assignedVolunteerName: 'Dr. Sumaiya Khan',
    completionProof: {
      photos: ['https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&auto=format&fit=crop&q=80'],
      notes: 'Delivered 12 dry food family packages with clean bottled water and oral saline.',
      deliveredResources: [
        { item: 'Dry Food Family Packs', qty: 12 },
        { item: '500ml Bottled Water', qty: 48 },
      ],
      peopleAssisted: 12,
      timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    },
    feedback: {
      rating: 5,
      comment: 'The volunteers arrived safely by boat and gave us dry food and clean water. May Allah bless them!',
      createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    },
    createdAt: new Date(Date.now() - 240 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
];

export const SEED_SHELTERS: Shelter[] = [
  {
    id: 'shl-05',
    name: 'Sylhet Govt. College Shelter',
    district: 'Sylhet',
    location: { lat: 24.8949, lng: 91.8687, address: 'College Road, Sylhet' },
    capacity: 500,
    currentOccupancy: 412,
    facilities: ['Safe Drinking Water', 'Community Kitchen', 'Solar Lighting'],
    condition: 'Good',
    status: 'Open',
    contactPerson: 'Principal Kabir Hossain',
    contactPhone: '+880 1819-334455',
  },
  {
    id: 'shl-06',
    name: 'Sunamganj High School',
    district: 'Sunamganj',
    location: { lat: 25.0715, lng: 91.4012, address: 'High School Road, Sunamganj' },
    capacity: 300,
    currentOccupancy: 298,
    facilities: ['Purified Tube-well', 'Sanitation', 'High Embankment'],
    condition: 'Fair',
    status: 'Nearly Full',
    contactPerson: 'Headmaster Aminul Islam',
    contactPhone: '+880 1711-889900',
  },
  {
    id: 'shl-07',
    name: "Cox's Bazar Cyclone Center",
    district: "Cox's Bazar",
    location: { lat: 21.4272, lng: 92.0058, address: 'Kolatoli Road, Cox\'s Bazar' },
    capacity: 800,
    currentOccupancy: 800,
    facilities: ['Reinforced Concrete Dome', 'Deep Tube-well', 'First Aid Station'],
    condition: 'Good',
    status: 'Full',
    contactPerson: 'Commander Jahangir',
    contactPhone: '+880 1912-334455',
  },
  {
    id: 'shl-08',
    name: 'Rangamati Community Hall',
    district: 'Rangamati',
    location: { lat: 22.6533, lng: 92.1753, address: 'Tribal Cultural Center Road, Rangamati' },
    capacity: 250,
    currentOccupancy: 60,
    facilities: ['Safe Drinking Water', 'Dry Food Storage'],
    condition: 'Poor',
    status: 'Open',
    contactPerson: 'Ching Mong Marma',
    contactPhone: '+880 1822-445566',
  },
  {
    id: 'shl-09',
    name: 'Gaibandha Union Parishad Center',
    district: 'Gaibandha',
    location: { lat: 25.3288, lng: 89.5430, address: 'Brahmaputra Flood Embankment, Gaibandha' },
    capacity: 400,
    currentOccupancy: 150,
    facilities: ['Community Hall', 'Hand Pump', 'Dry Rations'],
    condition: 'Fair',
    status: 'Open',
    contactPerson: 'UP Chairman Mofizur Rahman',
    contactPhone: '+880 1715-667788',
  },
  {
    id: 'shl-01',
    name: 'Feni Government Pilot High School Cyclone & Flood Shelter',
    district: 'Feni',
    location: { lat: 23.0186, lng: 91.3965, address: 'College Road, Feni Sadar' },
    capacity: 850,
    currentOccupancy: 640,
    facilities: ['Safe Drinking Water Plant', 'Solar Microgrid Backup', 'Emergency Medical Room', 'Sanitation', "Dedicated Women's Wing"],
    condition: 'Good',
    status: 'Active',
    contactPerson: 'Md. Nazrul Islam (Headmaster)',
    contactPhone: '+880 1711-456789',
  },
  {
    id: 'shl-02',
    name: 'Sylhet MC College Emergency Relief Shelter',
    district: 'Sylhet',
    location: { lat: 24.9015, lng: 91.8845, address: 'MC College Road, Tilagarh, Sylhet' },
    capacity: 1200,
    currentOccupancy: 910,
    facilities: ['Community Kitchen', 'Child Care Space', 'Purified Tube-well', 'Doctor on Call', 'Sanitary Pad Supplies'],
    condition: 'Good',
    status: 'Active',
    contactPerson: 'Prof. Anisul Haque',
    contactPhone: '+880 1819-334455',
  },
  {
    id: 'shl-03',
    name: 'Noakhali Zilla School Multipurpose Cyclone Shelter',
    district: 'Noakhali',
    location: { lat: 22.8715, lng: 91.0975, address: 'Court Road, Maijdee, Noakhali' },
    capacity: 950,
    currentOccupancy: 880,
    facilities: ['Solar Backup', 'Mobile Charging Hub', 'Safe Water Tank', 'Medical First Aid Station'],
    condition: 'Fair',
    status: 'Near Capacity',
    contactPerson: 'Sultan Mahmud (Coordinator)',
    contactPhone: '+880 1911-223344',
  },
  {
    id: 'shl-04',
    name: 'Sunamganj Haor District Stadium Shelter',
    district: 'Sunamganj',
    location: { lat: 25.0715, lng: 91.4012, address: 'Stadium Road, Sunamganj Sadar' },
    capacity: 600,
    currentOccupancy: 585,
    facilities: ['High Ground Helipad', 'Speedboat Dock', 'Emergency Dry Ration Godown'],
    condition: 'Fair',
    status: 'Near Capacity',
    contactPerson: 'Kazi Faruk (Sports Officer)',
    contactPhone: '+880 1612-887766',
  },
];

export const SEED_HOSPITALS: Hospital[] = [
  {
    id: 'hosp-01',
    name: 'Feni 250-Bed District Sadar Hospital',
    district: 'Feni',
    location: { lat: 23.0135, lng: 91.3995, address: 'Hospital Road, Feni' },
    totalBeds: 250,
    availableBeds: 24,
    icuBeds: 12,
    availableIcuBeds: 2,
    medicalSupplies: ['Anti-Snake Venom (42 vials)', 'IV Saline (850 bags)', 'Water Purification Tablets', 'Oxygen Cylinders (60)', 'Trauma Kits'],
    emergencyContact: '+880 331-74123',
    status: 'Operational',
  },
  {
    id: 'hosp-02',
    name: 'Sylhet MAG Osmani Medical College Hospital',
    district: 'Sylhet',
    location: { lat: 24.8992, lng: 91.8548, address: 'Medical Road, Kajolshah, Sylhet' },
    totalBeds: 900,
    availableBeds: 82,
    icuBeds: 40,
    availableIcuBeds: 5,
    medicalSupplies: ['Full Surgical Trauma Theatres', 'Pediatric ICU', 'Anti-venom Bank (120 vials)', 'Mobile Flood Ambulances'],
    emergencyContact: '+880 821-713667',
    status: 'Operational',
  },
  {
    id: 'hosp-03',
    name: 'Chittagong Medical College Hospital (CMCH)',
    district: 'Chittagong',
    location: { lat: 22.3585, lng: 91.8215, address: '57 K.B. Fazlul Kader Road, Chittagong' },
    totalBeds: 1300,
    availableBeds: 135,
    icuBeds: 50,
    availableIcuBeds: 7,
    medicalSupplies: ['Burn Unit', 'Emergency Orthopedics', 'Blood Bank (O+, B+, A+ stocked)', 'Heavy Disaster Rescue Ward'],
    emergencyContact: '+880 31-619400',
    status: 'Operational',
  },
];

export const SEED_RESOURCES: ReliefResource[] = [
  {
    id: 'res-01',
    category: 'Water',
    name: '500ml Bottled Mineral Water (Cartons of 24)',
    quantity: 4500,
    unit: 'Cartons',
    allocated: 2800,
    remaining: 1700,
    districtWarehouse: 'Feni Central Logistics Hub',
    status: 'Low Stock',
  },
  {
    id: 'res-02',
    category: 'Medicine',
    name: 'Oral Rehydration Saline (ORS - WHO Standard)',
    quantity: 25000,
    unit: 'Sachets',
    allocated: 14000,
    remaining: 11000,
    districtWarehouse: 'Sylhet Division Depot',
    status: 'In Stock',
  },
  {
    id: 'res-03',
    category: 'Food',
    name: 'Dry Family Food Ration (Chira, Gur, High-Protein Biscuits)',
    quantity: 8000,
    unit: 'Kits',
    allocated: 6400,
    remaining: 1600,
    districtWarehouse: 'Noakhali Emergency Godown',
    status: 'Low Stock',
  },
  {
    id: 'res-04',
    category: 'Emergency Equipment',
    name: 'Inflatable Rescue Boats (with 40HP Yamaha Motor)',
    quantity: 36,
    unit: 'Boats',
    allocated: 28,
    remaining: 8,
    districtWarehouse: 'Army & Fire Service Riverine Base, Feni',
    status: 'Critical Shortage',
  },
  {
    id: 'res-05',
    category: 'Emergency Equipment',
    name: 'Standard Life Jackets (Adult & Child)',
    quantity: 1500,
    unit: 'Pieces',
    allocated: 1150,
    remaining: 350,
    districtWarehouse: 'Sunamganj Disaster Depot',
    status: 'In Stock',
  },
  {
    id: 'res-06',
    category: 'Medicine',
    name: 'Polyvalent Anti-Snake Venom Vials',
    quantity: 220,
    unit: 'Vials',
    allocated: 165,
    remaining: 55,
    districtWarehouse: 'National Medical Store, Dhaka',
    status: 'Low Stock',
  },
];

export const SEED_RELIEF_DEMANDS: ReliefDemandRequest[] = [
  {
    id: 'dem-01',
    requestingFor: 'shelter',
    requesterName: 'Sylhet Govt. College Shelter Manager',
    shelterName: 'Sylhet Govt. College Shelter',
    district: 'Sylhet',
    contactNumber: '+880 1819-334455',
    locationArea: 'College Road, Sylhet',
    resourceNeeded: 'Blankets',
    quantity: 200,
    status: 'pending',
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: 'dem-02',
    requestingFor: 'shelter',
    requesterName: "Cox's Bazar Cyclone Center Admin",
    shelterName: "Cox's Bazar Cyclone Center",
    district: "Cox's Bazar",
    contactNumber: '+880 1912-334455',
    locationArea: 'Kolatoli Road, Cox\'s Bazar',
    resourceNeeded: 'Drinking Water (Liters)',
    quantity: 800,
    status: 'pending',
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 'dem-03',
    requestingFor: 'family',
    requesterName: 'Halima Begum',
    familySize: 5,
    district: 'Sylhet',
    contactNumber: '+880 1712-445566',
    locationArea: 'Near Surma Bridge',
    resourceNeeded: 'Food Packets',
    quantity: 10,
    status: 'pending',
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: 'dem-04',
    requestingFor: 'family',
    requesterName: 'Nazrul Islam',
    familySize: 3,
    district: 'Feni',
    contactNumber: '+880 1911-778899',
    locationArea: 'Fulgazi Embankment Ward 4',
    resourceNeeded: 'Tents / Shelter Materials',
    quantity: 1,
    status: 'pending',
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
];

// Seed Safety Check-Ins (Matching User Screenshot 1)
export const SEED_SAFETY_CHECKINS: SafetyCheckIn[] = [
  {
    id: 'chk-01',
    fullName: 'Kamal Hossain',
    currentLocation: 'Sylhet Govt. College Shelter',
    district: 'Sylhet',
    phoneNumber: '+880 1711-223344',
    status: 'SAFE',
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'chk-02',
    fullName: 'Ayesha Siddiqua',
    currentLocation: "Sunamganj, at relative's home",
    district: 'Sunamganj',
    phoneNumber: '+880 1819-556677',
    status: 'SAFE',
    createdAt: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
  },
  {
    id: 'chk-03',
    fullName: 'Rahim Uddin',
    currentLocation: 'Sylhet Govt. College Shelter',
    district: 'Sylhet',
    phoneNumber: '+880 1912-889900',
    status: 'SAFE',
    createdAt: new Date(Date.now() - 180 * 60 * 1000).toISOString(),
  },
  {
    id: 'chk-04',
    fullName: 'Farhana Akter',
    currentLocation: 'Feni Government Pilot High School Shelter',
    district: 'Feni',
    phoneNumber: '+880 1722-334455',
    status: 'SAFE',
    createdAt: new Date(Date.now() - 240 * 60 * 1000).toISOString(),
  },
];

// Seed Missing Persons (Matching User Screenshot 2)
export const SEED_MISSING_PERSONS: MissingPersonReport[] = [
  {
    id: 'mis-01',
    name: 'Abdul Karim',
    age: 62,
    lastSeenLocation: 'Near Surma Bridge, Sylhet',
    district: 'Sylhet',
    description: 'Wearing a grey panjabi, last seen evacuating by boat.',
    reporterName: 'Shirin Karim (daughter)',
    contactNumber: '+880 1711-223344',
    status: 'MISSING',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'mis-02',
    name: 'Mitu Akter',
    age: 9,
    lastSeenLocation: 'Sunamganj Government Primary School shelter',
    district: 'Sunamganj',
    description: 'Separated from family during evacuation. Wearing red frock.',
    reporterName: 'Rina Akter (mother)',
    contactNumber: '+880 1722-334455',
    status: 'MISSING',
    createdAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'mis-03',
    name: 'Joynal Abedin',
    age: 45,
    lastSeenLocation: 'Gaibandha Union Parishad road',
    district: 'Gaibandha',
    description: 'Went to check on livestock, has not returned.',
    reporterName: 'Salma Abedin (wife)',
    contactNumber: '+880 1733-445566',
    status: 'FOUND',
    foundAt: 'Gaibandha Union Parishad Center Safe Haven',
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
  },
];

// Seed Blood Donation Requests (Matching User Screenshot 3 & 4)
export const SEED_BLOOD_REQUESTS: BloodDonationRequest[] = [
  {
    id: 'br-401',
    bloodGroup: 'O+',
    unitsNeeded: 2,
    urgency: 'Critical',
    patientName: 'Abdul Malek',
    district: 'Sylhet',
    hospitalLocation: 'Sylhet MAG Osmani Medical College, Sylhet',
    contactNumber: '+880 1711-445566',
    status: 'active',
    respondedDonorsCount: 0,
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 'br-402',
    bloodGroup: 'A-',
    unitsNeeded: 1,
    urgency: 'Urgent',
    patientName: 'Nasima Begum',
    district: "Cox's Bazar",
    hospitalLocation: "Cox's Bazar Sadar Hospital, Cox's Bazar",
    contactNumber: '+880 1819-667788',
    status: 'active',
    respondedDonorsCount: 1,
    createdAt: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
  },
  {
    id: 'br-403',
    bloodGroup: 'B+',
    unitsNeeded: 3,
    urgency: 'Routine',
    patientName: 'Jashim Uddin',
    district: 'Gaibandha',
    hospitalLocation: 'Gaibandha General Hospital, Gaibandha',
    contactNumber: '+880 1912-112233',
    status: 'active',
    respondedDonorsCount: 0,
    createdAt: new Date(Date.now() - 150 * 60 * 1000).toISOString(),
  },
  {
    id: 'br-404',
    bloodGroup: 'AB+',
    unitsNeeded: 2,
    urgency: 'Critical',
    patientName: 'Shampa Rani',
    district: 'Feni',
    hospitalLocation: 'Feni 250-Bed District Sadar Hospital',
    contactNumber: '+880 1715-990011',
    status: 'active',
    respondedDonorsCount: 2,
    createdAt: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
  },
];

// Seed Registered Donors (Matching User Screenshot 3 & 4)
export const SEED_BLOOD_DONORS: BloodDonorRegistration[] = [
  {
    id: 'don-01',
    name: 'Rahim Uddin',
    bloodGroup: 'O+',
    district: 'Sylhet',
    area: 'Amberkhana',
    contactNumber: '+880 1711-889900',
    availability: 'Available',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'don-02',
    name: 'Farhana Khatun',
    bloodGroup: 'A-',
    district: "Cox's Bazar",
    area: 'Kolatoli',
    contactNumber: '+880 1819-223344',
    availability: 'Available',
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'don-03',
    name: 'Jamal Hossain',
    bloodGroup: 'B+',
    district: 'Gaibandha',
    area: 'Sadar',
    contactNumber: '+880 1912-556677',
    availability: 'Available',
    createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'don-04',
    name: 'Nusrat Jahan',
    bloodGroup: 'O-',
    district: 'Sylhet',
    area: 'Zindabazar',
    contactNumber: '+880 1611-334455',
    availability: 'Available',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'don-05',
    name: 'Tanvir Ahmed',
    bloodGroup: 'B+',
    district: 'Feni',
    area: 'Trunk Road',
    contactNumber: '+880 1819-234567',
    availability: 'Available',
    createdAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
  },
];

// Seed Emergency Contacts Directory by Area & District (Police, Fire Service, Hospital, Blood Bank)
export const SEED_EMERGENCY_CONTACTS: EmergencyContactEntry[] = [
  // Feni
  {
    id: 'con-01',
    name: 'Feni Model Police Station (OC Duty Desk)',
    category: 'police',
    district: 'Feni',
    area: 'Feni Sadar',
    phone: '+880 1320-112233',
    alternatePhone: '+880 331-74100',
    address: 'Trunk Road, Feni Sadar',
    is24x7: true,
  },
  {
    id: 'con-02',
    name: 'Feni Fire Service & Civil Defence Station',
    category: 'fire_service',
    district: 'Feni',
    area: 'Feni Sadar',
    phone: '+880 1730-002244',
    alternatePhone: '+880 331-74222',
    address: 'Station Road, Feni',
    is24x7: true,
  },
  {
    id: 'con-03',
    name: 'Feni 250-Bed District Sadar Hospital Emergency',
    category: 'hospital',
    district: 'Feni',
    area: 'Hospital Road',
    phone: '+880 331-74123',
    alternatePhone: '+880 1711-456123',
    address: 'Hospital Road, Feni Sadar',
    is24x7: true,
  },
  {
    id: 'con-04',
    name: 'Red Crescent Society Blood Bank & Donor Cell',
    category: 'blood_bank',
    district: 'Feni',
    area: 'Court Road',
    phone: '+880 1819-112299',
    alternatePhone: '+880 331-74890',
    address: 'Red Crescent Bhaban, Feni',
    is24x7: true,
  },
  // Sylhet
  {
    id: 'con-05',
    name: 'Kotwali Model Police Station (Sylhet Metropolitan)',
    category: 'police',
    district: 'Sylhet',
    area: 'Bandar Bazar',
    phone: '+880 1320-184500',
    alternatePhone: '+880 821-716444',
    address: 'Bandar Bazar, Sylhet',
    is24x7: true,
  },
  {
    id: 'con-06',
    name: 'Sylhet Fire Service & River Rescue HQ',
    category: 'fire_service',
    district: 'Sylhet',
    area: 'Taltola',
    phone: '+880 1730-002444',
    alternatePhone: '+880 821-714000',
    address: 'Taltola, Surma Riverbank, Sylhet',
    is24x7: true,
  },
  {
    id: 'con-07',
    name: 'MAG Osmani Medical College Hospital Trauma & Emergency',
    category: 'hospital',
    district: 'Sylhet',
    area: 'Kajolshah',
    phone: '+880 821-713667',
    alternatePhone: '+880 1712-001122',
    address: 'Medical Road, Kajolshah, Sylhet',
    is24x7: true,
  },
  {
    id: 'con-08',
    name: 'Sandhani Donor Club & Blood Bank Osmani Medical',
    category: 'blood_bank',
    district: 'Sylhet',
    area: 'Kajolshah',
    phone: '+880 1712-334455',
    alternatePhone: '+880 821-720100',
    address: 'SOMCH Campus, Sylhet',
    is24x7: true,
  },
  // Sunamganj
  {
    id: 'con-09',
    name: 'Sunamganj Sadar Police Station',
    category: 'police',
    district: 'Sunamganj',
    area: 'Sunamganj Sadar',
    phone: '+880 1320-192233',
    alternatePhone: '+880 871-61234',
    address: 'Sadar Road, Sunamganj',
    is24x7: true,
  },
  {
    id: 'con-10',
    name: 'Sunamganj Haor Emergency Fire & Boat Rescue Station',
    category: 'fire_service',
    district: 'Sunamganj',
    area: 'Stadium Road',
    phone: '+880 1730-002888',
    alternatePhone: '+880 871-61555',
    address: 'Stadium Road, Sunamganj',
    is24x7: true,
  },
  // Noakhali
  {
    id: 'con-11',
    name: 'Sudharam Model Police Station (Maijdee)',
    category: 'police',
    district: 'Noakhali',
    area: 'Maijdee Court',
    phone: '+880 1320-123456',
    alternatePhone: '+880 321-61222',
    address: 'Court Road, Maijdee, Noakhali',
    is24x7: true,
  },
  {
    id: 'con-12',
    name: 'Maijdee Fire Station & Disaster Rescue Unit',
    category: 'fire_service',
    district: 'Noakhali',
    area: 'Maijdee',
    phone: '+880 1730-002666',
    alternatePhone: '+880 321-61444',
    address: 'Maijdee Road, Noakhali',
    is24x7: true,
  },
  // Dhaka National
  {
    id: 'con-13',
    name: 'National Emergency 999 Operations Center',
    category: 'control_room',
    district: 'Dhaka',
    area: 'Agargaon',
    phone: '999',
    alternatePhone: '+880 2-8900999',
    address: 'National Emergency Service Command, Dhaka',
    is24x7: true,
  },
  {
    id: 'con-14',
    name: 'Quantum Foundation Central Blood Bank (National)',
    category: 'blood_bank',
    district: 'Dhaka',
    area: 'Shantinagar',
    phone: '+880 1714-010869',
    alternatePhone: '+880 2-9351450',
    address: '31/V Shilpacharya Zainul Abedin Sarak, Shantinagar, Dhaka',
    is24x7: true,
  },
];

export const SEED_HAZARDS: HazardReport[] = [
  {
    id: 'haz-01',
    reportedBy: 'Md. Shahid (Citizen Reporter)',
    type: 'Blocked Road',
    district: 'Feni',
    location: { lat: 23.0089, lng: 91.3854, address: 'Dhaka-Chittagong Highway at Lalpol' },
    severity: 'Hazardous',
    description: 'Highway submerged under 3.5 feet rushing current. Only large military trucks and rescue boats are passing. Light vehicles and buses completely blocked.',
    photoUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=600&auto=format&fit=crop&q=80',
    verified: true,
    createdAt: new Date(Date.now() - 180 * 60 * 1000).toISOString(),
  },
  {
    id: 'haz-02',
    reportedBy: 'Kawsar Volunteer Team',
    type: 'Damaged Infrastructure',
    district: 'Sylhet',
    location: { lat: 24.9145, lng: 91.8212, address: 'Chhatak-Sunamganj connecting bridge approach' },
    severity: 'Severe',
    description: 'Bridge approach road eroded by torrential mountain runoff from Meghalaya hills. Pedestrian crossing dangerous.',
    verified: true,
    createdAt: new Date(Date.now() - 95 * 60 * 1000).toISOString(),
  },
];

export const SEED_ALERTS: DisasterAlert[] = [
  {
    id: 'alt-01',
    title: 'EMERGENCY EVACUATION: Feni Sadar & Muhuri River Inundation',
    message: 'Muhuri River embankment breach at Parshuram has flooded Trunk Road under 3.5ft of fast-flowing water. Culvert at Ward 2 has collapsed. All citizens in low-lying Sadar must evacuate immediately using the elevated Girls School Embankment toward Feni Pilot High School Shelter.',
    severity: 'Evacuation Order',
    targetDistricts: ['Feni', 'Noakhali', 'Chittagong'],
    issuedBy: 'Ministry of Disaster Management and Relief',
    broadcastTime: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    active: true,
    isVerified: true,
    directiveType: 'Evacuate Now',
    verifiedByAuthority: 'Feni District Disaster Management Committee & Fire Service Control Room',
    affectedAreas: ['Parshuram', 'Fulgazi', 'Feni Sadar Ward 2', 'Trunk Road Area'],
    avoidRoutes: ['Trunk Road Main Segment', 'Ward 2 Low-Lying Culvert Crossing'],
    recommendedShelterId: 'shl-01',
  },
  {
    id: 'alt-02',
    title: 'Surma & Kushiyara Flash Flood Warning',
    message: 'Continuous heavy rainfall in upstream Meghalaya catchment areas raising Surma river levels +0.45m above danger line. Avoid low riverside roads and move elderly and sick persons to designated union cyclone shelters.',
    severity: 'Warning',
    targetDistricts: ['Sylhet', 'Sunamganj'],
    issuedBy: 'Flood Forecasting and Warning Centre (FFWC)',
    broadcastTime: new Date(Date.now() - 180 * 60 * 1000).toISOString(),
    active: true,
    isVerified: true,
    directiveType: 'Avoid Route',
    verifiedByAuthority: 'Sylhet Divisional Commissioner & FFWC Duty Desk',
    affectedAreas: ['Kanaighat', 'Gowainghat', 'Companyganj'],
    avoidRoutes: ['Kanaighat Riverside Road', 'Surma Embankment km 14-18'],
    recommendedShelterId: 'shl-03',
  },
  {
    id: 'alt-03',
    title: 'Drinking Water Station Contamination Alert',
    message: 'Submerged tube-wells in Fulgazi and Parshuram are contaminated with river silt. Do not consume raw tap water. Collect halogen purification tablets and bottled water packets from authorized military relief boats.',
    severity: 'Severe Warning',
    targetDistricts: ['Feni'],
    issuedBy: 'Directorate General of Health Services (DGHS)',
    broadcastTime: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    active: true,
    isVerified: true,
    directiveType: 'Boil Water',
    verifiedByAuthority: 'DGHS Civil Surgeon Office, Feni Sadar Hospital',
    affectedAreas: ['Fulgazi Upazila', 'Chhagalnaiya'],
    avoidRoutes: ['Inundated Tube-Well Stations on East Canal Road'],
  },
];

// Initial seed network traffic samples for Project 05 IDS
export function createSeedTrafficSamples(): CyberTrafficSample[] {
  const samples: {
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
    labelHint?: string;
  }[] = [
    // 1. Normal API call
    {
      srcIp: '103.145.12.8',
      dstIp: '192.168.10.50',
      protocol: 'TCP',
      srcPort: 49152,
      dstPort: 443,
      flowDuration: 1204,
      flowBytesPerSec: 1820,
      packetLengthStd: 142.5,
      synFlagCount: 1,
      finFlagCount: 1,
      labelHint: 'Benign / Normal',
    },
    // 2. Normal mobile client
    {
      srcIp: '118.179.20.14',
      dstIp: '192.168.10.50',
      protocol: 'TCP',
      srcPort: 52140,
      dstPort: 80,
      flowDuration: 850,
      flowBytesPerSec: 2400,
      packetLengthStd: 88.0,
      synFlagCount: 1,
      finFlagCount: 1,
      labelHint: 'Benign / Normal',
    },
    // 3. Known DoS Slowloris
    {
      srcIp: '45.134.20.101',
      dstIp: '192.168.10.50',
      protocol: 'TCP',
      srcPort: 60120,
      dstPort: 80,
      flowDuration: 45000,
      flowBytesPerSec: 42,
      packetLengthStd: 18.2,
      synFlagCount: 120,
      finFlagCount: 0,
      labelHint: 'DoS Slowloris',
    },
    // 4. HELD-OUT ZERO-DAY ATTACK 1: Stealth PortScan
    {
      srcIp: '185.220.101.5',
      dstIp: '192.168.10.50',
      protocol: 'TCP',
      srcPort: 41200,
      dstPort: 22,
      flowDuration: 42,
      flowBytesPerSec: 12,
      packetLengthStd: 0.0,
      synFlagCount: 1,
      finFlagCount: 0,
      labelHint: 'PortScan (Stealth SYN)',
    },
    // 5. HELD-OUT ZERO-DAY ATTACK 2: Novel DDoS LOIC flood
    {
      srcIp: '194.26.29.80',
      dstIp: '192.168.10.50',
      protocol: 'UDP',
      srcPort: 53,
      dstPort: 8080,
      flowDuration: 520,
      flowBytesPerSec: 945000,
      packetLengthStd: 420.8,
      synFlagCount: 0,
      finFlagCount: 0,
      labelHint: 'DDoS LOIC / Low-Rate',
    },
    // 6. Normal volunteer sync
    {
      srcIp: '103.25.244.18',
      dstIp: '192.168.10.50',
      protocol: 'TCP',
      srcPort: 55432,
      dstPort: 443,
      flowDuration: 1800,
      flowBytesPerSec: 3200,
      packetLengthStd: 160.4,
      synFlagCount: 1,
      finFlagCount: 1,
      labelHint: 'Benign / Normal',
    },
    // 7. HELD-OUT ZERO-DAY ATTACK 3: Infiltration Privilege Escalation
    {
      srcIp: '10.0.4.12',
      dstIp: '192.168.10.50',
      protocol: 'TCP',
      srcPort: 38810,
      dstPort: 8888,
      flowDuration: 92400,
      flowBytesPerSec: 124000,
      packetLengthStd: 680.2,
      synFlagCount: 8,
      finFlagCount: 2,
      labelHint: 'Infiltration (Privilege Escalation)',
    },
  ];

  return samples.map((s, idx) => {
    const detection = evaluateTrafficSample(s, s.labelHint);
    return {
      id: `flw-cic-${Date.now()}-${idx}`,
      timestamp: new Date(Date.now() - (samples.length - idx) * 45 * 1000).toISOString(),
      srcIp: s.srcIp,
      dstIp: s.dstIp,
      protocol: s.protocol,
      srcPort: s.srcPort,
      dstPort: s.dstPort,
      flowDuration: s.flowDuration,
      flowBytesPerSec: s.flowBytesPerSec,
      packetLengthStd: s.packetLengthStd,
      synFlagCount: s.synFlagCount,
      finFlagCount: s.finFlagCount,
      detection,
    };
  });
}

import {
  RecoveryDemand,
  MonetaryDonation,
  DonationLedgerEntry,
  InKindPledge,
  PreparednessGuideline
} from '@/types';

// ==========================================
// SEED RECOVERY DEMANDS (Matching User Screenshots 1 & 2)
// ==========================================
export const SEED_RECOVERY_DEMANDS: RecoveryDemand[] = [
  {
    id: 'RD-701',
    track: 'housing',
    disasterType: 'Flood',
    damageType: 'House fully destroyed',
    assistanceNeeded: ['Rebuild assistance', 'Temporary shelter / tent'],
    familySize: 6,
    locationArea: 'Near Surma Bridge',
    district: 'Sylhet',
    description: 'Our house collapsed after days of flooding — the foundation gave way. Currently staying at the school shelter.',
    aiAssessment: 'Structural collapse — Foundation failure consistent with prolonged flood saturation — high priority.',
    severity: 'Severe',
    reporterName: 'Karim Mia',
    contactNumber: '+880 1711-223344',
    status: 'Submitted',
    createdAt: new Date('2026-08-11T10:30:00Z').toISOString(),
  },
  {
    id: 'RD-702',
    track: 'housing',
    disasterType: 'Fire',
    damageType: 'House fully burned',
    assistanceNeeded: ['Rebuild assistance', 'Replacement of goods & tools', 'Food & essential supplies'],
    familySize: 4,
    locationArea: 'Old Town market area',
    district: 'Dhaka',
    description: 'Electrical fire destroyed our home and all belongings. Need help rebuilding and replacing essentials.',
    aiAssessment: 'Fire damage — Total loss of dwelling and contents — high priority for shelter and essentials.',
    severity: 'Severe',
    reporterName: 'Rupa Akter',
    contactNumber: '+880 1819-334455',
    status: 'Under Review',
    assignedTo: 'BRAC Relief Response Team',
    note: 'Field verification site visit scheduled for tomorrow morning.',
    createdAt: new Date('2026-08-09T14:15:00Z').toISOString(),
  },
  {
    id: 'RD-703',
    track: 'housing',
    disasterType: 'Earthquake',
    damageType: 'House structurally unsafe',
    assistanceNeeded: ['Compensation for loss', 'Temporary shelter / tent'],
    familySize: 5,
    locationArea: 'Hill Tracts border area',
    district: 'Chattogram',
    description: 'Cracks throughout the house after the tremor — engineer says it is unsafe to live in.',
    aiAssessment: 'Structural cracking — Unsafe for occupancy but not fully collapsed — needs engineering review.',
    severity: 'Moderate',
    reporterName: 'Md. Sohel Rana',
    contactNumber: '+880 1912-445566',
    status: 'Approved',
    assignedTo: 'Department of Disaster Management',
    note: 'Approved for temporary emergency shelter grant & CGI tin distribution.',
    createdAt: new Date('2026-08-07T09:00:00Z').toISOString(),
  },
  {
    id: 'LH-801',
    track: 'livelihood',
    incomeSourceLost: 'Boat / Fishing Equipment',
    supportNeeded: ['Replacement boat/vehicle', 'Replacement equipment/tools grant'],
    dependentsCount: 4,
    estimatedScale: 'Large',
    district: "Cox's Bazar",
    locationArea: 'Teknaf Coastal Ghat',
    description: 'Our fishing boat and nets were destroyed in the cyclone — it was our only source of income for 4 dependents.',
    reporterName: 'Belal Hossain',
    contactNumber: '+880 1611-223344',
    status: 'Under Review',
    assignedTo: 'World Vision Bangladesh',
    note: 'Verifying fishing license & ownership documents with local fishery officer.',
    createdAt: new Date('2026-08-10T11:20:00Z').toISOString(),
  },
  {
    id: 'LH-802',
    track: 'livelihood',
    incomeSourceLost: 'Shop / Small Business',
    supportNeeded: ['Small business grant/loan', 'Replacement equipment/tools grant'],
    dependentsCount: 3,
    estimatedScale: 'Medium',
    district: 'Gaibandha',
    locationArea: 'Brahmaputra Char Market',
    description: 'Our small grocery shop flooded — all stock, grain bags, and the fridge/freezer were ruined.',
    reporterName: 'Shirin Aktar',
    contactNumber: '+880 1722-556677',
    status: 'Submitted',
    createdAt: new Date('2026-08-13T16:45:00Z').toISOString(),
  },
];

// ==========================================
// SEED MONETARY DONATIONS & LEDGER (Matching User Screenshots 3 & 4)
// ==========================================
export const SEED_MONETARY_DONATIONS: MonetaryDonation[] = [
  {
    id: 'don-m-01',
    amount: 2000,
    focusArea: 'Flood Relief — Sylhet',
    donorName: 'Rafiq Islam',
    email: 'rafiq@example.com',
    phone: '+880 1711-234567',
    paymentMethod: 'bKash',
    message: 'Praying for our brothers and sisters in Sylhet and Sunamganj.',
    isAnonymous: false,
    transactionId: 'BK-99214710',
    receiptNumber: 'RESQ-2026-0911',
    createdAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
  },
  {
    id: 'don-m-02',
    amount: 500,
    focusArea: 'Medical Aid & Supplies',
    donorName: 'Nusrat Jahan',
    email: 'nusrat@example.com',
    phone: '+880 1819-345678',
    paymentMethod: 'Nagad',
    message: 'For emergency saline and clean water.',
    isAnonymous: false,
    transactionId: 'NG-44120938',
    receiptNumber: 'RESQ-2026-0912',
    createdAt: new Date(Date.now() - 11 * 60 * 1000).toISOString(),
  },
  {
    id: 'don-m-03',
    amount: 5000,
    focusArea: 'Shelter Rebuilding',
    donorName: 'Anonymous Donor',
    email: 'anon@example.com',
    phone: '+880 1912-000000',
    paymentMethod: 'Card',
    message: 'May this help rebuild broken homes.',
    isAnonymous: true,
    transactionId: 'CRD-8819230',
    receiptNumber: 'RESQ-2026-0913',
    createdAt: new Date(Date.now() - 26 * 60 * 1000).toISOString(),
  },
  {
    id: 'don-m-04',
    amount: 1000,
    focusArea: 'General Relief Fund',
    donorName: 'Tanvir Ahmed',
    email: 'tanvir@example.com',
    phone: '+880 1611-998877',
    paymentMethod: 'bKash',
    isAnonymous: false,
    transactionId: 'BK-87123901',
    receiptNumber: 'RESQ-2026-0914',
    createdAt: new Date(Date.now() - 42 * 60 * 1000).toISOString(),
  },
  {
    id: 'don-m-05',
    amount: 2500,
    focusArea: 'Cyclone Relief — Cox\'s Bazar',
    donorName: 'Farhana Kabir',
    email: 'farhana@example.com',
    phone: '+880 1733-112233',
    paymentMethod: 'bKash',
    message: 'Stay strong coastal communities.',
    isAnonymous: false,
    transactionId: 'BK-71289301',
    receiptNumber: 'RESQ-2026-0915',
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
];

export const SEED_DONATION_LEDGER: DonationLedgerEntry[] = [
  {
    id: 'led-01',
    fund: 'Flood Relief — Sylhet',
    itemPurchased: '2,000 dry food packs (chira, gur, biscuits, dates)',
    deliveredTo: 'Sylhet Govt. College Shelter',
    date: '2026-08-05',
    amount: 180000,
  },
  {
    id: 'led-02',
    fund: 'Flood Relief — Sylhet',
    itemPurchased: 'Water purification tablets (50,000 units)',
    deliveredTo: 'Sunamganj High School & Haor villages',
    date: '2026-08-07',
    amount: 42000,
  },
  {
    id: 'led-03',
    fund: "Cyclone Relief — Cox's Bazar",
    itemPurchased: 'Emergency reinforced heavy tarpaulins (600 units)',
    deliveredTo: "Cox's Bazar Cyclone Center & Teknaf camps",
    date: '2026-08-03',
    amount: 96000,
  },
  {
    id: 'led-04',
    fund: 'Shelter Rebuilding',
    itemPurchased: 'Corrugated galvanized iron (CGI) roofing sheets (450 bundles)',
    deliveredTo: 'Rangamati Community Hall & Hill Tracts rebuild zone',
    date: '2026-08-09',
    amount: 150000,
  },
  {
    id: 'led-05',
    fund: 'Medical Aid & Supplies',
    itemPurchased: 'Emergency first-aid, ORS saline cartons & sterile dressings (300 kits)',
    deliveredTo: 'Gaibandha Union Parishad Center',
    date: '2026-08-10',
    amount: 63000,
  },
  {
    id: 'led-06',
    fund: 'General Relief Fund',
    itemPurchased: 'Rescue boat fuel, outboard motor spare parts & life jackets',
    deliveredTo: 'District rescue volunteer flotilla (Sylhet, Sunamganj, Feni)',
    date: '2026-08-11',
    amount: 58000,
  },
];

// ==========================================
// SEED IN-KIND GOODS PLEDGES (Matching User Screenshot 5)
// ==========================================
export const SEED_IN_KIND_PLEDGES: InKindPledge[] = [
  {
    id: 'IK-601',
    category: 'Food',
    itemDescription: 'Miniket Rice, 25kg vacuum-sealed sacks',
    quantity: 40,
    unit: 'sacks (1,000 kg)',
    donorName: 'Anwarul Haque',
    contactNumber: '+880 1711-334455',
    district: 'Dhaka',
    handoverMethod: 'I can drop it off',
    status: 'Pledged',
    createdAt: new Date('2026-08-13T10:00:00Z').toISOString(),
  },
  {
    id: 'IK-602',
    category: 'Medicine',
    itemDescription: 'Oral Rehydration Saline (ORS) & basic first-aid boxes',
    quantity: 60,
    unit: 'boxes',
    donorName: 'Dr. Sabrina Yasmin',
    contactNumber: '+880 1819-445566',
    district: 'Sylhet',
    handoverMethod: 'Please arrange pickup',
    status: 'Pledged',
    createdAt: new Date('2026-08-14T14:30:00Z').toISOString(),
  },
  {
    id: 'IK-603',
    category: 'Tents / Shelter Materials',
    itemDescription: 'Waterproof family relief camping tents with poles',
    quantity: 25,
    unit: 'tents',
    donorName: 'Bashundhara Group CSR Foundation',
    contactNumber: '+880 1912-778899',
    district: "Cox's Bazar",
    handoverMethod: 'Please arrange pickup',
    status: 'Received',
    createdAt: new Date('2026-08-12T09:15:00Z').toISOString(),
  },
  {
    id: 'IK-604',
    category: 'Water Purification',
    itemDescription: 'Aquatabs Chlorine Water Purification Tablets',
    quantity: 500,
    unit: 'strips',
    donorName: 'Red Crescent Volunteer Unit Feni',
    contactNumber: '+880 1722-889900',
    district: 'Feni',
    handoverMethod: 'I can drop it off',
    status: 'Received',
    createdAt: new Date('2026-08-11T12:00:00Z').toISOString(),
  },
];

// ==========================================
// SEED DISASTER PREPAREDNESS GUIDELINES
// ==========================================
export const SEED_PREPAREDNESS_GUIDELINES: PreparednessGuideline[] = [
  {
    id: 'prep-flood',
    disasterType: 'Flood',
    titleBangla: 'Flash Flood & Monsoon Surge Action Guide',
    titleEnglish: 'Flash Flood & Monsoon Surge Preparedness',
    tagline: 'Life-saving protocols before water enters your home, during high water surges, and hygienic recovery.',
    imageUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=1000&auto=format&fit=crop&q=80',
    severityRating: 'Extreme',
    beforeSteps: [
      { title: 'Elevate Vital Belongings', desc: 'Move grain, rice sacks, medicines, and gas cylinders onto elevated lofts or high ceiling racks.' },
      { title: 'Seal Important Documents', desc: 'Place National ID cards, birth certificates, land deeds, and academic certificates in double-sealed waterproof zip bags.' },
      { title: 'Seal Tube-well Mouth', desc: 'Fasten a heavy plastic sheet tightly over the tube-well head and wrap with rubber inner tube to keep floodwater from contaminating groundwater.' },
      { title: 'Prepare Homemade Raft & Bamboo Poles', desc: 'Secure banana plant rafts, inflated truck inner tubes, and long bamboo poles for probing submerged terrain.' }
    ],
    duringSteps: [
      { title: 'Switch Off Main Electrical Breaker', desc: 'Never touch water if electric lines or submerged meter boxes are live. Turn off main circuit breaker before evacuating.' },
      { title: 'Never Walk Through Swift Water', desc: 'Just 6 inches of moving floodwater can knock you down. Use a bamboo stick to test water depth and submerged open culverts.' },
      { title: 'Beware of Snakes & Displaced Wildlife', desc: 'Venomous snakes seek dry ground and trees during floods. Keep a torch and bamboo stick ready; inspect ceiling rafters and bed frames.' },
      { title: 'Signal for Rescue Flotillas', desc: 'Wave bright red cloth, blow an emergency whistle, or shine a flashlight in 3 repeated flashes (SOS) toward rescue boats.' }
    ],
    afterSteps: [
      { title: 'Disinfect Tube-well Water', desc: 'Pump out murky water for at least 15 minutes, then treat with bleaching powder or boil for 10 minutes before drinking.' },
      { title: 'Drink Oral Rehydration Saline for Diarrhea', desc: 'Consume ORS or clean homemade saline (1 pinch salt + 1 fist sugar/molasses + 0.5 liter safe water) at the first sign of dehydration.' },
      { title: 'Check Foundation for Undermining', desc: 'Inspect mud and brick plinths for cracks before entering. Do not re-enter if walls show tilted settling.' }
    ],
    knowledgeAndSkills: [
      {
        skillName: 'Making Homemade Oral Rehydration Saline (ORS)',
        description: 'Crucial life-saving skill when commercial ORS packets run out during waterborne disease outbreaks.',
        instructions: [
          'Wash both hands thoroughly with clean water and soap.',
          'Take exactly 0.5 liter (approx. 2 regular glasses) of boiled and cooled drinking water in a clean vessel.',
          'Add 1 clenched fist of pure molasses or sugar.',
          'Add 1 three-finger pinch of clean edible table salt.',
          'Stir thoroughly until completely dissolved. Discard unused saline after 12 hours.'
        ]
      },
      {
        skillName: 'Tube-well Disinfection with Bleaching Powder',
        description: 'How to make a flooded tube-well safe for community drinking.',
        instructions: [
          'Open the tube-well cylinder head and pour in 50 grams of fresh chlorinated bleaching powder dissolved in a bucket of water.',
          'Let it stand undisturbed for 4 hours to kill pathogens inside the pipe.',
          'Pump continuously for 15-20 minutes until the strong chlorine odor fades.'
        ]
      }
    ],
    emergencyKitList: [
      { itemName: 'Aquatabs / Halazone Water Purification Tablets', purpose: 'Purifies 5L raw water per tablet within 30 minutes', priority: 'Critical' },
      { itemName: 'Oral Rehydration Saline (ORS) Packets', purpose: 'Prevents acute dehydration from cholera & diarrhea', priority: 'Critical' },
      { itemName: 'Dry Foods (Flattened Rice, Puffed Rice, Biscuits)', purpose: 'Requires no cooking fuel during inundation', priority: 'Critical' },
      { itemName: 'LED Waterproof Torch & Extra Batteries', purpose: 'Navigation in dark floodwaters & rescue signaling', priority: 'Critical' },
      { itemName: 'Emergency Whistle', purpose: 'Audible rescue signal over long distances in rain', priority: 'Critical' },
      { itemName: 'Matchbox in Airtight Polythene Pouch', purpose: 'Essential for boiling water & heating', priority: 'Recommended' }
    ],
    hotlines: [
      { label: 'Disaster Alert IVR', number: '1090' },
      { label: 'National Emergency Service', number: '999' },
      { label: 'DGHS Health Hotline', number: '16263' }
    ]
  },
  {
    id: 'prep-cyclone',
    disasterType: 'Cyclone',
    titleBangla: 'Cyclone & Storm Surge Action Guide',
    titleEnglish: 'Tropical Cyclone & Storm Surge Survival',
    tagline: 'Deciphering CPP signals, cyclone shelter evacuation timing, and coastal wind defense.',
    imageUrl: 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=1000&auto=format&fit=crop&q=80',
    severityRating: 'Extreme',
    beforeSteps: [
      { title: 'Monitor Cyclone Preparedness Programme (CPP) Flags', desc: '1 flag = Warning (Signal 4); 2 flags = Danger (Signals 5, 6, 7); 3 flags = Great Danger (Signals 8, 9, 10).' },
      { title: 'Tie Down Roofs with Steel Wires', desc: 'Anchor tin roofs and rafters to ground pegs using strong steel wire and heavy nylon ropes.' },
      { title: 'Untie & Move Livestock to High Ground Earthen Mounds', desc: 'Release cattle from sheds early. Move them to community Mujib Killa or elevated earth mounds.' },
      { title: 'Evacuate to Cyclone Shelter by Signal 8', desc: 'Do not wait for darkness or storm surge. Move pregnant mothers, elderly, and children to shelters early.' }
    ],
    duringSteps: [
      { title: 'Stay Inside Reinforced Concrete Shelter', desc: 'Never leave the shelter even if wind temporarily dies down — that is the eye of the cyclone; ferocious winds will return from the opposite direction.' },
      { title: 'Keep Windows on Leeward Side Ajar', desc: 'Keeps atmospheric pressure from blowing the roof off if sheltered in a semi-pucca building.' },
      { title: 'Tie Children to Family Members', desc: 'In severe storm surge inundations, tie children to parents with strong scarves to prevent separation in violent waves.' }
    ],
    afterSteps: [
      { title: 'Beware of Fallen Live Power Lines', desc: 'Live snapped cables in tidal slush cause fatal electrocution. Alert fire service and power grid officers immediately.' },
      { title: 'Safely Bury Animal Carcasses Quickly', desc: 'Dead livestock pollute groundwater and spread disease. Dig pits at least 6 feet deep with lime powder.' }
    ],
    knowledgeAndSkills: [
      {
        skillName: 'Understanding Coastal Warning Signals (Signals 1 to 10)',
        description: 'Clear understanding of maritime and inland river signals issued by Bangladesh Meteorological Department.',
        instructions: [
          'Signal 1 to 3: Cautionary — fishermen remain near coast; no evacuation needed.',
          'Signal 4: Local Warning — secure boats, check family kits.',
          'Signal 5 to 7: Danger — cyclone passing over port/district; proceed toward designated cyclone shelters.',
          'Signal 8 to 10: Great Danger — storm with severe tidal surge imminent; compulsory evacuation into cyclone centers.'
        ]
      }
    ],
    emergencyKitList: [
      { itemName: 'Battery-Powered Portable AM/FM Radio', purpose: 'Receiving Bangladesh Betar special weather bulletins', priority: 'Critical' },
      { itemName: 'Life Jackets / Buoyancy Vests', purpose: 'Surviving coastal tidal waves and sudden flash surges', priority: 'Critical' },
      { itemName: 'High-Tensile Coir & Nylon Ropes', purpose: 'Lashing structural pillars & family safety harnesses', priority: 'Recommended' },
      { itemName: 'Plastic Sheeting / Tarpaulin 150 GSM', purpose: 'Emergency waterproof canopy and water collection', priority: 'Recommended' }
    ],
    hotlines: [
      { label: 'Red Crescent Cyclone Alert', number: '1090' },
      { label: 'Coast Guard Emergency Desk', number: '999' }
    ]
  },
  {
    id: 'prep-fire',
    disasterType: 'Fire',
    titleBangla: 'Fire Emergency & Building Evacuation Guide',
    titleEnglish: 'Fire Emergency, Evacuation & Burn First Aid',
    tagline: 'Navigating smoke-filled corridors, PASS fire extinguisher operation, and chemical fire precautions.',
    imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=1000&auto=format&fit=crop&q=80',
    severityRating: 'High',
    beforeSteps: [
      { title: 'Check LPG Hose & Regulator Monthly', desc: 'Use soapy water sponge along the cylinder valve and rubber tube; bubbling indicates dangerous gas leakage.' },
      { title: 'Keep Stairways & Corridors Clear', desc: 'Never store cardboard, waste, or motorbikes on fire escape stairs in multi-story buildings.' },
      { title: 'Install Smoke Detectors & ABC Extinguishers', desc: 'Keep at least one 5kg ABC Dry Chemical Powder extinguisher in your kitchen and near electric distribution boards.' }
    ],
    duringSteps: [
      { title: 'Crawl Low Below Smoke', desc: 'Toxic gases (carbon monoxide, cyanide) rise to the ceiling; clean, breathable oxygen stays in the bottom 1-2 feet above the floor.' },
      { title: 'Feel Doors Before Opening', desc: 'Use the back of your hand to touch door knobs. If hot, fire is directly behind it — DO NOT OPEN; seal door crevices with wet cloth.' },
      { title: 'Never Use Elevators During Fire', desc: 'Power failure will trap you inside the lift shaft which acts as a chimney for suffocating smoke.' },
      { title: 'If Clothes Catch Fire: Stop, Drop & Roll', desc: 'Do not run — running fans the flames. Drop to the ground and roll back and forth while covering your face.' }
    ],
    afterSteps: [
      { title: 'Cool Burns with Running Water for 20 Minutes', desc: 'Pour room-temperature clean water over burns. Never apply ice, toothpaste, raw egg whites, or butter.' },
      { title: 'Do Not Pop Burn Blisters', desc: 'Intact skin protects against deadly sepsis. Cover loosely with sterile cling film or clean dry cotton cloth.' }
    ],
    knowledgeAndSkills: [
      {
        skillName: 'PASS Extinguisher Technique',
        description: 'Standard international 4-step technique for operating fire extinguishers.',
        instructions: [
          'P - Pull the safety pin located at the top of the extinguisher handle.',
          'A - Aim the nozzle or hose low at the base of the fire, not at the high flames.',
          'S - Squeeze the lever slowly and evenly to discharge extinguishing agent.',
          'S - Sweep the nozzle from side to side across the base of the fire until out.'
        ]
      },
      {
        skillName: 'LPG Gas Cylinder Fire Extinguishing',
        description: 'How to extinguish a burning cylinder valve without panic.',
        instructions: [
          'Soak a thick cotton bedsheet or jute sack in water.',
          'Approach the cylinder from behind the flame direction.',
          'Quickly and tightly wrap the wet cloth over the regulator to suffocate the oxygen supply.',
          'Turn the regulator valve clockwise to shut off the gas flow.'
        ]
      }
    ],
    emergencyKitList: [
      { itemName: '5kg ABC Dry Powder Fire Extinguisher', purpose: 'Effective on electrical, gas, and solid material fires', priority: 'Critical' },
      { itemName: 'Heavy Cotton Blanket or Fire Blanket', purpose: 'Smothering clothing fires & grease pan fires', priority: 'Critical' },
      { itemName: 'Burnshield Dressing & Sterile Gauze', purpose: 'Immediate soothing of first and second-degree burns', priority: 'Recommended' },
      { itemName: 'Smoke Mask / N95 Respirator', purpose: 'Filters soot particles while crawling out of smoke', priority: 'Recommended' }
    ],
    hotlines: [
      { label: 'Fire Service & Civil Defence Central HQ', number: '16163' },
      { label: 'National Emergency Desk', number: '999' }
    ]
  },
  {
    id: 'prep-earthquake',
    disasterType: 'Earthquake',
    titleBangla: 'Earthquake & Urban Structural Safety Guide',
    titleEnglish: 'Earthquake Safety & Urban Structural Defense',
    tagline: 'Drop-Cover-Hold On, identifying load-bearing structural columns, and post-tremor evacuation.',
    imageUrl: 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?w=1000&auto=format&fit=crop&q=80',
    severityRating: 'High',
    beforeSteps: [
      { title: 'Secure Heavy Furniture to Walls', desc: 'Fasten tall wardrobes, wall units, and overhead water tanks to structural masonry.' },
      { title: 'Locate Safe Triangles & Sturdy Desks', desc: 'Identify thick wooden tables, reinforced concrete beams, and inner column corners away from glass windows.' }
    ],
    duringSteps: [
      { title: 'Drop, Cover & Hold On', desc: 'Drop to hands and knees. Cover your head and neck under a sturdy table. Hold on until shaking stops.' },
      { title: 'Do Not Rush to Staircases During Tremors', desc: 'Stairs are often the weakest structural link and will buckle under oscillating tremor loads.' },
      { title: 'If Outdoors, Move to Open Space', desc: 'Stay clear of neon signs, overhead electric transformers, brick parapets, and glass cladding.' }
    ],
    afterSteps: [
      { title: 'Inspect Gas Lines for Leaks', desc: 'If you smell sulfur/rotten eggs, do not light matches or flick light switches. Open doors and evacuate.' },
      { title: 'Expect Aftershocks', desc: 'Damaged buildings can collapse completely during smaller secondary tremors within 48 hours.' }
    ],
    knowledgeAndSkills: [
      {
        skillName: 'Drop, Cover & Hold On Protocol',
        description: 'The proven technique that protects from falling debris, ceiling plaster, and lights.',
        instructions: [
          'Drop onto hands and knees so sudden shaking cannot throw you down.',
          'Cover head and neck with one arm while positioning yourself under a sturdy desk.',
          'Hold on to the desk leg with the other hand so it moves with you if shifted by the tremor.'
        ]
      }
    ],
    emergencyKitList: [
      { itemName: 'Pry Bar / Mini Crowbar', purpose: 'Prying open jammed doors and window frames after building settling', priority: 'Recommended' },
      { itemName: 'Sturdy Leather Work Gloves', purpose: 'Protecting hands from sharp rubble, twisted rebar, and glass', priority: 'Critical' },
      { itemName: 'Dust Mask (N95 / FFP2)', purpose: 'Preventing inhalation of toxic silica and pulverized concrete dust', priority: 'Critical' }
    ],
    hotlines: [
      { label: 'National Disaster Control Center', number: '1090' },
      { label: 'Armed Forces Division Disaster Cell', number: '999' }
    ]
  },
  {
    id: 'prep-landslide',
    disasterType: 'Landslide',
    titleBangla: 'Landslide & Hill Slope Safety Guide',
    titleEnglish: 'Landslide & Hill Slope Collapse Warning',
    tagline: 'Warning signs of soil saturation in Chattogram, Cox\'s Bazar, and Sylhet hill belts.',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=1000&auto=format&fit=crop&q=80',
    severityRating: 'High',
    beforeSteps: [
      { title: 'Vacate Hill Slopes When Rainfall Exceeds 200mm', desc: 'Continuous torrential monsoon rain for 48 hours saturates sandy clay layers, causing sudden liquefaction and slope failure.' },
      { title: 'Listen for Unusual Cracking Trees or Rumbling', desc: 'Tilted electric poles, cracking tree trunks, and trickling mud are immediate triggers to evacuate within minutes.' }
    ],
    duringSteps: [
      { title: 'Run Perpendicular to the Slide Path', desc: 'Never run downhill ahead of the debris flow. Run across the slope toward ridges and firm rock outcrops.' },
      { title: 'Curl into Tight Ball If Trapped', desc: 'If engulfed, protect your head with arms and try to stay on top of the debris layer.' }
    ],
    afterSteps: [
      { title: 'Beware of Secondary Flash Surges', desc: 'Debris dams created in hill creeks can suddenly burst, sending walls of mud downstream.' }
    ],
    knowledgeAndSkills: [
      {
        skillName: 'Slope Saturation Early Warning Assessment',
        description: 'Recognizing early subterranean shifts before a catastrophic hill collapse.',
        instructions: [
          'Look for newly appeared spring water trickling out from previously dry hill walls.',
          'Inspect masonry drains and verandah slabs for tensile shear cracks wider than 5mm.',
          'Evacuate immediately when local administration issues hill-slide megaphone alerts.'
        ]
      }
    ],
    emergencyKitList: [
      { itemName: 'High-Lumen Flashlight & Headlamp', purpose: 'Hands-free nighttime navigation across slippery steep mud', priority: 'Critical' },
      { itemName: 'Rubber Boots with Deep Cleats', purpose: 'Traction in thick cohesive mud', priority: 'Recommended' }
    ],
    hotlines: [
      { label: 'Chattogram Hill District Control Room', number: '1090' },
      { label: 'Bangladesh Red Crescent Hill Cell', number: '999' }
    ]
  },
  {
    id: 'prep-medical',
    disasterType: 'Medical Emergency',
    titleBangla: 'Medical Emergency & Snakebite First Aid Guide',
    titleEnglish: 'Snakebite First Aid, Drowning CPR & Epidemics',
    tagline: 'Scientific anti-venom protocols, cardiopulmonary resuscitation, and waterborne disease management.',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=1000&auto=format&fit=crop&q=80',
    severityRating: 'Extreme',
    beforeSteps: [
      { title: 'Keep Anti-Snake Venom (AVS) Contacts Ready', desc: 'Check nearest Upazila Health Complex or District Sadar Hospital for free government AVS stock.' },
      { title: 'Wear Rubber Gumboots in Flooded Grass', desc: '85% of venomous snakebites (Russell\'s Viper, Krait, Cobra) occur below the knee during flood and harvest.' }
    ],
    duringSteps: [
      { title: 'Snakebite Protocol: IMMOBILIZE — DO NOT CUT', desc: 'Never make incisions, do not apply tight tourniquets, do not suck venom. Splint the limb with wood and rush to hospital immediately.' },
      { title: 'Drowning Rescue: Immediate Rescue Breathing & CPR', desc: 'Pull victim to dry ground. If not breathing, tilt head back, give 2 rescue breaths into mouth, followed by 30 chest compressions at 100-120 bpm.' }
    ],
    afterSteps: [
      { title: 'Observe for Neurotoxic & Hemotoxic Symptoms', desc: 'Drooping eyelids, difficulty swallowing, foaming at mouth, or bleeding gums require immediate ICU anti-venom infusion.' }
    ],
    knowledgeAndSkills: [
      {
        skillName: 'Scientific Snakebite First Aid Protocol',
        description: 'Dispelling lethal traditional myths (ojha / cutting / tourniquets) and saving lives with proper scientific immobilization.',
        instructions: [
          'Keep the victim calm and reassure them — panic raises heart rate and pumps venom faster.',
          'Immobilize the bitten limb using a wooden plank or bamboo splint and crepe bandage just like a bone fracture.',
          'Remove tight rings, bangles, and shoes before swelling begins.',
          'Do NOT tie tight cord or rope (tourniquet), do NOT cut the bite mark with razor, do NOT apply cow dung or lime.',
          'Rush directly to the Upazila Health Complex or 250-Bed District Sadar Hospital for polyvalent anti-venom.'
        ]
      },
      {
        skillName: 'Hands-Only Cardiopulmonary Resuscitation (CPR)',
        description: 'Saving a drowning or unconscious victim before ambulance arrival.',
        instructions: [
          'Place the heel of one hand in the center of the chest (lower half of sternum), interlock the other hand.',
          'Position shoulders directly over hands with elbows locked straight.',
          'Compress chest hard and fast (2 to 2.4 inches deep) at a tempo of 100-120 beats per minute.',
          'Allow chest to fully recoil after each push. Continue until medical personnel take over.'
        ]
      }
    ],
    emergencyKitList: [
      { itemName: 'Crepe Compression Bandages (10cm & 15cm)', purpose: 'Immobilizing bitten limbs without cutting off arterial circulation', priority: 'Critical' },
      { itemName: 'Povidone-Iodine Antiseptic Solution', purpose: 'Disinfecting cuts, puncture wounds, and abrasions', priority: 'Critical' },
      { itemName: 'Medical Scissors & Sterile Gauze', purpose: 'Cutting clothing and dressings safely', priority: 'Recommended' },
      { itemName: 'CPR Pocket Face Mask with One-Way Valve', purpose: 'Hygienic mouth-to-mouth resuscitation', priority: 'Recommended' }
    ],
    hotlines: [
      { label: 'DGHS Snakebite & Health Helpline', number: '16263' },
      { label: 'National Emergency Ambulance Dispatch', number: '999' }
    ]
  }
];

// ==========================================
// SEED: RIVER GAUGES (Bangladesh Hydrology)
// ==========================================
export const SEED_RIVER_GAUGES: RiverGaugeStation[] = [
  {
    id: 'rg-feni-muhuri',
    riverName: 'Muhuri River',
    stationName: 'Parshuram Gauge',
    district: 'Feni',
    waterLevel: 13.45,
    dangerLevel: 13.00,
    difference: 0.45,
    trend: 'Rising',
    status: 'Above Danger Level',
    hourlyChangeCm: 6,
    lastUpdated: '10 mins ago'
  },
  {
    id: 'rg-feni-feni',
    riverName: 'Feni River',
    stationName: 'Ramgarh Station',
    district: 'Feni',
    waterLevel: 16.80,
    dangerLevel: 17.37,
    difference: -0.57,
    trend: 'Rising',
    status: 'Warning',
    hourlyChangeCm: 4,
    lastUpdated: '15 mins ago'
  },
  {
    id: 'rg-syl-surma',
    riverName: 'Surma River',
    stationName: 'Kanaighat Station',
    district: 'Sylhet',
    waterLevel: 13.20,
    dangerLevel: 12.75,
    difference: 0.45,
    trend: 'Rising',
    status: 'Above Danger Level',
    hourlyChangeCm: 8,
    lastUpdated: '5 mins ago'
  },
  {
    id: 'rg-sun-kushiyara',
    riverName: 'Kushiyara River',
    stationName: 'Amalshid Station',
    district: 'Sunamganj',
    waterLevel: 15.10,
    dangerLevel: 15.40,
    difference: -0.30,
    trend: 'Steady',
    status: 'Warning',
    hourlyChangeCm: 0,
    lastUpdated: '20 mins ago'
  },
  {
    id: 'rg-sir-jamuna',
    riverName: 'Jamuna River',
    stationName: 'Sirajganj Point',
    district: 'Sirajganj',
    waterLevel: 12.80,
    dangerLevel: 13.35,
    difference: -0.55,
    trend: 'Falling',
    status: 'Normal',
    hourlyChangeCm: -3,
    lastUpdated: '25 mins ago'
  }
];

// ==========================================
// SEED: WEATHER THREAT & BMD CYCLONE RADAR
// ==========================================
export const SEED_WEATHER_RADAR: WeatherThreatRadar = {
  cycloneSignal: 4,
  signalName: 'Local Warning Signal No. IV',
  signalCategory: 'Warning',
  windSpeedKmh: 82,
  gustSpeedKmh: 110,
  centralPressureHpa: 988,
  landfallLocation: 'Coastal Chittagong-Cox\'s Bazar Embankments',
  landfallEtaHours: 14,
  advisoryText: 'Deep depression over Bay of Bengal intensifying. Coastal river ports instructed to hoist Warning Signal IV. High tidal surge of 3-5 feet above normal astronomical tide expected.',
  radarScanTime: 'LIVE &bull; Doppler Weather Radar Network'
};

// ==========================================
// SEED: FAMILY SAFETY CIRCLE
// ==========================================
export const SEED_FAMILY_CIRCLE: FamilyCircleMember[] = [
  {
    id: 'fam-01',
    citizenId: 'cit-01',
    relativeName: 'Fatema Begum',
    relationship: 'Mother',
    phone: '+880 1711-223344',
    status: 'Safe',
    lastLocation: 'Feni Pilot High School Shelter, Room 4',
    district: 'Feni',
    lastUpdated: '12 mins ago',
    medicalNote: 'Has high blood pressure; carrying medication.'
  },
  {
    id: 'fam-02',
    citizenId: 'cit-01',
    relativeName: 'Abdul Karim',
    relationship: 'Father',
    phone: '+880 1722-334455',
    status: 'Safe',
    lastLocation: 'Feni Sadar Municipal Shelter',
    district: 'Feni',
    lastUpdated: '25 mins ago',
    medicalNote: 'Requires assistance with stairs.'
  },
  {
    id: 'fam-03',
    citizenId: 'cit-01',
    relativeName: 'Tanvir Hossain',
    relationship: 'Brother',
    phone: '+880 1819-556677',
    status: 'En Route',
    lastLocation: 'Moving via rescue boat toward Grand Trunk Road',
    district: 'Feni',
    lastUpdated: '5 mins ago'
  },
  {
    id: 'fam-04',
    citizenId: 'cit-01',
    relativeName: 'Nusrat Jahan',
    relationship: 'Sister',
    phone: '+880 1912-778899',
    status: 'Needs Assistance',
    lastLocation: 'Fulgazi, Ward 2 (Ground floor flooded)',
    district: 'Feni',
    lastUpdated: '18 mins ago',
    medicalNote: 'Infant child with mild fever.'
  }
];

// ==========================================
// SEED: CROWDSOURCED WATER DEPTH REPORTS
// ==========================================
export const SEED_WATER_DEPTH_REPORTS: CrowdsourcedWaterDepth[] = [
  {
    id: 'wd-01',
    citizenName: 'Kabir Ahmed',
    district: 'Feni',
    locationArea: 'Feni Sadar, Trunk Road intersection',
    depthTag: 'Waist-deep (3.0 ft)',
    depthInFeet: 3.0,
    trend: 'Rising',
    reportedAt: '8 mins ago',
    verifiedByResponders: true,
    notes: 'Current is fast; small engine boats operating.'
  },
  {
    id: 'wd-02',
    citizenName: 'Shakil Mia',
    district: 'Feni',
    locationArea: 'Parshuram Upazila Road',
    depthTag: 'Chest-deep (4.5 ft)',
    depthInFeet: 4.5,
    trend: 'Rising',
    reportedAt: '15 mins ago',
    verifiedByResponders: true,
    notes: 'Road completely impassable for light vehicles.'
  },
  {
    id: 'wd-03',
    citizenName: 'Mahinur Begum',
    district: 'Feni',
    locationArea: 'Fulgazi Bazar Point',
    depthTag: 'Submerged / Roof-level (8+ ft)',
    depthInFeet: 8.5,
    trend: 'Rising',
    reportedAt: '30 mins ago',
    verifiedByResponders: true,
    notes: 'Single-story shops completely underwater.'
  },
  {
    id: 'wd-04',
    citizenName: 'Jahangir Alam',
    district: 'Feni',
    locationArea: 'Feni Girls College area',
    depthTag: 'Knee-deep (1.5 ft)',
    depthInFeet: 1.5,
    trend: 'Falling',
    reportedAt: '40 mins ago',
    verifiedByResponders: false,
    notes: 'Water receding gradually after rain pause.'
  }
];

// ==========================================
// SEED: RELIEF AID VOUCHERS & CASH AID
// ==========================================
export const SEED_RELIEF_VOUCHERS: ReliefAidVoucher[] = [
  {
    id: 'vch-8821',
    voucherCode: 'RESQ-AID-FENI-8821',
    qrPayload: 'https://resq-bd.gov/vouchers/RESQ-AID-FENI-8821?auth=cit-01',
    beneficiaryName: 'Citizen User',
    beneficiaryNid: '1992-3456-7890-12',
    beneficiaryPhone: '+880 1700-000001',
    district: 'Feni',
    aidPackageTitle: 'Emergency Household Relief Ration (14 Days)',
    itemsList: [
      'Fortified Rice (15 kg)',
      'Red Lentils / Dal (3 kg)',
      'Soybean Cooking Oil (2 L)',
      'Water Halogen Purification Tablets (30 pcs)',
      'Oral Rehydration Salts / ORS (15 sachets)',
      'Compressed High-Energy Biscuit Pack (10 pcs)',
      'Waterproof Matches & Torch Batteries (1 set)'
    ],
    pickupShelterName: 'Feni Government Pilot High School Distribution Hub',
    pickupAddress: 'Feni Sadar, Station Road',
    validUntil: 'Valid until 18 Sept 2026',
    status: 'Ready for Pickup',
    generatedAt: '1 hour ago'
  }
];

export const SEED_CASH_AID_DISBURSEMENTS: CashAidDisbursement[] = [
  {
    id: 'csh-901',
    programName: 'National Flash Flood Emergency Cash Grant (G2P)',
    beneficiaryName: 'Citizen User',
    beneficiaryPhone: '+880 1700-000001',
    district: 'Feni',
    walletProvider: 'bKash',
    amount: 5000,
    transactionRef: 'BK-99120489',
    status: 'Disbursed to Wallet',
    estimatedDisbursementDate: 'Instant Transfer',
    disbursedAt: 'Yesterday, 4:30 PM'
  },
  {
    id: 'csh-902',
    programName: 'Post-Flood Housing Rehabilitation Assistance',
    beneficiaryName: 'Citizen User',
    beneficiaryPhone: '+880 1700-000001',
    district: 'Feni',
    walletProvider: 'Nagad',
    amount: 12000,
    status: 'Fund Allocated',
    estimatedDisbursementDate: 'Expected within 48 Hours'
  }
];


// ==========================================
// SEED: PRE-CALCULATED AI SAFEST ESCAPE ROUTES
// ==========================================
export const SEED_EVACUATION_ROUTES: EvacuationRoute[] = [
  {
    id: 'esc-feni-01-foot',
    district: 'Feni',
    originName: 'Feni Sadar (Near Trunk Road Intersection)',
    originCoords: { lat: 23.0159, lng: 91.3976 },
    destinationShelterId: 'shl-01',
    destinationShelterName: 'Feni Government Pilot High School Shelter',
    destinationCoords: { lat: 23.0185, lng: 91.4020 },
    shelterFreeBeds: 180,
    shelterCondition: 'Good',
    shelterPhone: '+880 1711-223344',
    travelMode: 'foot',
    distanceKm: 1.2,
    estimatedMinutes: 16,
    elevationProfile: '+2.2m above floodline (Completely Dry Embankment)',
    roadCondition: 'Elevated brick pavement along Girls High School bund &bull; No standing water',
    safePathCoords: [
      [23.0159, 91.3976],
      [23.0163, 91.3985],
      [23.0171, 91.3998],
      [23.0179, 91.4009],
      [23.0185, 91.4020]
    ],
    blockedPathCoords: [
      [23.0159, 91.3976],
      [23.0162, 91.3995],
      [23.0168, 91.4012],
      [23.0185, 91.4020]
    ],
    avoidedHazards: [
      {
        name: 'Trunk Road Main Inundation',
        hazardType: 'Rapid Flash Flood',
        reason: 'Submerged under 3.5 ft of torrential current. Dangerous for wading.',
        waterDepthFeet: 3.5,
        coords: [23.0162, 91.3995]
      },
      {
        name: 'Ward 2 Brick Culvert',
        hazardType: 'Structural Collapse',
        reason: 'Culvert eroded and collapsed. 6 ft underwater trench formed.',
        waterDepthFeet: 6.0,
        coords: [23.0168, 91.4012]
      }
    ],
    aiRationale: 'AI detected 3.5ft turbulent flood water on direct Trunk Road with a structural collapse at Ward 2 culvert. Rerouted evacuees northeast via the elevated Girls High School embankment. This corridor is 2.2 meters above the current flood watermark, completely dry, and provides the safest direct foot access to Feni Pilot High School (180 verified free beds).',
    waypoints: [
      {
        step: 1,
        instruction: 'Exit your current location and proceed north toward the Girls High School perimeter wall.',
        landmark: 'Girls High School North Gate',
        distanceMeters: 250,
        elevation: '+2.0m',
        isSafeHighGround: true
      },
      {
        step: 2,
        instruction: 'Turn right onto the elevated flood embankment path. Keep to the center of the brick walkway.',
        landmark: 'High Bund Water Tank',
        distanceMeters: 400,
        elevation: '+2.4m',
        isSafeHighGround: true
      },
      {
        step: 3,
        instruction: 'Cross the elevated railway footbridge. Do NOT descend to the lower road underpass.',
        landmark: 'Railway Footbridge Junction',
        distanceMeters: 300,
        elevation: '+2.8m',
        isSafeHighGround: true
      },
      {
        step: 4,
        instruction: 'Arrive at Feni Government Pilot High School 2nd Floor Relief Intake Counter.',
        landmark: 'School Main Auditorium',
        distanceMeters: 250,
        elevation: '+3.0m',
        isSafeHighGround: true
      }
    ],
    offlineGuideSummary: '1. Head North to Girls High School Gate (250m) -> 2. Turn Right onto elevated brick embankment past Water Tank (400m) -> 3. Cross Railway Footbridge on high walkway (300m) -> 4. Enter Pilot High School Gate (250m). Total distance: 1.2 km. AVOIDS TRUNK ROAD COLLAPSE.',
    generatedAt: 'Just now &bull; Live Dynamic AI Engine'
  },
  {
    id: 'esc-feni-02-boat',
    district: 'Feni',
    originName: 'Parshuram Low Basin (Marooned Compound)',
    originCoords: { lat: 23.0200, lng: 91.4100 },
    destinationShelterId: 'shl-01',
    destinationShelterName: 'Feni Government Pilot High School Shelter',
    destinationCoords: { lat: 23.0185, lng: 91.4020 },
    shelterFreeBeds: 180,
    shelterCondition: 'Good',
    shelterPhone: '+880 1711-223344',
    travelMode: 'boat',
    distanceKm: 2.1,
    estimatedMinutes: 22,
    elevationProfile: 'Deep Navigable Waterway (6-8 ft draft)',
    roadCondition: 'Army & BGB Speedboat Navigable Water Channel &bull; Clear of high-voltage wire sag',
    safePathCoords: [
      [23.0200, 91.4100],
      [23.0195, 91.4070],
      [23.0190, 91.4045],
      [23.0185, 91.4020]
    ],
    blockedPathCoords: [
      [23.0200, 91.4100],
      [23.0188, 91.4080],
      [23.0185, 91.4020]
    ],
    avoidedHazards: [
      {
        name: 'Sagging 11kV Electrical Cable',
        hazardType: 'Electrocution Risk',
        reason: 'Submerged electric pole with wire dangling 1.5 ft above water surface.',
        coords: [23.0188, 91.4080]
      }
    ],
    aiRationale: 'Roads in Parshuram low basin are completely submerged under 6-8ft water. AI generated a safe water navigation vector avoiding the sagging 11kV high-voltage cable route, guiding rescue boats along the main canal fairway directly to the School compound boat landing dock.',
    waypoints: [
      {
        step: 1,
        instruction: 'Board rescue boat or country engine craft at the compound roof landing point.',
        landmark: 'Submerged Compound Porch',
        distanceMeters: 100,
        elevation: 'Water Level',
        isSafeHighGround: false
      },
      {
        step: 2,
        instruction: 'Navigate west down the central canal fairway keeping 50m clear of power poles on the left.',
        landmark: 'Union Parishad Submerged Pillar',
        distanceMeters: 1100,
        elevation: 'Water Level',
        isSafeHighGround: false
      },
      {
        step: 3,
        instruction: 'Disembark at Feni Pilot High School elevated concrete ramp on the eastern wing.',
        landmark: 'Pilot High School Concrete Ramp',
        distanceMeters: 900,
        elevation: '+2.5m Dry Ground',
        isSafeHighGround: true
      }
    ],
    offlineGuideSummary: 'BOAT CORRIDOR: Steer West down Central Canal Fairway -> Keep 50m Right to avoid live sagging wire -> Dock at East Concrete Ramp of Pilot High School. 2.1 km. Army Speedboat Monitored.',
    generatedAt: 'Just now &bull; Live Dynamic AI Engine'
  }
];


// ==========================================
// SEED: INSTITUTIONAL BLOOD BANK STOCKS
// ==========================================
export const SEED_INSTITUTIONAL_BLOOD_STOCKS: InstitutionalBloodStock[] = [
  {
    id: 'stk-feni-01',
    centerName: 'Bangladesh Red Crescent Blood Center, Feni',
    centerType: 'Red Crescent',
    district: 'Feni',
    address: 'Station Road, Feni Sadar',
    contactPhone: '+880 1711-234567',
    operatingHours: '24 Hours Emergency Service',
    stock: {
      'A+': 12,
      'A-': 3,
      'B+': 18,
      'B-': 2,
      'AB+': 7,
      'AB-': 1,
      'O+': 22,
      'O-': 0 // Critical shortage
    },
    lastUpdated: '15 mins ago'
  },
  {
    id: 'stk-feni-02',
    centerName: 'Feni 250-Bed District Sadar Hospital Blood Bank',
    centerType: 'Hospital Bank',
    district: 'Feni',
    address: 'Hospital Road, Feni Sadar',
    contactPhone: '+880 1819-876543',
    operatingHours: '24 Hours Emergency Operation',
    stock: {
      'A+': 8,
      'A-': 1,
      'B+': 14,
      'B-': 0, // Critical shortage
      'AB+': 4,
      'AB-': 0, // Critical shortage
      'O+': 15,
      'O-': 1
    },
    lastUpdated: '30 mins ago'
  },
  {
    id: 'stk-syl-01',
    centerName: 'Sandhani Blood Bank, Sylhet MAG Osmani Medical College',
    centerType: 'Sandhani',
    district: 'Sylhet',
    address: 'Medical College Campus, Sylhet',
    contactPhone: '+880 1712-345678',
    operatingHours: '24 Hours Emergency Unit',
    stock: {
      'A+': 25,
      'A-': 6,
      'B+': 30,
      'B-': 4,
      'AB+': 11,
      'AB-': 2,
      'O+': 35,
      'O-': 3
    },
    lastUpdated: '20 mins ago'
  },
  {
    id: 'stk-dhk-01',
    centerName: 'Quantum Foundation Central Blood Lab',
    centerType: 'Quantum',
    district: 'Dhaka',
    address: '31/V Shilpacharya Zainul Abedin Sarak, Shantinagar, Dhaka',
    contactPhone: '+880 1714-010869',
    operatingHours: '24 Hours Nationwide Dispatch',
    stock: {
      'A+': 45,
      'A-': 12,
      'B+': 52,
      'B-': 9,
      'AB+': 20,
      'AB-': 5,
      'O+': 60,
      'O-': 7
    },
    lastUpdated: '10 mins ago'
  }
];


// ==========================================
// 10 ADVANCED CITIZEN LIFE-SAVING SEED DATA
// ==========================================

export const SEED_CHARGING_HUBS: EmergencyChargingHub[] = [
  {
    id: 'chg-fen-01',
    name: 'Feni Grand Central Jame Mosque Solar Hub',
    district: 'Feni',
    area: 'Feni Sadar',
    address: 'Station Road, Feni Sadar, Feni',
    powerSource: 'Solar Microgrid',
    totalPorts: 80,
    availablePorts: 42,
    operatingHours: '06:00 AM - 10:00 PM',
    contactPerson: 'Kari Maulana Moinuddin',
    contactPhone: '+880 1819-445566',
    isFreeOfCost: true,
    status: 'ONLINE',
    lastReported: '12 mins ago'
  },
  {
    id: 'chg-fen-02',
    name: 'Feni Polytechnic Institute Diesel Generator Point',
    district: 'Feni',
    area: 'Feni Town',
    address: 'Polytechnic Road, Feni',
    powerSource: 'Diesel Generator',
    totalPorts: 120,
    availablePorts: 68,
    operatingHours: '24 Hours Emergency Service',
    contactPerson: 'Engr. Kamrul Hasan',
    contactPhone: '+880 1712-889900',
    isFreeOfCost: true,
    status: 'ONLINE',
    lastReported: '5 mins ago'
  },
  {
    id: 'chg-syl-01',
    name: 'Sylhet Government High School Microgrid',
    district: 'Sylhet',
    area: 'Zindabazar',
    address: 'Court Road, Sylhet',
    powerSource: 'Solar Microgrid',
    totalPorts: 50,
    availablePorts: 18,
    operatingHours: '07:00 AM - 09:00 PM',
    contactPerson: 'Sabbir Rahman',
    contactPhone: '+880 1715-332211',
    isFreeOfCost: true,
    status: 'ONLINE',
    lastReported: '15 mins ago'
  },
  {
    id: 'chg-noa-01',
    name: 'Maijdee Town Hall Generator Hub',
    district: 'Noakhali',
    area: 'Maijdee Court',
    address: 'Main Town Hall, Maijdee, Noakhali',
    powerSource: 'Diesel Generator',
    totalPorts: 60,
    availablePorts: 25,
    operatingHours: '08:00 AM - 11:00 PM',
    contactPerson: 'Nazmul Haque',
    contactPhone: '+880 1818-776655',
    isFreeOfCost: true,
    status: 'ONLINE',
    lastReported: '22 mins ago'
  }
];

export const SEED_LIVESTOCK_ZONES: LivestockEvacuationZone[] = [
  {
    id: 'lv-fen-01',
    name: 'Muhuri Embankment Elevated Killa Ground',
    district: 'Feni',
    zoneType: 'High-Ground Mound (Killa)',
    capacityLivestock: 450,
    currentOccupancy: 190,
    hasFodderSupply: true,
    hasFreshWater: true,
    vetOfficerOnSite: true,
    vetEmergencyPhone: '+880 1711-224466',
    address: 'Near Muhuri Sluice Gate, Parshuram, Feni',
    status: 'OPEN_ACCEPTING'
  },
  {
    id: 'lv-fen-02',
    name: 'Chhagalnaiya Government College High Paddock',
    district: 'Feni',
    zoneType: 'College Ground',
    capacityLivestock: 300,
    currentOccupancy: 120,
    hasFodderSupply: true,
    hasFreshWater: true,
    vetOfficerOnSite: true,
    vetEmergencyPhone: '+880 1819-335577',
    address: 'College Road, Chhagalnaiya, Feni',
    status: 'OPEN_ACCEPTING'
  },
  {
    id: 'lv-syl-01',
    name: 'Companiganj High-Ground Flood Shelter Mounds',
    district: 'Sylhet',
    zoneType: 'High-Ground Mound (Killa)',
    capacityLivestock: 600,
    currentOccupancy: 420,
    hasFodderSupply: true,
    hasFreshWater: true,
    vetOfficerOnSite: true,
    vetEmergencyPhone: '+880 1716-990011',
    address: 'Bhatrai, Companiganj, Sylhet',
    status: 'OPEN_ACCEPTING'
  }
];

export const SEED_NEIGHBOR_AID: NeighborAidItem[] = [
  {
    id: 'na-01',
    type: 'OFFER',
    category: 'Country Boat / Speedboat',
    title: 'Engine Boat with Pilot available for Family Evacuation',
    description: '16-passenger shallow water wooden trawler available. Ready to assist trapped families near Parshuram bazaar.',
    district: 'Feni',
    neighborhood: 'Parshuram / Chhagalnaiya Border',
    contactName: 'Abul Majhi',
    contactPhone: '+880 1819-556677',
    status: 'ACTIVE',
    timestamp: '10 mins ago'
  },
  {
    id: 'na-02',
    type: 'OFFER',
    category: 'Dry Rooftop Refuge',
    title: '3-Story Concrete Building Rooftop Open for 40 People',
    description: 'Clean drinking water and rooftop tent space available for neighbors whose ground floors are submerged.',
    district: 'Feni',
    neighborhood: 'Rampur, Feni Town',
    contactName: 'Engineer Selim Chowdhury',
    contactPhone: '+880 1711-889922',
    status: 'ACTIVE',
    timestamp: '25 mins ago'
  },
  {
    id: 'na-03',
    type: 'NEED',
    category: 'Baby Food / Milk',
    title: 'Urgent Baby Formula needed for 7-month Infant',
    description: 'Stranded on rooftop near Masterpara school. Floodwater is waist deep, cannot cross road to pharmacy.',
    district: 'Feni',
    neighborhood: 'Masterpara, Feni',
    contactName: 'Farhana Akhter',
    contactPhone: '+880 1812-334455',
    status: 'ACTIVE',
    timestamp: '18 mins ago'
  },
  {
    id: 'na-04',
    type: 'OFFER',
    category: 'Mobile Solar Charging',
    title: '200W Solar Inverter Multi-pin Charging Setup',
    description: 'Charging 15 phones simultaneously. Free for any flood victim who needs battery to contact family.',
    district: 'Sylhet',
    neighborhood: 'Subidbazar, Sylhet',
    contactName: 'Tariqul Islam',
    contactPhone: '+880 1714-667788',
    status: 'ACTIVE',
    timestamp: '40 mins ago'
  }
];

export const SEED_FACT_CHECKS: DisasterFactCheck[] = [
  {
    id: 'fc-01',
    claim: 'Muhuri Sluice Gate Dam collapsed and entire Feni town will submerge under 20ft water within 2 hours.',
    verdict: 'FALSE_RUMOR',
    officialClarification: 'Bangladesh Water Development Board (BWDB) confirms all 40 gates are structurally safe and operational. Water level is receding at 4 cm/hr. Do not panic or forward unverified rumors.',
    verifiedBy: 'National Disaster Operations Center (NDOC)',
    issuedAt: '35 mins ago',
    evidenceUrl: 'https://bwdb.gov.bd/bulletin-feni-update'
  },
  {
    id: 'fc-02',
    claim: 'Indian Dumbur Dam was intentionally blasted open at midnight without warning.',
    verdict: 'FALSE_RUMOR',
    officialClarification: 'Ministry of Foreign Affairs & Ministry of Water Resources clarify that Dumbur Dam overflowed automatically due to historic catchment rainfall (>350mm). No barrage blast occurred.',
    verifiedBy: 'Ministry of Information & Broadcasting (Fact Check Cell)',
    issuedAt: '2 hours ago'
  },
  {
    id: 'fc-03',
    claim: 'Official Chief Adviser Flood Relief Fund bKash Account is 018XXXXXXXX.',
    verdict: 'SCAM_ALERT',
    officialClarification: 'Official Chief Adviser Relief & Welfare Fund accepts donations strictly via Sonali Bank A/C: 33004093, Agargaon. Any personal bKash or Nagad numbers claiming to be the official government fund are fraudulent.',
    verifiedBy: 'Bangladesh Police Cyber Crime Unit (CID)',
    issuedAt: '1 hour ago',
    safeDonationAccount: {
      organization: 'Chief Adviser Relief & Welfare Fund',
      channel: 'Bank Account',
      accountNumber: 'Sonali Bank A/C: 33004093'
    }
  },
  {
    id: 'fc-04',
    claim: 'Bangladesh Red Crescent Society has dispatched 25 amphibious motorized rescue speedboats to Feni & Noakhali.',
    verdict: 'VERIFIED_TRUE',
    officialClarification: 'BDRCS Operations Command confirms 25 rescue craft and 450 certified volunteers are deployed in Feni Sadar, Parshuram, and Fulgazi for immediate evacuation.',
    verifiedBy: 'Bangladesh Red Crescent Society (BDRCS)',
    issuedAt: '45 mins ago',
    safeDonationAccount: {
      organization: 'Bangladesh Red Crescent Society Flood Relief',
      channel: 'bKash Merchant',
      accountNumber: '01811-458524 (Merchant)'
    }
  }
];

export const SEED_FIRST_AID_CARDS: FirstAidTriageCard[] = [
  {
    id: 'fa-01',
    title: "Snakebite Emergency Protocol (Russell's Viper / Krait / Cobra)",
    emergencyType: 'Snakebite',
    urgencyLevel: 'Immediate (0-5 min)',
    dos: [
      'Keep the victim calm, completely still, and seated below heart level.',
      'Immobilize the bitten limb using a splint and broad crepe bandage (like a bone fracture).',
      'Remove all tight rings, watches, and tight clothing before swelling begins.',
      'Immediately transport to the nearest Upazila Health Complex or District Hospital with Anti-Venom.'
    ],
    donts: [
      'STRICTLY NEVER apply a tight rope/wire tourniquet (causes tissue necrosis and gangrene).',
      'NEVER cut, incise, or suck the venom with your mouth.',
      'NEVER apply ice, herbal pastes, or wash with chemicals.',
      'NEVER go to traditional village healers (Ozhas/Gunins).'
    ]
  },
  {
    id: 'fa-02',
    title: 'Flood Drowning Rescue & Immediate CPR Cadence',
    emergencyType: 'Drowning & CPR',
    urgencyLevel: 'Immediate (0-5 min)',
    dos: [
      'Quickly lay the victim on their back on dry high ground or boat deck.',
      'Tilt the head back and lift the chin to open the airway.',
      'Deliver 5 initial gentle rescue breaths before compressions (drowning is an asphyxial cardiac arrest).',
      'Perform 30 hard chest compressions (100-120 bpm) at the center of the chest, followed by 2 rescue breaths.',
      'Turn victim into recovery position on their side if breathing restarts.'
    ],
    donts: [
      'DO NOT waste time trying to pump water out of the stomach or lungs.',
      'DO NOT hang the person upside down.',
      'DO NOT stop CPR until medical personnel take over or normal breathing returns.'
    ]
  },
  {
    id: 'fa-03',
    title: 'Emergency Flood Water Purification & Filtration',
    emergencyType: 'Water Purification',
    urgencyLevel: 'Essential Prevention',
    dos: [
      'Let muddy water settle for 1-2 hours and decant clear water through 4 layers of clean cotton cloth.',
      'If fuel is available, boil water vigorously for a full 1 to 3 minutes.',
      'Using Water Purification Halazone / Chlorine tablets: Add 1 tablet per 4-5 Liters of water and wait a full 30 minutes before drinking.',
      'Using Alum (Fitkiri): Dissolve a small piece (approx 1g per 20L) to coagulate silt.'
    ],
    donts: [
      'DO NOT drink raw flood water even if it appears clear.',
      'DO NOT use expired or unlabeled chemical disinfectants.'
    ],
    calculatorFormula: '1 Halazone / AquaTab per 4 Liters clean-filtered water. Wait 30 minutes.'
  }
];

export const SEED_GO_BAG_ITEMS: GoBagCategoryItem[] = [
  {
    id: 'gb-01',
    title: 'National NID Cards & Birth Certificates (Sealed in Ziploc bag)',
    category: 'Critical Documents',
    essentialNote: 'Safeguards property, citizenship, and relief voucher verification.'
  },
  {
    id: 'gb-02',
    title: 'Land Ownership Deeds (Dalil) & Academic Certificates',
    category: 'Critical Documents',
    essentialNote: 'Keep waterproof copies to avoid permanent loss in house collapse.'
  },
  {
    id: 'gb-03',
    title: 'Essential Chronic Prescription Meds (Insulin, BP, Inhalers - 7 Day Supply)',
    category: 'First Aid & Meds',
    essentialNote: 'Lifesaving for diabetic, cardiac, and asthmatic family members.'
  },
  {
    id: 'gb-04',
    title: 'Dry Rations: Chira, Gur, High-Protein Biscuits & 3L Bottled Water',
    category: 'Survival Rations',
    essentialNote: 'Immediate non-cook nutrition for the first 48 hours.'
  },
  {
    id: 'gb-05',
    title: 'Fully Charged Heavy Power Bank (20,000+ mAh) & Multi-cable',
    category: 'Power & Signal',
    essentialNote: 'Keeps emergency phone and flashlight operational during blackouts.'
  },
  {
    id: 'gb-06',
    title: 'Baby Diapers, Powdered Milk & Baby Feed Bottle',
    category: 'Infant & Special Needs',
    essentialNote: 'Vital hygiene and nutrition for infants in evacuation boats.'
  },
  {
    id: 'gb-07',
    title: 'High-Pitch Acoustic Whistle & Waterproof LED Torch',
    category: 'Power & Signal',
    essentialNote: 'Acoustic whistling is audible 5x further than shouting in heavy rain.'
  }
];


export const SEED_SATELLITE_INUNDATION: SatelliteInundationForecast[] = [
  {
    id: 'inund-fen-01',
    district: 'Feni',
    subDistrict: 'Parshuram & Fulgazi',
    currentWaterDepthCm: 145,
    projectedWaterDepth6hCm: 195,
    projectedWaterDepth12hCm: 230,
    riskTrend: 'SURGING_RAPIDLY',
    radarSatelliteSource: 'Sentinel-1 SAR / Sentinel-2 ESA + BWDB Telemetry',
    lastSatellitePass: '18 mins ago (Sentinel-1 Synthetic Aperture Radar)',
    safetyAdvisory: 'CRITICAL INUNDATION SURGE EXPECTED: Upstream Muhuri & Kahua river catchment received 310mm rainfall. Ground floors will submerge up to ceiling level by 10:00 PM. Relocate to 2nd floor or designated high-ground school immediately!',
    criticalFloodHours: 'Next 4 - 8 Hours'
  },
  {
    id: 'inund-fen-02',
    district: 'Feni',
    subDistrict: 'Feni Sadar (Town Center)',
    currentWaterDepthCm: 65,
    projectedWaterDepth6hCm: 85,
    projectedWaterDepth12hCm: 90,
    riskTrend: 'STABLE_ELEVATED',
    radarSatelliteSource: 'Sentinel-1 SAR / Sentinel-2 ESA + BWDB Telemetry',
    lastSatellitePass: '25 mins ago',
    safetyAdvisory: 'Water level stable but drainage canals are back-flowing. Ground floor vehicle parking and market basements at high risk.',
    criticalFloodHours: 'Next 12 Hours'
  },
  {
    id: 'inund-syl-01',
    district: 'Sylhet',
    subDistrict: 'Companiganj & Gowainghat',
    currentWaterDepthCm: 180,
    projectedWaterDepth6hCm: 170,
    projectedWaterDepth12hCm: 155,
    riskTrend: 'RECEDING',
    radarSatelliteSource: 'Sentinel-1 SAR / Sentinel-2 ESA + BWDB Telemetry',
    lastSatellitePass: '35 mins ago',
    safetyAdvisory: 'Surma basin crest has passed. Water receding at 2.5 cm/hour. Exercise caution for mudslides and contaminated well water.',
    criticalFloodHours: 'Receding Phase'
  }
];

export const SEED_DRONE_DROP_ZONES: DroneDropZoneSafety[] = [
  {
    id: 'dz-01',
    citizenName: 'Dr. Tariqul Islam',
    contactNumber: '+880 1819-112233',
    district: 'Feni',
    address: 'Flat 4A, Masterpara Community Building, Feni Sadar',
    rooftopDimensionsSqM: 140,
    hasObstructionsWires: false,
    markedWithWhiteX: true,
    peopleCountAwaitingAirDrop: 24,
    airDropStatus: 'VERIFIED_DROP_ZONE',
    isSafeForHelicopterWinch: true,
    reEntryInspectionPassed: false,
    electricalCleared: false,
    gasLineCleared: false,
    structuralCracksReported: false,
    notes: 'Clear unobstructed roof. Marked with 3x3 meter white bedsheet X. 4 infants and 2 elderly waiting for dry food drop.',
    createdAt: '25 mins ago'
  },
  {
    id: 'dz-02',
    citizenName: 'Nasrin Sultana',
    contactNumber: '+880 1712-445566',
    district: 'Feni',
    address: 'Near Parshuram Degree College, Parshuram',
    rooftopDimensionsSqM: 95,
    hasObstructionsWires: false,
    markedWithWhiteX: true,
    peopleCountAwaitingAirDrop: 16,
    airDropStatus: 'PENDING_RECON',
    isSafeForHelicopterWinch: true,
    reEntryInspectionPassed: false,
    electricalCleared: false,
    gasLineCleared: false,
    structuralCracksReported: false,
    notes: 'Surrounded by 8 feet water. No boat can reach due to debris. Urgent saline, water, and biscuits needed.',
    createdAt: '40 mins ago'
  }
];


export const SEED_TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'tm-01',
    title: 'First Aid Basics',
    category: 'First Aid & Triage',
    description: 'Core first-aid steps for cuts, burns, and shock during a disaster response.',
    durationMinutes: 20,
    lessonsCount: 4,
    progressPercent: 100,
    completed: true,
    unlockedSkillBadge: 'First Aid Certified',
    quizQuestions: [
      {
        id: 'q1',
        question: 'What is the primary rule for treating major severe bleeding?',
        options: ['Apply direct firm pressure with clean cloth/bandage', 'Pour cold water on wound', 'Cut the wound deeper', 'Force victim to walk'],
        correctIndex: 0
      },
      {
        id: 'q2',
        question: 'How should a first responder treat a second-degree burn during flood evacuation?',
        options: ['Cool with clean water and cover loosely with sterile dressing', 'Apply butter or oil', 'Pop all blisters immediately', 'Rub with rough cloth'],
        correctIndex: 0
      }
    ]
  },
  {
    id: 'tm-02',
    title: 'Search & Rescue Fundamentals',
    category: 'Disaster Response',
    description: 'Safe search patterns and communication basics for field volunteers.',
    durationMinutes: 30,
    lessonsCount: 5,
    progressPercent: 0,
    completed: false,
    unlockedSkillBadge: 'Search & Rescue Trained',
    quizQuestions: [
      {
        id: 'q3',
        question: 'What search pattern is recommended for team sweeps in flooded residential areas?',
        options: ['Grid sweep pattern with paired buddy system', 'Single volunteer solo walking', 'Random running', 'Shouting without stopping'],
        correctIndex: 0
      }
    ]
  },
  {
    id: 'tm-03',
    title: 'Logistics & Distribution Basics',
    category: 'Disaster Response',
    description: 'Safe, fair handling of relief supplies at distribution points.',
    durationMinutes: 25,
    lessonsCount: 4,
    progressPercent: 0,
    completed: false,
    unlockedSkillBadge: 'Logistics Certified',
    quizQuestions: [
      {
        id: 'q4',
        question: 'Who should be prioritized at relief food distribution lines?',
        options: ['Vulnerable groups: pregnant mothers, infants, elderly, disabled', 'Strongest individuals first', 'First come first serve with pushing', 'Only acquaintances'],
        correctIndex: 0
      }
    ]
  },
  {
    id: 'tm-04',
    title: 'Water Rescue & Flood Evacuation',
    category: 'Water Rescue & Navigation',
    description: 'Handling engine boats in heavy flood currents, throw-lines, and rooftop rescues.',
    durationMinutes: 35,
    lessonsCount: 6,
    progressPercent: 0,
    completed: false,
    unlockedSkillBadge: 'Water Rescue Specialist',
    quizQuestions: [
      {
        id: 'q5',
        question: 'When deploying a throw-bag rescue line to a person in swift water, where should you throw?',
        options: ['Slightly over their head/shoulder so current carries line into their hands', '10 meters behind them', 'Directly at their face', 'Under water'],
        correctIndex: 0
      }
    ]
  },
  {
    id: 'tm-05',
    title: 'Fire Safety & Electrical Clearance',
    category: 'Fire & Electrical Safety',
    description: 'Post-flood electrical mains safety, preventing short-circuit fires in shelters.',
    durationMinutes: 25,
    lessonsCount: 4,
    progressPercent: 0,
    completed: false,
    unlockedSkillBadge: 'Fire Safety Certified',
    quizQuestions: [
      {
        id: 'q6',
        question: 'Before restoring power in a post-flood building, what is required?',
        options: ['Verify main breaker is off and wiring is completely inspected and dry', 'Turn on main switch immediately', 'Splash water on breaker', 'Ignore wires'],
        correctIndex: 0
      }
    ]
  },
  {
    id: 'tm-06',
    title: 'Cyclone Shelter Operations & Crowd Care',
    category: 'Disaster Response',
    description: 'Managing cyclone shelter sanitation, emergency lighting, and family registration.',
    durationMinutes: 30,
    lessonsCount: 5,
    progressPercent: 0,
    completed: false,
    unlockedSkillBadge: 'Cyclone Response Trained',
    quizQuestions: [
      {
        id: 'q7',
        question: 'What is essential for preventing disease outbreak in high-density cyclone shelters?',
        options: ['Clean water station setup & hand hygiene enforcement', 'Closing all ventilation', 'Mixing trash with food', 'No sanitation rules'],
        correctIndex: 0
      }
    ]
  },
  {
    id: 'tm-07',
    title: 'Snakebite First Aid & Antivenom Triage',
    category: 'First Aid & Triage',
    description: 'Field management of venomous snakebites in flooded rural districts.',
    durationMinutes: 25,
    lessonsCount: 4,
    progressPercent: 0,
    completed: false,
    unlockedSkillBadge: 'Snakebite First Responder',
    quizQuestions: [
      {
        id: 'q8',
        question: 'Which action is CRITICAL when treating a venomous snakebite?',
        options: ['Keep victim calm, immobilize bitten limb below heart level, transport immediately', 'Cut wound with razor and suck venom', 'Apply tight tourniquet', 'Force victim to run'],
        correctIndex: 0
      }
    ]
  },
  {
    id: 'tm-08',
    title: 'Emergency Telecom & VHF P2P Mesh',
    category: 'Emergency Communications',
    description: 'Walkie-talkie operation, battery preservation, and structured METHANE reports.',
    durationMinutes: 20,
    lessonsCount: 3,
    progressPercent: 0,
    completed: false,
    unlockedSkillBadge: 'Radio Operator',
    quizQuestions: [
      {
        id: 'q9',
        question: 'What channel frequency is reserved for emergency SOS radio relays?',
        options: ['VHF Channel 16 (156.8 MHz)', 'FM 100.0', 'Random channel', 'Bluetooth'],
        correctIndex: 0
      }
    ]
  },
  {
    id: 'tm-09',
    title: 'Earthquake Search & Collapse Safety',
    category: 'Disaster Response',
    description: 'Void space search, triage marking, and structural stability checks.',
    durationMinutes: 35,
    lessonsCount: 5,
    progressPercent: 0,
    completed: false,
    unlockedSkillBadge: 'Structural SAR Specialist',
    quizQuestions: [
      {
        id: 'q10',
        question: 'What is the "Triangle of Life" concept during building collapse?',
        options: ['Safe void spaces formed alongside bulky durable furniture/structures', 'Standing in middle of room', 'Standing near windows', 'Using elevator'],
        correctIndex: 0
      }
    ]
  },
  {
    id: 'tm-10',
    title: 'Epidemic Sanitation & Water Purification',
    category: 'First Aid & Triage',
    description: 'Dosing halogen tablets, well disinfection, and cholera prevention.',
    durationMinutes: 25,
    lessonsCount: 4,
    progressPercent: 0,
    completed: false,
    unlockedSkillBadge: 'Sanitation Specialist',
    quizQuestions: [
      {
        id: 'q11',
        question: 'How many water purification tablets (33mg NaDCC) are needed per 10L clean water bucket?',
        options: ['1 tablet (wait 30 minutes before drinking)', '10 tablets', '0 tablets', 'Pour dirty river water directly'],
        correctIndex: 0
      }
    ]
  }
];




export const SEED_VOLUNTEER_SHIFTS: VolunteerShift[] = [
  {
    id: 'vs-01',
    date: '2026-09-17',
    timeSlot: '08:00 AM - 10:00 AM',
    missionId: 'req-fen-01',
    missionTitle: 'Feni Parshuram Water Rescue & Food Drop',
    district: 'Feni',
    volunteerId: 'usr-vol-01',
    volunteerName: 'Rudra Arindom Niloy',
    roleRequired: 'Boat Operator & Rescue Assistant',
    status: 'Booked'
  }
];

export const SEED_VOLUNTEER_TEAMS: VolunteerTeam[] = [
  {
    id: 'vt-01',
    name: 'Sylhet Rapid Response',
    missionId: 'req-syl-01',
    missionTitle: 'Flood Relief — Sylhet',
    leaderId: 'usr-vol-01',
    leaderName: 'Rahim Uddin',
    district: 'Sylhet',
    requiredRoles: ['First Aid', 'Rescue Specialist'],
    memberIds: ['usr-vol-01', 'usr-vol-02', 'V7'],
    maxMembers: 8,
    createdAt: '1 hour ago',
    kanbanTasks: [
      { id: 'kt-01', title: 'Inspect speed boat motor fuel', status: 'Done', urgency: 'Critical' }
    ]
  }
];

export const SEED_VOLUNTEER_RIDES: VolunteerRide[] = [
  {
    id: 'vr-01',
    vehicleType: 'Car',
    driverName: 'Tanvir Ahmed',
    driverPhone: '+880 1712-998877',
    origin: 'Dhaka',
    destination: "Cox's Bazar Cyclone Center",
    departureTime: 'Today, 3:00 PM',
    departureDate: '2026-09-16',
    totalSeats: 4,
    availableSeats: 2,
    passengerIds: ['usr-vol-02'],
    notes: 'Heading to cyclone center.'
  }
];

export const SEED_FIELD_REPORTS: FieldReport[] = [
  {
    id: 'fr-01',
    volunteerId: 'usr-vol-01',
    volunteerName: 'Rudra Arindom Niloy',
    volunteerPhone: '+880 1700-112233',
    category: 'Equipment',
    description: 'Boat engine propeller damaged near Parshuram bridge.',
    location: 'Parshuram Bridge (23.1360, 91.4361)',
    district: 'Feni',
    urgency: 'Critical',
    status: 'Pending Review',
    createdAt: '15 mins ago'
  }
];

export const SEED_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    volunteerId: 'V7',
    name: 'user',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    district: 'Dhaka',
    missionsCount: 3,
    hoursCount: 18,
    peopleAssisted: 24,
    emergencyMissions: 2,
    certificatesCount: 1,
    impactScore: 238,
    badges: ['First Aid Certified']
  }
];


export const SEED_GEAR_ITEMS: GearItem[] = [
  { id: 'gi-01', name: 'Rescue Speedboat #04', category: 'Boat', serialNumber: 'BOAT-RESQ-04', status: 'Available', batteryPercent: 95 },
  { id: 'gi-02', name: 'High-Pitch VHF Radio #12', category: 'Communication', serialNumber: 'RADIO-VHF-12', status: 'Checked Out', checkedOutTo: 'Rahim Uddin', checkedOutTime: '10:00 AM', batteryPercent: 88 },
  { id: 'gi-03', name: 'Heavy-Duty Waterproof Torch', category: 'Lighting', serialNumber: 'TORCH-LED-88', status: 'Available', batteryPercent: 100 },
  { id: 'gi-04', name: 'First Aid Medical Kit A1', category: 'First Aid', serialNumber: 'MED-KIT-A1', status: 'Available' },
  { id: 'gi-05', name: 'Portable Octane Generator 3kW', category: 'Power', serialNumber: 'GEN-3KW-02', status: 'Available', batteryPercent: 75 }
];

export const SEED_FIELD_HAZARDS: FieldHazardItem[] = [
  { id: 'fh-01', title: 'Submerged High-Voltage Cable Line', category: 'Submerged Cable', location: 'Parshuram Bridge (23.1360, 91.4361)', district: 'Feni', urgency: 'Critical', reportedAt: '15 mins ago' },
  { id: 'fh-02', title: 'Submerged Fallen Concrete Electric Pole', category: 'Fallen Pole', location: 'Fulgazi Canal Crossing', district: 'Feni', urgency: 'High', reportedAt: '40 mins ago' },
  { id: 'fh-03', title: 'Venomous Cobra Infestation Hotspot', category: 'Snake Hotspot', location: 'Sylhet Companiganj School Ground', district: 'Sylhet', urgency: 'Critical', reportedAt: '1 hour ago' }
];

export const SEED_MICRO_INSURANCE_CLAIMS: MicroInsuranceClaim[] = [
  { id: 'ic-01', volunteerId: 'V7', volunteerName: 'user', injuryType: 'Laceration during boat debris clearance', hospitalName: 'Feni Sadar Hospital', claimAmount: 7500, status: 'Approved', timestamp: '9/15/2026' }
];

export const SEED_DRONE_WINCH_TASKS: DroneWinchTask[] = [
  { id: 'dt-01', citizenName: 'Dr. Tariqul Islam', address: 'Masterpara Flat 4A', district: 'Feni', rooftopDimensionsSqM: 140, markedWithX: true, airDropStatus: 'VERIFIED_DROP_ZONE', peopleCount: 24, notes: 'White X bedsheet marked on 4th floor roof.' }
];

export const SEED_PEER_ENDORSEMENTS: PeerEndorsement[] = [
  { id: 'pe-01', fromVolunteerName: 'Major Rafiqul Islam (Retd.)', toVolunteerId: 'V7', skillEndorsed: 'Speedboat Navigation in 6kt Currents', comment: 'Demonstrated exceptional boat handling and calm triage under pressure in Feni floods.', timestamp: '9/15/2026' }
];

export const SEED_GPS_SESSION_LOGS: GpsSessionLog[] = [
  { id: 'log-01', volunteerId: 'V7', missionId: 'req-syl-01', missionTitle: 'Flood Relief — Sylhet', checkInTime: '9/14/2026 08:00 AM', checkOutTime: '9/14/2026 02:30 PM', totalHours: 6.5, gpsCoords: '24.8949, 91.8687', status: 'Completed' },
  { id: 'log-02', volunteerId: 'V7', missionId: 'req-fen-01', missionTitle: 'Feni Parshuram Water Rescue', checkInTime: '9/15/2026 09:00 AM', checkOutTime: '9/15/2026 03:00 PM', totalHours: 6.0, gpsCoords: '23.1360, 91.4361', status: 'Completed' },
  { id: 'log-03', volunteerId: 'V7', missionId: 'req-gai-01', missionTitle: 'Shelter Setup — Gaibandha', checkInTime: '9/16/2026 10:00 AM', checkOutTime: '9/16/2026 04:00 PM', totalHours: 6.0, gpsCoords: '25.3287, 89.5410', status: 'Completed' }
];

import {
  AiMatchResult,
  ReunificationCase,
  ReliefLedgerEntry,
  ShelterSensorData,
  TubeWellSafetyRecord,
  LivestockRescueTask,
  GearStoreItem
} from '@/types';

export const SEED_AI_MATCHES: AiMatchResult[] = [
  {
    id: 'match-01',
    sosId: 'sos-9901',
    citizenName: 'Abdul Karim & Family (6 members)',
    hazardType: 'Roof Structural Trap',
    district: 'Feni',
    locationArea: 'Parshuram Trunk Road Submerged Ward 3',
    distanceKm: 1.8,
    matchScore: 98,
    requiredSkills: ['Speedboat Navigation', 'Rope Rigging', 'First Aid'],
    requiredGear: ['Rescue Speedboat', 'VHF Radio', 'Life Jacket'],
    status: 'Unassigned',
    createdAt: '10 mins ago'
  },
  {
    id: 'match-02',
    sosId: 'sos-9902',
    citizenName: 'Mrs. Rokeya Begum (Pregnant Mother)',
    hazardType: 'Medical Evacuation',
    district: 'Sylhet',
    locationArea: 'Companiganj Riverside Health Complex',
    distanceKm: 3.4,
    matchScore: 94,
    requiredSkills: ['Medical Emergency Triage', 'Ambulance Steering'],
    requiredGear: ['First Aid Medical Kit A1', 'VHF Radio'],
    status: 'Self-Dispatched',
    createdAt: '25 mins ago'
  }
];

export const SEED_REUNIFICATION_CASES: ReunificationCase[] = [
  {
    id: 'reun-01',
    personName: 'Tanvir Hossain (Child, 7 yrs)',
    age: 7,
    gender: 'Male',
    status: 'SHELTERED',
    lastKnownDistrict: 'Feni',
    shelterName: 'Feni Pilot High School Shelter',
    clothingDescription: 'Blue t-shirt, yellow shorts, left wrist red string',
    reporterContact: '+880 1819-998877 (Shelter In-Charge)',
    reportedDate: '2026-09-16'
  },
  {
    id: 'reun-02',
    personName: 'Rabeya Khatun (Elderly, 72 yrs)',
    age: 72,
    gender: 'Female',
    status: 'MISSING',
    lastKnownDistrict: 'Sylhet',
    clothingDescription: 'White saree with green border, silver bangles',
    reporterContact: '+880 1711-443322 (Son: Rahim Mia)',
    reportedDate: '2026-09-15'
  }
];

export const SEED_RELIEF_LEDGER: ReliefLedgerEntry[] = [
  {
    id: 'rlf-101',
    packageBatchId: 'BATCH-2026-FN01',
    packageName: '7-Day Family Dry Ration & Water Pack',
    contents: ['Rice 10kg', 'Pulses 2kg', 'Oil 1L', 'Orsaline 20pkts', 'Aquatabs 50tbls'],
    targetDistrict: 'Feni',
    shelterOrArea: 'Parshuram Relief Center',
    beneficiaryNid: '1987654321098',
    beneficiaryName: 'Md. Shafiqul Islam',
    householdSize: 5,
    verifiedByVolunteerId: 'V7',
    verifiedByVolunteerName: 'user',
    qrCodeSerial: 'QR-RESQ-FN-9901',
    timestamp: '9/16/2026 11:30 AM',
    status: 'Verified'
  }
];

export const SEED_SHELTER_SENSORS: ShelterSensorData[] = [
  {
    id: 'sen-01',
    shelterName: 'Feni Pilot High School Shelter',
    district: 'Feni',
    capacity: 600,
    occupancy: 540,
    toiletCount: 14,
    femaleSafeZoneAvailable: true,
    infantFoodStockDays: 4,
    waterSupplyLitres: 4500,
    medicalOfficerName: 'Dr. Sharmin Akter (Army Medical Corps)',
    status: 'Near Capacity',
    lastUpdated: '10 mins ago'
  },
  {
    id: 'sen-02',
    shelterName: 'Sylhet Govt College Shelter',
    district: 'Sylhet',
    capacity: 800,
    occupancy: 810,
    toiletCount: 16,
    femaleSafeZoneAvailable: true,
    infantFoodStockDays: 1,
    waterSupplyLitres: 1200,
    medicalOfficerName: 'Dr. Tariqul Hasan',
    status: 'Critical Overcrowded',
    lastUpdated: '5 mins ago'
  }
];

export const SEED_TUBE_WELL_RECORDS: TubeWellSafetyRecord[] = [
  {
    id: 'tw-01',
    tubeWellId: 'TW-FEN-04',
    areaLocation: 'Fulgazi East Canal Point',
    district: 'Feni',
    gpsCoords: { lat: 23.1500, lng: 91.4200 },
    waterQualityStatus: 'Safe Drinking',
    phLevel: 7.2,
    turbidityNtu: 1.5,
    testedByVolunteerName: 'user',
    tabletsDistributedCount: 200,
    testedDate: '9/16/2026'
  },
  {
    id: 'tw-02',
    tubeWellId: 'TW-FEN-09',
    areaLocation: 'Parshuram Low-Lying Ghat',
    district: 'Feni',
    gpsCoords: { lat: 23.1360, lng: 91.4361 },
    waterQualityStatus: 'Contaminated (Cholera/Arsenic)',
    phLevel: 6.1,
    turbidityNtu: 8.9,
    testedByVolunteerName: 'Kawsar Ahmed',
    tabletsDistributedCount: 500,
    testedDate: '9/15/2026'
  }
];

export const SEED_LIVESTOCK_TASKS: LivestockRescueTask[] = [
  {
    id: 'lsk-01',
    farmerName: 'Abul Hashem Farmer',
    contactPhone: '+880 1712-998877',
    district: 'Feni',
    locationArea: 'Parshuram Char Land',
    animalType: 'Cattle/Cows',
    headCount: 8,
    assignedMujibKillaName: 'Feni Parshuram High-Ground Mujib Killa #2',
    transportMethod: 'Livestock Boat Trailer',
    volunteerSquadAssigned: 'Alpha Rescue Squad',
    status: 'In Transit',
    createdAt: '30 mins ago'
  }
];

export const SEED_GEAR_STORE: GearStoreItem[] = [
  {
    id: 'str-01',
    name: 'High-Pitch Emergency VHF Walkie-Talkie',
    category: 'Telecom',
    pointsCost: 350,
    stockAvailable: 12,
    description: 'Long-range IP68 waterproof VHF handheld transceiver with Channel 16 SOS pre-set.'
  },
  {
    id: 'str-02',
    name: 'Marine-Grade 150N High-Float Life Jacket',
    category: 'Safety',
    pointsCost: 200,
    stockAvailable: 25,
    description: 'SOLAS certified automatic inflation safety vest with signal whistle and strobe light.'
  },
  {
    id: 'str-03',
    name: '1000 Lumens Waterproof Tactical Headlamp',
    category: 'Lighting',
    pointsCost: 150,
    stockAvailable: 40,
    description: 'Rechargeable USB-C LED headlamp with red night-vision beacon for night water rescues.'
  },
  {
    id: 'str-04',
    name: 'Heavy-Duty Reinforced Steel Chainsaw & Helmet Kit',
    category: 'Safety',
    pointsCost: 500,
    stockAvailable: 5,
    description: 'Gasoline powered tree clearing saw for opening hurricane-blocked emergency roads.'
  }
];

import {
  FieldMessStation,
  RescueBuddyPair,
  MedicalTriageTag
} from '@/types';

export const SEED_FIELD_MESS_STATIONS: FieldMessStation[] = [
  {
    id: 'mess-01',
    name: 'Feni Parshuram Volunteer Central Field Mess & Camp',
    district: 'Feni',
    locationArea: 'Parshuram Girls High School Ground',
    gpsCoords: { lat: 23.1360, lng: 91.4361 },
    mealType: 'Hot Cooked Meals (Kichuri/Beef)',
    currentServingsAvailable: 450,
    restBedsAvailable: 24,
    chargingPortsCount: 30,
    operatingHours: '24/7 Continuous Service',
    managedByOrganization: 'Army Relief Corps & ResQ Bangladesh',
    status: 'OPEN_SERVING',
    contactPhone: '+880 1711-001122'
  },
  {
    id: 'mess-02',
    name: 'Sylhet Companiganj Rescue Refueling & Meal Hub',
    district: 'Sylhet',
    locationArea: 'Companiganj College Campus',
    gpsCoords: { lat: 24.9145, lng: 91.8212 },
    mealType: 'Dry Rations & Energy Bars',
    currentServingsAvailable: 120,
    restBedsAvailable: 10,
    chargingPortsCount: 15,
    operatingHours: '06:00 AM - 11:00 PM',
    managedByOrganization: 'Red Crescent Society & Local Squad',
    status: 'OPEN_SERVING',
    contactPhone: '+880 1819-223344'
  }
];

export const SEED_RESCUE_BUDDIES: RescueBuddyPair[] = [
  {
    id: 'bud-01',
    primaryVolunteerName: 'user (V7)',
    buddyVolunteerName: 'Kawsar Ahmed (V12)',
    squadName: 'Alpha Swiftwater Unit',
    district: 'Feni',
    lastCheckInTime: '12 mins ago',
    safetyStatus: 'SAFE',
    checkInIntervalMinutes: 30
  },
  {
    id: 'bud-02',
    primaryVolunteerName: 'Rahim Uddin (V19)',
    buddyVolunteerName: 'Farhana Khatun (V22)',
    squadName: 'Bravo Evacuation Team',
    district: 'Sylhet',
    lastCheckInTime: '34 mins ago',
    safetyStatus: 'CHECKIN_DUE',
    checkInIntervalMinutes: 30
  }
];

export const SEED_MEDICAL_TRIAGE: MedicalTriageTag[] = [
  {
    id: 'trg-01',
    patientIdTag: 'TAG-RED-9901',
    gender: 'Male',
    estimatedAge: 42,
    triageCategory: 'RED_CRITICAL',
    primaryInjury: 'Head Trauma & Severe Hypothermia from flood current',
    pulseRateBpm: 124,
    spo2Percent: 88,
    locationFound: 'Parshuram Submerged Canal Bank',
    district: 'Feni',
    loggedByVolunteerName: 'user',
    timestamp: '9/16/2026 11:45 AM'
  },
  {
    id: 'trg-02',
    patientIdTag: 'TAG-YEL-9902',
    gender: 'Child',
    estimatedAge: 6,
    triageCategory: 'YELLOW_URGENT',
    primaryInjury: 'Fractured Left Forearm during roof evacuation',
    pulseRateBpm: 102,
    spo2Percent: 97,
    locationFound: 'Fulgazi Relief Boat Ghat',
    district: 'Feni',
    loggedByVolunteerName: 'Kawsar Ahmed',
    timestamp: '9/16/2026 10:15 AM'
  }
];

import {
  RescueKnotItem,
  WeatherLightningAlert,
  AmphibiousRoute,
  VolunteerCvData
} from '@/types';

export const SEED_RESCUE_KNOTS: RescueKnotItem[] = [
  {
    id: 'knt-01',
    nameBangla: 'Figure-8 Follow-Through Knot',
    nameEnglish: 'Figure-8 Follow-Through',
    category: 'Anchor',
    difficulty: 'Basic',
    useCase: 'Primary life-safety tie-in knot for climbing harness and boat tethering in fast flood currents.',
    steps: [
      'Form a single figure-8 loop 1 meter from rope end.',
      'Pass the working end through harness loop or boat anchor point.',
      'Follow the original figure-8 pattern backwards with the working end.',
      'Dress and tighten all 4 strands firmly.'
    ],
    svgDiagramType: 'figure8'
  },
  {
    id: 'knt-02',
    nameBangla: 'Bowline Knot (King of Knots)',
    nameEnglish: 'Bowline Knot',
    category: 'Loop',
    difficulty: 'Intermediate',
    useCase: 'Creates a fixed loop at rope end for hoisting victims out of deep flood water or fallen trees.',
    steps: [
      'Make a small loop (the rabbit hole) in the standing line.',
      'Bring the working end (rabbit) UP through the hole.',
      'Pass behind the standing line (around the tree).',
      'Go back DOWN through the hole and pull tight.'
    ],
    svgDiagramType: 'bowline'
  },
  {
    id: 'knt-03',
    nameBangla: 'Clove Hitch Knot',
    nameEnglish: 'Clove Hitch',
    category: 'Anchor',
    difficulty: 'Basic',
    useCase: 'Securing rescue boats to wooden posts or trees on flooded riverbanks quickly.',
    steps: [
      'Wrap rope around the post once.',
      'Cross over the first wrap and loop around post again.',
      'Tuck working end under the second wrap and pull both ends.'
    ],
    svgDiagramType: 'clove'
  },
  {
    id: 'knt-04',
    nameBangla: 'Zipline High-Line Rigging System',
    nameEnglish: 'Zipline High-Line Rigging System',
    category: 'Zipline High-Line',
    difficulty: 'Advanced',
    useCase: 'Evacuating stranded roof victims across a 50m raging river surge using pulleys.',
    steps: [
      'Establish high anchor on 2nd floor balcony or sturdy tree on safe bank.',
      'Rig main static rope with 3:1 Mechanical Advantage pulley system.',
      'Attach rescue trolley with dual locking carabiners.',
      'Test tension before sending harness stretcher.'
    ],
    svgDiagramType: 'zipline'
  }
];


export const SEED_WEATHER_LIGHTNING: WeatherLightningAlert[] = [
  {
    id: 'wth-01',
    district: 'Feni',
    locationSector: 'Parshuram & Muhuri River Corridor',
    stormSeverity: 'Extreme Squall',
    lightningStrikeCount: 42,
    windSpeedKph: 58,
    riverSurgeMeters: 3.8,
    safetyAdvice: 'HIGH LIGHTNING RISK: All rescue speedboats should temporarily dock at high embankment tree lines. Avoid open water metal poles.',
    active: true,
    updatedAt: '3 mins ago'
  },
  {
    id: 'wth-02',
    district: 'Sylhet',
    locationSector: 'Companiganj & Surma Basin',
    stormSeverity: 'Severe Thunderstorm',
    lightningStrikeCount: 18,
    windSpeedKph: 45,
    riverSurgeMeters: 2.6,
    safetyAdvice: 'Flash flood surge expected in 20 mins from Meghalaya hills. Move rescue rafts to elevated ground.',
    active: true,
    updatedAt: '8 mins ago'
  }
];

export const SEED_AMPHIBIOUS_ROUTES: AmphibiousRoute[] = [
  {
    id: 'rut-01',
    startLocation: 'Feni Sadar Trunk Road Ghat',
    destination: 'Parshuram High School Shelter',
    district: 'Feni',
    waterDepthFeet: 4.5,
    recommendedVehicle: 'Engine Speedboat',
    passable: true,
    roadSubmergedPercent: 95,
    notes: 'Road completely submerged under 4.5ft flowing current. Only rescue boats or amphibious trucks can pass. Light vehicles blocked.'
  },
  {
    id: 'rut-02',
    startLocation: 'Fulgazi Railway Crossing',
    destination: 'Ward 3 Primary School',
    district: 'Feni',
    waterDepthFeet: 1.8,
    recommendedVehicle: 'High-Clearance 4x4',
    passable: true,
    roadSubmergedPercent: 40,
    notes: 'Water depth 1.8ft. High-clearance military trucks and 4x4 vehicles can pass with caution.'
  }
];

export const SEED_VOLUNTEER_CV: VolunteerCvData = {
  volunteerName: 'user',
  volunteerId: 'V7',
  nidVerifiedStatus: '🟢 Admin Verified NID (Smart NID Verified)',
  district: 'Dhaka (Deployed to Feni & Sylhet Sectors)',
  totalMissionsCompleted: 14,
  totalFieldHours: 88,
  peopleRescuedCount: 64,
  reliabilityScorePercent: 100,
  certifications: [
    'National Disaster Rescue First Responder (Grade A)',
    'Swift Water Rescue Boat Operator (SOLAS Certified)',
    'High-Altitude Roof Rigging & Zipline Specialist'
  ],
  badges: [
    'Month Best Volunteer (August 2026)',
    'First Aid & Trauma Certified',
    'Off-Grid Radio Telecom Operator'
  ],
  skills: [
    'Speedboat Navigation in 6kt Currents',
    'Rope Rigging & Mechanical Advantage',
    'Field Medical Triage (SpO2 & Trauma)',
    'Equipment Locker Management'
  ],
  serviceHistorySummary: 'Demonstrated outstanding bravery and tactical coordination during the 2026 Feni Parshuram Flash Floods and Sylhet Surma Basin Inundation. Led 14 high-risk rescue missions, evacuated 64 stranded citizens, and maintained a 100% mission completion record.'
};

import {
  RareBloodDroneDispatch,
  CryptographicDeedRecord,
  CoastalSonarAlert,
  RiverErosionPrediction,
  AntiVenomInventory,
  HamRadioPacketMessage,
  SubmergedGridBreakerStatus,
  MaternalEmergencyRecord,
  TeleIcuSurgerySession,
  HillTractLandslideSensor,
  SalineCropSeedGrant
} from '@/types';

export const SEED_RARE_BLOOD_DRONES: RareBloodDroneDispatch[] = [
  {
    id: 'bdr-01',
    patientName: 'Mrs. Rabeya Khatun (Uterine Bleeding)',
    bloodGroup: 'O-',
    unitsNeeded: 2,
    hospitalOrTent: 'Parshuram Field Trauma Tent #2',
    district: 'Feni',
    distanceKm: 3.2,
    coldBoxTempCelsius: 4.1,
    flightEtaMinutes: 6,
    status: 'DRONE_IN_FLIGHT',
    droneSerial: 'DRONE-BLOOD-07'
  }
];

export const SEED_CRYPTOGRAPHIC_DEEDS: CryptographicDeedRecord[] = [
  {
    id: 'dvr-01',
    documentType: 'Land Ownership Deed',
    ownerName: 'user',
    nidNumber: '1987654321098',
    district: 'Dhaka',
    encryptedHash: '0x8f9a4b2c1e7d3a5f6e8b0c2d4a6f8e0b',
    fileSizeBytes: 2450000,
    isBackedUpOffline: true,
    timestamp: '2026-09-16'
  },
  {
    id: 'dvr-02',
    documentType: 'Smart NID',
    ownerName: 'user',
    nidNumber: '1987654321098',
    district: 'Dhaka',
    encryptedHash: '0x3c2d1b0a9f8e7d6c5b4a3f2e1d0c9b8a',
    fileSizeBytes: 1200000,
    isBackedUpOffline: true,
    timestamp: '2026-09-15'
  }
];

export const SEED_COASTAL_SONAR_ALERTS: CoastalSonarAlert[] = [
  {
    id: 'snr-01',
    buoyStationName: 'Bay of Bengal Deep Buoy #04',
    coastalDistrict: "Cox's Bazar",
    seismicMagnitude: 6.8,
    waterRecedenceMeters: 1.8,
    waveSpeedKph: 520,
    tsunamiOrSurgeLevel: 'Surge Warning',
    sirenBroadcastTriggered: true,
    updatedAt: '5 mins ago'
  }
];

export const SEED_RIVER_EROSION_PREDICTIONS: RiverErosionPrediction[] = [
  {
    id: 'ers-01',
    riverName: 'Jamuna',
    embankmentSector: 'Sirajganj Bahuka Embankment km 14',
    district: 'Sirajganj',
    slumpingRiskPercent: 94,
    hoursUntilCollapse: 18,
    affectedHouseholdsCount: 320,
    evacuationStatus: 'EVACUATION_ORDERED',
    aiConfidenceScore: 96
  }
];

export const SEED_ANTI_VENOM_INVENTORY: AntiVenomInventory[] = [
  {
    id: 'ven-01',
    healthComplexName: 'Feni Parshuram Upazila Health Complex',
    district: 'Feni',
    cobraVialsCount: 25,
    kraitVialsCount: 18,
    vipersVialsCount: 12,
    emergencyDoctorOnDuty: 'Dr. Kamrul Hasan (Toxicolgy In-Charge)',
    contactPhone: '+880 1711-889911',
    courierBoatStatus: 'READY'
  }
];

export const SEED_HAM_RADIO_MESSAGES: HamRadioPacketMessage[] = [
  {
    id: 'ham-01',
    callsign: 'S21AX (Feni Rescue Relay)',
    frequencyMhz: 144.390,
    mode: 'APRS VHF',
    originDistrict: 'Feni',
    targetCallsign: 'S21HQ (National Command)',
    payloadText: 'PARSHURAM BRIDGE SUBMERGED 4.5FT. 40 CITIZENS SHELTERED ON ROOF. NEED WATER RATIONS.',
    signalStrengthRsi: -74,
    timestamp: '11:42 AM'
  }
];

export const SEED_SUBMERGED_GRID_STATUS: SubmergedGridBreakerStatus[] = [
  {
    id: 'grid-01',
    substationName: 'Parshuram 33/11kV Substation',
    utilityCompany: 'BREB (Rural Electrification)',
    district: 'Feni',
    waterLevelInchesAboveTransformer: 14,
    autoBreakerStatus: 'TRIPPED_SAFE',
    riskElectrocutionZone: 'Ward 2 Trunk Road Canal Segment',
    lastSignalTime: '2 mins ago'
  }
];

export const SEED_MATERNAL_EMERGENCY_RECORDS: MaternalEmergencyRecord[] = [
  {
    id: 'mat-01',
    motherName: 'Mrs. Sultana Begum',
    husbandOrGuardian: 'Md. Karim Farmer',
    pregnancyGestationalWeeks: 38,
    expectedDeliveryDate: '2026-09-20',
    unionOrVillage: 'Parshuram Low-Lying Char Union',
    district: 'Feni',
    contactPhone: '+880 1819-776655',
    assignedEmergencyBoat: 'Maternity Express Boat #02',
    evacuationStatus: 'BOAT_DISPATCHED'
  }
];

export const SEED_TELE_ICU_SESSIONS: TeleIcuSurgerySession[] = [
  {
    id: 'icu-01',
    fieldMedicalTentId: 'Sylhet Companiganj Field Hospital',
    patientInitials: 'M.A. (Male 45 yrs)',
    district: 'Sylhet',
    seniorSurgeonName: 'Prof. Dr. M. A. Rashid (Chief Vascular Surgeon)',
    hospitalAffiliation: 'Dhaka Medical College Hospital',
    satelliteBandwidthMbps: 45,
    surgeryType: 'Vascular Repair',
    connectionStatus: 'CONNECTED_4K'
  }
];

export const SEED_HILL_TRACT_SENSORS: HillTractLandslideSensor[] = [
  {
    id: 'hll-01',
    hillSectorName: 'Rangamati Tiger Hill Slope km 4',
    district: 'Rangamati',
    soilMoisturePercent: 92,
    vibrationHz: 18.5,
    landslideProbabilityPercent: 88,
    hoursUntilSlide: 3,
    sirenActivated: true,
    status: 'EVACUATE_IMMEDIATELY'
  }
];

export const SEED_SALINE_CROP_GRANTS: SalineCropSeedGrant[] = [
  {
    id: 'crd-01',
    farmerName: 'Khorhed Alam Farmer',
    contactPhone: '+880 1712-443322',
    coastalDistrict: "Cox's Bazar",
    floodedPaddyAreaDecimals: 120,
    assignedSeedVariety: 'BRRI Dhan-47 (Salt Tolerant)',
    seedQuantityKg: 50,
    rehabilitationGrantAmountBdt: 15000,
    status: 'APPROVED'
  }
];

import {
  WaterPathogenAnalysis,
  MicroGpsObstacle,
  IotVolunteerVital,
  TraumaPtsdSession,
  AntiVenomColdChainUnit,
  HumanitarianCreditRecord
} from '@/types';

export const SEED_WATER_PATHOGEN_ANALYSES: WaterPathogenAnalysis[] = [
  {
    id: 'wpt-01',
    waterSourceLocation: 'Feni Parshuram High School Shelter Tubewell #3',
    district: 'Feni',
    pathogenType: 'Vibrio Cholerae',
    contaminationLevelPercent: 84,
    safeForDrinking: false,
    testTimestamp: '10 mins ago',
    recommendedAction: 'DO NOT DRINK — Distribute Halazone Water Purification Tablets Immediately'
  },
  {
    id: 'wpt-02',
    waterSourceLocation: 'Companiganj Flood Refuge Deep Tube Well',
    district: 'Sylhet',
    pathogenType: 'Safe Water',
    contaminationLevelPercent: 2,
    safeForDrinking: true,
    testTimestamp: '25 mins ago',
    recommendedAction: 'Safe for Drinking Water Supply'
  }
];

export const SEED_MICRO_GPS_OBSTACLES: MicroGpsObstacle[] = [
  {
    id: 'obs-01',
    obstacleType: 'Washed-Away Culvert',
    locationName: 'Sunamganj Tahirpur Market Access Road Segment 2',
    district: 'Sunamganj',
    coordinates: '25.0931° N, 91.1784° E',
    severity: 'CRITICAL_BLOCK',
    reportedByCallsign: 'S21-BOAT-04',
    confirmationsCount: 14,
    reportedTime: '15 mins ago'
  },
  {
    id: 'obs-02',
    obstacleType: 'Submerged Tree',
    locationName: 'Sirajganj Bahuka Embankment Canal Bypass',
    district: 'Sirajganj',
    coordinates: '24.4539° N, 89.7042° E',
    severity: 'PASSABLE_BOAT_ONLY',
    reportedByCallsign: 'S21-SQUAD-12',
    confirmationsCount: 8,
    reportedTime: '42 mins ago'
  }
];

export const SEED_IOT_VOLUNTEER_VITALS: IotVolunteerVital[] = [
  {
    id: 'vtl-01',
    volunteerName: 'Tanvir Hossain Rescuer',
    squadRole: 'Alpha Squad Water Diver',
    heartRateBpm: 138,
    coreBodyTempCelsius: 38.9,
    hydrationPercent: 42,
    fatigueLevel: 'HIGH_RISK_RECALL',
    riskAlert: 'Heatstroke Hazard',
    lastSyncTime: '1 min ago'
  },
  {
    id: 'vtl-02',
    volunteerName: 'Nusrat Jahan Midwife Volunteer',
    squadRole: 'Medical Triage Lead',
    heartRateBpm: 76,
    coreBodyTempCelsius: 36.6,
    hydrationPercent: 88,
    fatigueLevel: 'NORMAL',
    riskAlert: 'None',
    lastSyncTime: 'Just now'
  }
];

export const SEED_TRAUMA_PTSD_SESSIONS: TraumaPtsdSession[] = [
  {
    id: 'pts-01',
    volunteerInitials: 'K.A. (Male 24 yrs)',
    recentIncident: 'High-Stress Body Retrieval Operation (Parshuram Char)',
    ptsdScoreIndex: 68,
    assignedPeerCounselor: 'Dr. Shahana Parveen (Clinical Psychologist)',
    sessionStatus: 'COUNSELING_ACTIVE',
    nextCheckInDate: '2026-09-19'
  }
];

export const SEED_ANTI_VENOM_COLD_CHAIN_UNITS: AntiVenomColdChainUnit[] = [
  {
    id: 'ccu-01',
    coolerUnitSerial: 'THERMO-DRIVE-09',
    assignedBoatName: 'ResQ Lifeboat #03',
    district: 'Feni',
    currentTempCelsius: 3.8,
    batteryPercent: 91,
    storageStatus: 'OPTIMAL_COLD',
    lastAlertTime: 'Normal Temp (2-8°C Active)'
  }
];

export const SEED_HUMANITARIAN_CREDIT_RECORDS: HumanitarianCreditRecord[] = [
  {
    id: 'hcr-01',
    volunteerName: 'user',
    verifiedFieldHours: 142,
    cpdCreditsEarned: 28,
    badgeTier: 'Gold Commander',
    unPartnerOrganization: 'UNICEF / BDRCS Verified',
    issuedDate: '2026-09-15',
    qrCertificateHash: '0x9d8c7b6a5f4e3d2c'
  }
];





