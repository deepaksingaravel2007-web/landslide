export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

export type IncidentType =
  | 'Ground crack'
  | 'Soil erosion'
  | 'Rockfall'
  | 'Landslide'
  | 'Road blockage'
  | 'Water seepage'
  | 'Other';

export type UserRole = 'CITIZEN' | 'AUTHORITY' | 'FIRST_RESPONDER' | 'VOLUNTEER';

export interface LocationZone {
  id: string;
  name: string;
  region: string;
  state: string;
  lat: number;
  lng: number;
  elevation: number; // meters
  slopeAngle: number; // degrees
  historicalFrequency: number; // 0-10 scale
  soilMoisture: number; // % (0-100)
  rainfall24h: number; // mm
  rainfall7d: number; // mm
  temperature: number; // °C
  groundDisplacementMm: number; // mm displacement
  vibrationHz: number; // seismic/vibration frequency
  riskScore: number; // 0-100
  riskLevel: RiskLevel;
  lastUpdated: string;
  isLive: boolean;
  alertStatus: 'NONE' | 'ADVISORY' | 'WARNING' | 'EMERGENCY';
  geologicalProfile?: string;
  criticalRainfallThreshold?: number; // mm
}

export interface EnvironmentalInputs {
  rainfall24h: number; // mm
  rainfall7d: number; // mm
  soilMoisture: number; // %
  temperature: number; // °C
  slopeAngle: number; // degrees
  elevation: number; // meters
  groundMovement: number; // mm
  historicalFrequency: number; // 0-10
}

export interface RiskWeightConfig {
  rainfall24h?: number;
  rainfall7d?: number;
  soilMoisture?: number;
  slopeAngle?: number;
  groundMovement?: number;
  historicalFrequency?: number;
  rainfall24hWeight?: number;
  rainfall7dWeight?: number;
  soilMoistureWeight?: number;
  slopeWeight?: number;
  groundMovementWeight?: number;
  historicalFrequencyWeight?: number;
  elevationWeight?: number;
  temperatureWeight?: number;
  elevation?: number;
  temperature?: number;
}

export interface ContributingFactor {
  factor: string;
  category: 'Trigger' | 'Susceptibility' | 'Kinematic' | 'Environmental';
  value: string;
  normalizedScore: number; // 0-100
  weight: number;
  weightedContribution: number;
  riskImpact: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface FactorScore {
  weight: number;
  score: number;
}

export interface FactorContributions {
  rainfall24h: FactorScore;
  rainfall7d: FactorScore;
  soilMoisture: FactorScore;
  slopeAngle: FactorScore;
  groundMovement: FactorScore;
  historicalFrequency: FactorScore;
}

export interface RiskCalculationResult {
  riskScore: number;
  riskLevel: RiskLevel;
  confidenceScore: number; // % confidence in prototype model
  contributingFactors: ContributingFactor[];
  factorContributions?: FactorContributions;
  primaryTriggers?: string[];
  recommendedAction: string;
  timestamp: string;
  rawInputs: EnvironmentalInputs;
  weightsUsed: RiskWeightConfig;
}

export interface AIAssessmentResponse {
  explanation: string;
  environmentalAnalysis: string;
  emergencyRecommendation: string;
  recommendedActions?: string[];
  leadTime?: string;
  riskSummary: string;
  identifiedHazards?: string[];
  confidence: string;
  isRealAI: boolean;
  modelUsed?: string;
}

export interface CitizenReport {
  id: string;
  reporterName: string;
  reporterPhone?: string;
  reporterRole: string;
  locationName: string;
  lat: number;
  lng: number;
  incidentType: string;
  severity: RiskLevel;
  description: string;
  imageUrl?: string;
  timestamp: string;
  status: 'PENDING' | 'VERIFIED' | 'RESPONDED' | 'REJECTED';
  verifiedBy?: string;
  responseNotes?: string;
  aiAssessment?: {
    summary?: string;
    confidence?: number;
    urgency?: string;
    calculatedSeverity?: RiskLevel;
    identifiedFeatures?: string[];
    aiSeverityScore?: number;
    recommendedVerificationUrgency?: 'LOW' | 'MEDIUM' | 'IMMEDIATE';
    aiNotes?: string;
    isRealAI?: boolean;
  };
}

export interface EarlyWarningAlert {
  id: string;
  locationId: string;
  locationName: string;
  region: string;
  riskScore: number;
  riskLevel: RiskLevel;
  triggerFactors: string[];
  timestamp: string;
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED';
  recommendedAction: string;
  severity: 'ADVISORY' | 'WARNING' | 'EMERGENCY';
  broadcastChannels: string[];
  issuedBy: string;
  acknowledgedBy?: string;
  resolvedAt?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: string;
  category?: string;
  timestamp: string;
  read: boolean;
  relatedLocationId?: string;
  severity?: RiskLevel;
  linkTab?: string;
}

export interface SafeZone {
  id: string;
  name: string;
  locationName: string;
  region: string;
  lat: number;
  lng: number;
  capacity: number;
  currentOccupancy: number;
  contactPerson?: string;
  contactNumber?: string;
  contactOfficer?: string;
  contactPhone?: string;
  facilities: string[];
  evacuationRouteNotes?: string;
  safeAccessRoute?: string;
  elevationM?: number;
  elevationMeters?: number;
  distanceKm?: number;
  estimatedTravelTime?: string;
  nearestLocationId?: string;
  status: 'OPEN' | 'STANDBY' | 'FULL';
}

export interface UserSession {
  role: UserRole;
  name: string;
  email: string;
  badgeNumber?: string;
  department?: string;
  jurisdiction?: string;
  isAuthenticated: boolean;
}

export interface SimulationStepState {
  step: number;
  totalSteps: number;
  name: string;
  description: string;
  targetRiskLevel: RiskLevel;
  appliedInputs: Partial<EnvironmentalInputs>;
  logMessage: string;
}
