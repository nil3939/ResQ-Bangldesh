'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { RouteGuard } from '@/components/auth/RouteGuard';
import { VolunteerAuthGateway } from '@/components/volunteer/VolunteerAuthGateway';
import { WarmVolunteerHeader } from '@/components/volunteer/WarmVolunteerHeader';
import { ShiftScheduleMatrix } from '@/components/volunteer/ShiftScheduleMatrix';
import { MicroTrainingGrid } from '@/components/volunteer/MicroTrainingGrid';
import { TeamsAndRideSharingSection } from '@/components/volunteer/TeamsAndRideSharingSection';
import { OfficialCertificateModal } from '@/components/volunteer/OfficialCertificateModal';
import { OfficialServiceReportModal } from '@/components/volunteer/OfficialServiceReportModal';
import { FieldProblemReportModal } from '@/components/volunteer/FieldProblemReportModal';
import { MissionsHubTab } from '@/components/volunteer/MissionsHubTab';
import { LeaderboardTab } from '@/components/volunteer/LeaderboardTab';
import { MissionChatAndAIModal } from '@/components/volunteer/MissionChatAndAIModal';

// Advanced Components
import { VolunteerProfileModal } from '@/components/volunteer/VolunteerProfileModal';
import { AdminNidVerifyModal } from '@/components/volunteer/AdminNidVerifyModal';
import { PhysicalTrainingChecklist } from '@/components/volunteer/PhysicalTrainingChecklist';
import { WalkieTalkieFrequencyMap } from '@/components/volunteer/WalkieTalkieFrequencyMap';
import { EquipmentInventoryTracker } from '@/components/volunteer/EquipmentInventoryTracker';
import { VolunteerPsychologicalSupport } from '@/components/volunteer/VolunteerPsychologicalSupport';
import { LiveFieldHazardRadar } from '@/components/volunteer/LiveFieldHazardRadar';
import { VolunteerMicroInsurance } from '@/components/volunteer/VolunteerMicroInsurance';
import { DroneAirDropCoordinator } from '@/components/volunteer/DroneAirDropCoordinator';
import { PeerSkillEndorsement } from '@/components/volunteer/PeerSkillEndorsement';
import { GpsCheckInTimer } from '@/components/volunteer/GpsCheckInTimer';
import { ReliabilityScoreCard } from '@/components/volunteer/ReliabilityScoreCard';

// Advanced Feature Components
import AiResourceMatcher from '@/components/volunteer/AiResourceMatcher';
import MissingPersonsHub from '@/components/volunteer/MissingPersonsHub';
import ReliefDistributionLedger from '@/components/volunteer/ReliefDistributionLedger';
import ShelterCapacityTracker from '@/components/volunteer/ShelterCapacityTracker';
import OfflineSmsGateway from '@/components/volunteer/OfflineSmsGateway';
import WaterSafetyTracker from '@/components/volunteer/WaterSafetyTracker';
import LivestockRescueWing from '@/components/volunteer/LivestockRescueWing';
import VolunteerGearStore from '@/components/volunteer/VolunteerGearStore';
import VolunteerFieldMessMap from '@/components/volunteer/VolunteerFieldMessMap';

// 5 New Requested Feature Components
import RescueKnotGuide from '@/components/volunteer/RescueKnotGuide';
import HyperLocalWeatherRadar from '@/components/volunteer/HyperLocalWeatherRadar';
import AmphibiousRoutePlanner from '@/components/volunteer/AmphibiousRoutePlanner';
import VoiceSosBroadcastLoop from '@/components/volunteer/VoiceSosBroadcastLoop';
import VolunteerCvExportModal from '@/components/volunteer/VolunteerCvExportModal';

// 11 New Advanced Disaster Response Components
import RareBloodDroneDispatcher from '@/components/volunteer/RareBloodDroneDispatcher';
import CryptographicDeedVault from '@/components/volunteer/CryptographicDeedVault';
import CoastalSonarWarning from '@/components/volunteer/CoastalSonarWarning';
import RiverErosionPredictor from '@/components/volunteer/RiverErosionPredictor';
import AntiVenomTracker from '@/components/volunteer/AntiVenomTracker';
import HamRadioPacketRelay from '@/components/volunteer/HamRadioPacketRelay';
import SubmergedGridAutoBreaker from '@/components/volunteer/SubmergedGridAutoBreaker';
import MaternalCareDesk from '@/components/volunteer/MaternalCareDesk';
import TeleIcuSatelliteLink from '@/components/volunteer/TeleIcuSatelliteLink';
import HillTractsLandslideGrid from '@/components/volunteer/HillTractsLandslideGrid';
import SalineCropSeedNetwork from '@/components/volunteer/SalineCropSeedNetwork';

// 6 New Requested Feature Components
import WaterPathogenAnalyzer from '@/components/volunteer/WaterPathogenAnalyzer';
import MicroGpsObstacleLayer from '@/components/volunteer/MicroGpsObstacleLayer';
import IotVitalWatchTracker from '@/components/volunteer/IotVitalWatchTracker';
import TraumaPtsdPeerDesk from '@/components/volunteer/TraumaPtsdPeerDesk';
import AntiVenomColdChainMonitor from '@/components/volunteer/AntiVenomColdChainMonitor';
import HumanitarianCreditSystem from '@/components/volunteer/HumanitarianCreditSystem';

import {
 Calendar,
 BookOpen,
 Users,
 Award,
 Flame,
 MessageSquare,
 Trophy,
 AlertTriangle,
 Radio,
 Anchor,
 Heart,
 ShieldCheck,
 Plane,
 Star,
 Activity,
 Cpu,
 Search,
 QrCode,
 Home,
 Smartphone,
 Droplets,
 ShoppingBag,
 Utensils,
 Map,
 Shield,
 FileText,
 CloudRain,
 Waves,
 Volume2,
 Zap,
 Mountain,
 Bug,
 Video,
 Sprout,
 Lock,
 Satellite
} from 'lucide-react';

export default function VolunteerDashboardPage() {
 return (
 <RouteGuard allowedRoles={['volunteer']} pageTitle="Volunteer Command Portal">
 <VolunteerDashboardContent />
 </RouteGuard>
 );
}

function VolunteerDashboardContent() {
 const { currentUser } = useApp();

 // Modals state
 const [showCertificateModal, setShowCertificateModal] = useState(false);
 const [showServiceReportModal, setShowServiceReportModal] = useState(false);
 const [showFieldReportModal, setShowFieldReportModal] = useState(false);
 const [showProfileEditModal, setShowProfileEditModal] = useState(false);
 const [showAdminNidModal, setShowAdminNidModal] = useState(false);
 const [showCvModal, setShowCvModal] = useState(false);
 const [certModuleTitle, setCertModuleTitle] = useState('First Aid Basics');

 // Main Category Tab Selection (5 Clean Categories)
 const [mainTab, setMainTab] = useState<'missions_shifts' | 'ai_ops' | 'maps_weather' | 'safety_medical' | 'training_cv'>(
 'missions_shifts'
 );

 // Sub-tab selections within each main category
 const [subTabMissions, setSubTabMissions] = useState<'schedule' | 'active_missions' | 'teams_rides' | 'grid_breaker' | 'ham_radio' | 'humanitarian_credits'>('schedule');
 const [subTabAi, setSubTabAi] = useState<'ai_matcher' | 'reunification' | 'relief_ledger' | 'offline_sms' | 'voice_loop' | 'blood_drone' | 'deed_vault' | 'water_pathogen' | 'obstacle_layer'>('ai_matcher');
 const [subTabMaps, setSubTabMaps] = useState<'weather_radar' | 'amphibious_route' | 'water_safety' | 'shelters' | 'livestock' | 'hazards' | 'coastal_sonar' | 'river_erosion' | 'hill_landslide'>('weather_radar');
 const [subTabSafety, setSubTabSafety] = useState<'field_mess' | 'psychology' | 'insurance' | 'drone_winch' | 'walkie_map' | 'anti_venom' | 'maternal_care' | 'tele_icu' | 'iot_vital_watch' | 'trauma_ptsd_desk' | 'antivenom_coldchain'>('field_mess');
 const [subTabTraining, setSubTabTraining] = useState<'micro_training' | 'knots_guide' | 'gear_store' | 'leaderboard' | 'ai_chat' | 'saline_crop'>('micro_training');

 // Strict volunteer-only safety guard (also enforced by VolunteerLayout RouteGuard)
 if (!currentUser || currentUser.role !== 'volunteer') {
 return null;
 }

 const handleOpenCertForModule = (title: string) => {
 setCertModuleTitle(title);
 setShowCertificateModal(true);
 };

 return (
 <div className="min-h-screen bg-[#FAF8F4] text-[#24352F] p-4 md:p-8 relative pb-24 font-sans">
 <div className="max-w-7xl mx-auto">
 {/* Warm Header Component */}
 <WarmVolunteerHeader
 onOpenCertificate={() => setShowCertificateModal(true)}
 onOpenReport={() => setShowServiceReportModal(true)}
 onOpenEditProfile={() => setShowProfileEditModal(true)}
 onOpenAdminNid={() => setShowAdminNidModal(true)}
 />

 {/* GPS Check-In/Out Mission Timer Bar & Official CV Trigger */}
 <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
 <div className="flex-1">
 <GpsCheckInTimer />
 </div>
 <button
 onClick={() => setShowCvModal(true)}
 className="px-4 py-3 bg-[#527563] hover:bg-[#436152] text-white font-semibold text-xs rounded-xl shadow-sm flex items-center gap-2 transition-colors"
 >
 <FileText className="w-4 h-4 text-[#EDF4EF]" />
 <span>Export Official Volunteer CV &amp; Resume</span>
 </button>
 </div>

 {/* 5 CATEGORIES MAIN NAVIGATION BAR */}
 <div className="bg-white border border-[#E9E6DE] rounded-2xl p-2 mb-6 shadow-card grid grid-cols-2 md:grid-cols-5 gap-2">
 <button
 onClick={() => setMainTab('missions_shifts')}
 className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 ${
 mainTab === 'missions_shifts'
 ? 'bg-[#527563] text-white shadow-xs'
 : 'bg-[#FAF8F4] text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA]'
 }`}
 >
 <Flame className={`w-4 h-4 ${mainTab === 'missions_shifts' ? 'text-[#EDF4EF]' : 'text-[#D69A45]'}`} />
 <span>Missions &amp; Shifts</span>
 </button>

 <button
 onClick={() => setMainTab('ai_ops')}
 className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 ${
 mainTab === 'ai_ops'
 ? 'bg-[#527563] text-white shadow-xs'
 : 'bg-[#FAF8F4] text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA]'
 }`}
 >
 <Cpu className={`w-4 h-4 ${mainTab === 'ai_ops' ? 'text-[#EDF4EF]' : 'text-[#527563]'}`} />
 <span>AI &amp; Emergency Ops</span>
 </button>

 <button
 onClick={() => setMainTab('maps_weather')}
 className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 ${
 mainTab === 'maps_weather'
 ? 'bg-[#527563] text-white shadow-xs'
 : 'bg-[#FAF8F4] text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA]'
 }`}
 >
 <Map className={`w-4 h-4 ${mainTab === 'maps_weather' ? 'text-[#EDF4EF]' : 'text-[#4F7A8C]'}`} />
 <span>Weather &amp; Depth</span>
 </button>

 <button
 onClick={() => setMainTab('safety_medical')}
 className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 ${
 mainTab === 'safety_medical'
 ? 'bg-[#527563] text-white shadow-xs'
 : 'bg-[#FAF8F4] text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA]'
 }`}
 >
 <Shield className={`w-4 h-4 ${mainTab === 'safety_medical' ? 'text-[#EDF4EF]' : 'text-[#648B70]'}`} />
 <span>Safety &amp; Triage</span>
 </button>

 <button
 onClick={() => setMainTab('training_cv')}
 className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 col-span-2 md:col-span-1 ${
 mainTab === 'training_cv'
 ? 'bg-[#527563] text-white shadow-xs'
 : 'bg-[#FAF8F4] text-[#636E66] hover:text-[#24352F] hover:bg-[#F4F1EA]'
 }`}
 >
 <BookOpen className={`w-4 h-4 ${mainTab === 'training_cv' ? 'text-[#EDF4EF]' : 'text-[#668B78]'}`} />
 <span>Training &amp; Store</span>
 </button>
 </div>
 </div>

 {/* MAIN CATEGORY 1: MISSIONS & SHIFTS */}
 {mainTab === 'missions_shifts' && (
 <div className="space-y-6 max-w-7xl mx-auto">
 {/* Sub Toolbar */}
 <div className="bg-slate-100 p-1.5 rounded-xl border border-slate-200 flex items-center gap-2 overflow-x-auto">
 <button
 onClick={() => setSubTabMissions('schedule')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMissions === 'schedule' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Shift Schedule Grid
 </button>
 <button
 onClick={() => setSubTabMissions('active_missions')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMissions === 'active_missions' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Active Field Missions
 </button>
 <button
 onClick={() => setSubTabMissions('teams_rides')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMissions === 'teams_rides' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Squad Teams & Ride Sharing
 </button>
 <button
 onClick={() => setSubTabMissions('grid_breaker')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMissions === 'grid_breaker' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Submerged Grid Shield
 </button>
 <button
 onClick={() => setSubTabMissions('ham_radio')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMissions === 'ham_radio' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Ham Radio Packet Relay
 </button>
 <button
 onClick={() => setSubTabMissions('humanitarian_credits')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMissions === 'humanitarian_credits' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 UN & Red Cross CPD Credits
 </button>
 </div>

 {subTabMissions === 'schedule' && (
 <>
 <ReliabilityScoreCard />
 <ShiftScheduleMatrix />
 </>
 )}

 {subTabMissions === 'active_missions' && <MissionsHubTab />}
 {subTabMissions === 'teams_rides' && <TeamsAndRideSharingSection />}
 {subTabMissions === 'grid_breaker' && <SubmergedGridAutoBreaker />}
 {subTabMissions === 'ham_radio' && <HamRadioPacketRelay />}
 {subTabMissions === 'humanitarian_credits' && <HumanitarianCreditSystem />}
 </div>
 )}

 {/* MAIN CATEGORY 2: AI & EMERGENCY OPERATIONS */}
 {mainTab === 'ai_ops' && (
 <div className="space-y-6 max-w-7xl mx-auto">
 {/* Sub Toolbar */}
 <div className="bg-slate-100 p-1.5 rounded-xl border border-slate-200 flex items-center gap-2 overflow-x-auto">
 <button
 onClick={() => setSubTabAi('ai_matcher')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabAi === 'ai_matcher' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 AI Emergency Matcher
 </button>
 <button
 onClick={() => setSubTabAi('reunification')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabAi === 'reunification' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Missing Persons Hub
 </button>
 <button
 onClick={() => setSubTabAi('relief_ledger')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabAi === 'relief_ledger' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Relief QR Ledger
 </button>
 <button
 onClick={() => setSubTabAi('offline_sms')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabAi === 'offline_sms' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Offline SMS Shortcode (16123)
 </button>
 <button
 onClick={() => setSubTabAi('voice_loop')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabAi === 'voice_loop' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Voice SOS Siren Loop
 </button>
 <button
 onClick={() => setSubTabAi('blood_drone')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabAi === 'blood_drone' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Rare Blood Drone Cold-Chain
 </button>
 <button
 onClick={() => setSubTabAi('deed_vault')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabAi === 'deed_vault' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Offline Identity & Deed Vault
 </button>
 <button
 onClick={() => setSubTabAi('water_pathogen')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabAi === 'water_pathogen' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Cholera & Pathogen Dipstick
 </button>
 <button
 onClick={() => setSubTabAi('obstacle_layer')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabAi === 'obstacle_layer' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Micro-GPS Obstacle Layer
 </button>
 </div>

 {subTabAi === 'ai_matcher' && <AiResourceMatcher />}
 {subTabAi === 'reunification' && <MissingPersonsHub />}
 {subTabAi === 'relief_ledger' && <ReliefDistributionLedger />}
 {subTabAi === 'offline_sms' && <OfflineSmsGateway />}
 {subTabAi === 'voice_loop' && <VoiceSosBroadcastLoop />}
 {subTabAi === 'blood_drone' && <RareBloodDroneDispatcher />}
 {subTabAi === 'deed_vault' && <CryptographicDeedVault />}
 {subTabAi === 'water_pathogen' && <WaterPathogenAnalyzer />}
 {subTabAi === 'obstacle_layer' && <MicroGpsObstacleLayer />}
 </div>
 )}

 {/* MAIN CATEGORY 3: MAPS, WEATHER & DEPTH */}
 {mainTab === 'maps_weather' && (
 <div className="space-y-6 max-w-7xl mx-auto">
 {/* Sub Toolbar */}
 <div className="bg-slate-100 p-1.5 rounded-xl border border-slate-200 flex items-center gap-2 overflow-x-auto">
 <button
 onClick={() => setSubTabMaps('weather_radar')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMaps === 'weather_radar' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Weather & Lightning Radar
 </button>
 <button
 onClick={() => setSubTabMaps('amphibious_route')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMaps === 'amphibious_route' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Amphibious Route Planner
 </button>
 <button
 onClick={() => setSubTabMaps('water_safety')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMaps === 'water_safety' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Water Safety Map
 </button>
 <button
 onClick={() => setSubTabMaps('shelters')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMaps === 'shelters' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Live Shelter Matrix
 </button>
 <button
 onClick={() => setSubTabMaps('livestock')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMaps === 'livestock' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Livestock Rescue Wing
 </button>
 <button
 onClick={() => setSubTabMaps('hazards')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMaps === 'hazards' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Live Field Hazard Radar
 </button>
 <button
 onClick={() => setSubTabMaps('coastal_sonar')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMaps === 'coastal_sonar' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Coastal Sonar Warning
 </button>
 <button
 onClick={() => setSubTabMaps('river_erosion')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMaps === 'river_erosion' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 River Erosion Predictor
 </button>
 <button
 onClick={() => setSubTabMaps('hill_landslide')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabMaps === 'hill_landslide' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Hill Landslide Grid
 </button>
 </div>

 {subTabMaps === 'weather_radar' && <HyperLocalWeatherRadar />}
 {subTabMaps === 'amphibious_route' && <AmphibiousRoutePlanner />}
 {subTabMaps === 'water_safety' && <WaterSafetyTracker />}
 {subTabMaps === 'shelters' && <ShelterCapacityTracker />}
 {subTabMaps === 'livestock' && <LivestockRescueWing />}
 {subTabMaps === 'hazards' && <LiveFieldHazardRadar />}
 {subTabMaps === 'coastal_sonar' && <CoastalSonarWarning />}
 {subTabMaps === 'river_erosion' && <RiverErosionPredictor />}
 {subTabMaps === 'hill_landslide' && <HillTractsLandslideGrid />}
 </div>
 )}

 {/* MAIN CATEGORY 4: SAFETY, HEALTH & TRIAGE */}
 {mainTab === 'safety_medical' && (
 <div className="space-y-6 max-w-7xl mx-auto">
 {/* Sub Toolbar */}
 <div className="bg-slate-100 p-1.5 rounded-xl border border-slate-200 flex items-center gap-2 overflow-x-auto">
 <button
 onClick={() => setSubTabSafety('field_mess')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'field_mess' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Field Mess & Buddy Safety
 </button>
 <button
 onClick={() => setSubTabSafety('psychology')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'psychology' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Psychological Fatigue Tracker
 </button>
 <button
 onClick={() => setSubTabSafety('insurance')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'insurance' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Micro-Insurance & Injury Claims
 </button>
 <button
 onClick={() => setSubTabSafety('drone_winch')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'drone_winch' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Drone Air-Drop & Winch
 </button>
 <button
 onClick={() => setSubTabSafety('walkie_map')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'walkie_map' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Walkie VHF Radio Map
 </button>
 <button
 onClick={() => setSubTabSafety('anti_venom')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'anti_venom' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Anti-Venom Reserve Tracker
 </button>
 <button
 onClick={() => setSubTabSafety('maternal_care')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'maternal_care' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Maternal & Infant Care Desk
 </button>
 <button
 onClick={() => setSubTabSafety('tele_icu')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'tele_icu' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Tele-ICU Satellite Surgery Link
 </button>
 <button
 onClick={() => setSubTabSafety('iot_vital_watch')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'iot_vital_watch' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 ⌚ Wearable IoT Vital Watch
 </button>
 <button
 onClick={() => setSubTabSafety('trauma_ptsd_desk')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'trauma_ptsd_desk' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Trauma & PTSD Peer Desk
 </button>
 <button
 onClick={() => setSubTabSafety('antivenom_coldchain')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabSafety === 'antivenom_coldchain' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Anti-Venom IoT Cold-Chain
 </button>
 </div>

 {subTabSafety === 'field_mess' && <VolunteerFieldMessMap />}
 {subTabSafety === 'psychology' && <VolunteerPsychologicalSupport />}
 {subTabSafety === 'insurance' && <VolunteerMicroInsurance />}
 {subTabSafety === 'drone_winch' && <DroneAirDropCoordinator />}
 {subTabSafety === 'walkie_map' && <WalkieTalkieFrequencyMap />}
 {subTabSafety === 'anti_venom' && <AntiVenomTracker />}
 {subTabSafety === 'maternal_care' && <MaternalCareDesk />}
 {subTabSafety === 'tele_icu' && <TeleIcuSatelliteLink />}
 {subTabSafety === 'iot_vital_watch' && <IotVitalWatchTracker />}
 {subTabSafety === 'trauma_ptsd_desk' && <TraumaPtsdPeerDesk />}
 {subTabSafety === 'antivenom_coldchain' && <AntiVenomColdChainMonitor />}
 </div>
 )}

 {/* MAIN CATEGORY 5: TRAINING, GEAR & SERVICE CV */}
 {mainTab === 'training_cv' && (
 <div className="space-y-6 max-w-7xl mx-auto">
 {/* Sub Toolbar */}
 <div className="bg-slate-100 p-1.5 rounded-xl border border-slate-200 flex items-center gap-2 overflow-x-auto">
 <button
 onClick={() => setSubTabTraining('micro_training')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabTraining === 'micro_training' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 10+ Micro-Trainings & Endurance
 </button>
 <button
 onClick={() => setSubTabTraining('knots_guide')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabTraining === 'knots_guide' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Rescue Knots & Rigging Guide
 </button>
 <button
 onClick={() => setSubTabTraining('gear_store')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabTraining === 'gear_store' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Points & Rescue Gear Store
 </button>
 <button
 onClick={() => setSubTabTraining('leaderboard')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabTraining === 'leaderboard' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 ⭐ Peer Skill Endorsements & Ranks
 </button>
 <button
 onClick={() => setSubTabTraining('ai_chat')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabTraining === 'ai_chat' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Mission AI Assistant Chat
 </button>
 <button
 onClick={() => setSubTabTraining('saline_crop')}
 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
 subTabTraining === 'saline_crop' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
 }`}
 >
 Saline Crop & Seed Network
 </button>
 </div>

 {subTabTraining === 'micro_training' && (
 <>
 <MicroTrainingGrid onOpenCertificateForModule={handleOpenCertForModule} />
 <PhysicalTrainingChecklist />
 </>
 )}

 {subTabTraining === 'knots_guide' && <RescueKnotGuide />}
 {subTabTraining === 'gear_store' && <VolunteerGearStore />}
 {subTabTraining === 'leaderboard' && (
 <>
 <PeerSkillEndorsement />
 <LeaderboardTab />
 </>
 )}
 {subTabTraining === 'ai_chat' && <MissionChatAndAIModal />}
 {subTabTraining === 'saline_crop' && <SalineCropSeedNetwork />}
 </div>
 )}

 {/* Floating Action Button: Report Field Incident */}
 <button
 onClick={() => setShowFieldReportModal(true)}
 className="fixed bottom-6 right-6 z-40 px-5 py-3.5 bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs rounded-full shadow-lg flex items-center gap-2 transition transform hover:scale-105"
 >
 <AlertTriangle className="w-4 h-4 text-white" />
 <span>Report Field Problem</span>
 </button>

 {/* Profile Edit & Digital Pass Modal */}
 <VolunteerProfileModal
 isOpen={showProfileEditModal}
 onClose={() => setShowProfileEditModal(false)}
 />

 {/* Admin NID Verification Review Modal */}
 <AdminNidVerifyModal
 isOpen={showAdminNidModal}
 onClose={() => setShowAdminNidModal(false)}
 onVerify={() => {}}
 />

 {/* Official Certificate Modal */}
 <OfficialCertificateModal
 isOpen={showCertificateModal}
 moduleTitle={certModuleTitle}
 onClose={() => setShowCertificateModal(false)}
 />

 {/* Official Service Record Report Modal */}
 <OfficialServiceReportModal
 isOpen={showServiceReportModal}
 onClose={() => setShowServiceReportModal(false)}
 />

 {/* Official CV & Resume Export Modal */}
 <VolunteerCvExportModal
 isOpen={showCvModal}
 onClose={() => setShowCvModal(false)}
 />

 {/* Field Problem Report Modal */}
 <FieldProblemReportModal
 isOpen={showFieldReportModal}
 onClose={() => setShowFieldReportModal(false)}
 />

 </div>
 );
}
