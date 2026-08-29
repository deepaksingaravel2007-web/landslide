import {
  AppNotification,
  CitizenReport,
  EarlyWarningAlert,
  EnvironmentalInputs,
  LocationZone,
  SafeZone
} from '../src/types';
import { calculateLandslideRisk } from './riskEngine';

// Initial Demonstration Locations in India
export const INITIAL_LOCATIONS: LocationZone[] = [
  {
    id: 'loc-nilgiris',
    name: 'Nilgiris (Coonoor - Ooty Ghat)',
    region: 'Western Ghats',
    state: 'Tamil Nadu',
    lat: 11.353,
    lng: 76.7959,
    elevation: 1850,
    slopeAngle: 38,
    historicalFrequency: 8.5,
    soilMoisture: 78,
    rainfall24h: 88,
    rainfall7d: 260,
    temperature: 16.5,
    groundDisplacementMm: 4.8,
    vibrationHz: 2.1,
    riskScore: 78,
    riskLevel: 'CRITICAL',
    lastUpdated: new Date().toISOString(),
    isLive: false,
    alertStatus: 'EMERGENCY',
    geologicalProfile: 'Weathered Charnockite / Deep Lateritic Soil',
    criticalRainfallThreshold: 70
  },
  {
    id: 'loc-kodaikanal',
    name: 'Kodaikanal (Ghat Road Sector 4)',
    region: 'Palani Hills',
    state: 'Tamil Nadu',
    lat: 10.2381,
    lng: 77.4892,
    elevation: 2133,
    slopeAngle: 28,
    historicalFrequency: 5.2,
    soilMoisture: 52,
    rainfall24h: 38,
    rainfall7d: 120,
    temperature: 18.0,
    groundDisplacementMm: 1.2,
    vibrationHz: 0.8,
    riskScore: 46,
    riskLevel: 'MODERATE',
    lastUpdated: new Date().toISOString(),
    isLive: false,
    alertStatus: 'ADVISORY',
    geologicalProfile: 'Granulite Gneiss with Colluvial Cover',
    criticalRainfallThreshold: 65
  },
  {
    id: 'loc-kollihills',
    name: 'Kolli Hills (Semmedu Hairpin Bends)',
    region: 'Eastern Ghats',
    state: 'Tamil Nadu',
    lat: 11.2485,
    lng: 78.3389,
    elevation: 1300,
    slopeAngle: 24,
    historicalFrequency: 3.8,
    soilMoisture: 38,
    rainfall24h: 18,
    rainfall7d: 65,
    temperature: 22.4,
    groundDisplacementMm: 0.4,
    vibrationHz: 0.3,
    riskScore: 24,
    riskLevel: 'LOW',
    lastUpdated: new Date().toISOString(),
    isLive: false,
    alertStatus: 'NONE',
    geologicalProfile: 'Felsic Gneissic Bedrock',
    criticalRainfallThreshold: 80
  },
  {
    id: 'loc-wayanad',
    name: 'Wayanad (Meppadi - Chooralmala)',
    region: 'Western Ghats',
    state: 'Kerala',
    lat: 11.5584,
    lng: 76.132,
    elevation: 920,
    slopeAngle: 42,
    historicalFrequency: 9.2,
    soilMoisture: 84,
    rainfall24h: 112,
    rainfall7d: 340,
    temperature: 21.0,
    groundDisplacementMm: 6.2,
    vibrationHz: 3.4,
    riskScore: 89,
    riskLevel: 'CRITICAL',
    lastUpdated: new Date().toISOString(),
    isLive: false,
    alertStatus: 'EMERGENCY',
    geologicalProfile: 'Hornblende-Biotite Gneiss / Saturated Debris',
    criticalRainfallThreshold: 75
  },
  {
    id: 'loc-munnar',
    name: 'Munnar (Gap Road - Devikulam)',
    region: 'Western Ghats',
    state: 'Kerala',
    lat: 10.0889,
    lng: 77.0595,
    elevation: 1600,
    slopeAngle: 36,
    historicalFrequency: 7.4,
    soilMoisture: 72,
    rainfall24h: 68,
    rainfall7d: 210,
    temperature: 17.5,
    groundDisplacementMm: 3.5,
    vibrationHz: 1.8,
    riskScore: 68,
    riskLevel: 'HIGH',
    lastUpdated: new Date().toISOString(),
    isLive: false,
    alertStatus: 'WARNING',
    geologicalProfile: 'Intensely Jointed Charnockite',
    criticalRainfallThreshold: 60
  },
  {
    id: 'loc-darjeeling',
    name: 'Darjeeling (Lebong - Paglajhora)',
    region: 'Eastern Himalayas',
    state: 'West Bengal',
    lat: 27.041,
    lng: 88.2663,
    elevation: 2042,
    slopeAngle: 39,
    historicalFrequency: 8.8,
    soilMoisture: 74,
    rainfall24h: 76,
    rainfall7d: 280,
    temperature: 14.0,
    groundDisplacementMm: 4.1,
    vibrationHz: 2.5,
    riskScore: 74,
    riskLevel: 'HIGH',
    lastUpdated: new Date().toISOString(),
    isLive: false,
    alertStatus: 'WARNING',
    geologicalProfile: 'Darjeeling Gneiss & Mica Schist',
    criticalRainfallThreshold: 65
  },
  {
    id: 'loc-joshimath',
    name: 'Joshimath (Subsidence Slope Corridor)',
    region: 'Garhwal Himalayas',
    state: 'Uttarakhand',
    lat: 30.5568,
    lng: 79.5664,
    elevation: 1890,
    slopeAngle: 35,
    historicalFrequency: 9.0,
    soilMoisture: 66,
    rainfall24h: 45,
    rainfall7d: 140,
    temperature: 12.5,
    groundDisplacementMm: 5.8,
    vibrationHz: 2.8,
    riskScore: 71,
    riskLevel: 'HIGH',
    lastUpdated: new Date().toISOString(),
    isLive: false,
    alertStatus: 'WARNING',
    geologicalProfile: 'Ancient Glacial Moraine / Main Central Thrust Zone',
    criticalRainfallThreshold: 50
  },
  {
    id: 'loc-shimla',
    name: 'Shimla (Summer Hill - Dhalli Pass)',
    region: 'Western Himalayas',
    state: 'Himachal Pradesh',
    lat: 31.1048,
    lng: 77.1734,
    elevation: 2276,
    slopeAngle: 32,
    historicalFrequency: 6.5,
    soilMoisture: 48,
    rainfall24h: 32,
    rainfall7d: 110,
    temperature: 15.2,
    groundDisplacementMm: 1.6,
    vibrationHz: 0.9,
    riskScore: 42,
    riskLevel: 'MODERATE',
    lastUpdated: new Date().toISOString(),
    isLive: false,
    alertStatus: 'ADVISORY',
    geologicalProfile: 'Jutogh Quartzite and Phyllites',
    criticalRainfallThreshold: 60
  }
];

export const INITIAL_SAFE_ZONES: SafeZone[] = [
  {
    id: 'sz-1',
    name: 'Government Higher Secondary School Relief Camp',
    locationName: 'Coonoor East, Nilgiris',
    region: 'Western Ghats',
    lat: 11.365,
    lng: 76.81,
    capacity: 450,
    currentOccupancy: 85,
    contactPerson: 'K. Senthil Kumar (Tahsildar)',
    contactNumber: '+91-94421-XXXXX',
    facilities: ['Backup Power Generator', 'Medical First Aid Post', 'Clean Drinking Water', 'Helipad Access', 'Satellite Comms'],
    evacuationRouteNotes: 'Take bypass road NH-181; avoid valley slope hairpin 6.',
    elevationM: 1920,
    status: 'OPEN'
  },
  {
    id: 'sz-2',
    name: 'Municipal Community Centre & Indoor Stadium',
    locationName: 'Udhagamandalam Central, Nilgiris',
    region: 'Western Ghats',
    lat: 11.412,
    lng: 76.703,
    capacity: 800,
    currentOccupancy: 120,
    contactPerson: 'R. Meenakshi (District Disaster Coordinator)',
    contactNumber: '+91-94432-XXXXX',
    facilities: ['Community Kitchen', 'Paramedic Unit', 'Helpline Dispatch Hub', 'Separate Quarantine Wing'],
    evacuationRouteNotes: 'Approach via Upper Bazaar ridge route; clear of landslide runout fans.',
    elevationM: 2240,
    status: 'OPEN'
  },
  {
    id: 'sz-3',
    name: 'Devikulam Sub-Collectorate Relief Shelter',
    locationName: 'Devikulam Plateau, Munnar',
    region: 'Western Ghats',
    lat: 10.062,
    lng: 77.098,
    capacity: 350,
    currentOccupancy: 40,
    contactPerson: 'P. Varghese (Revenue Officer)',
    contactNumber: '+91-94471-XXXXX',
    facilities: ['Solar Microgrid', 'HAM Radio Base Station', 'Stockpiled Rations', 'Ambulance Bay'],
    evacuationRouteNotes: 'Use SH-17 Devikulam link road along bedrock ridge.',
    elevationM: 1710,
    status: 'OPEN'
  },
  {
    id: 'sz-4',
    name: 'District Sports Complex Emergency Shelter',
    locationName: 'Kalpetta Safe Ridge, Wayanad',
    region: 'Western Ghats',
    lat: 11.61,
    lng: 76.082,
    capacity: 1200,
    currentOccupancy: 310,
    contactPerson: 'Dr. Anoop Raj (NDRF Liaison)',
    contactNumber: '+91-94460-XXXXX',
    facilities: ['Full Mobile Surgical Hospital', 'NDRF Base Command', 'Helicopter Airdrop Zone', 'Heavy Earth Mover Yard'],
    evacuationRouteNotes: 'Accessible via NH-766 main artery.',
    elevationM: 860,
    status: 'OPEN'
  }
];

export const INITIAL_CITIZEN_REPORTS: CitizenReport[] = [
  {
    id: 'rep-101',
    reporterName: 'Arunachalam V.',
    reporterPhone: '+91-98421-XXXXX',
    reporterRole: 'CITIZEN',
    locationName: 'Nilgiris (Coonoor Ghat Hairpin 4)',
    lat: 11.355,
    lng: 76.797,
    incidentType: 'Ground crack',
    severity: 'HIGH',
    description: 'Observed a 15-meter longitudinal tension crack opening across the asphalt shoulder and tea estate retaining wall after continuous night rain.',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80',
    timestamp: new Date(Date.now() - 42 * 60 * 1000).toISOString(),
    status: 'VERIFIED',
    verifiedBy: 'Field Engineer Rajesh (PWD Ghats)',
    responseNotes: 'High-risk tension crack confirmed. Barricaded lane and diverted heavy trucks.',
    aiAssessment: {
      identifiedFeatures: ['Longitudinal tension crack', 'Retaining wall distress', 'Water seepage along crack margins'],
      aiSeverityScore: 78,
      recommendedVerificationUrgency: 'IMMEDIATE',
      aiNotes: 'Visual cues indicate active shear initiation. Immediate geotechnical pinning and drainage relief recommended.',
      isRealAI: false
    }
  },
  {
    id: 'rep-102',
    reporterName: 'Deepa Narayanan',
    reporterPhone: '+91-94433-XXXXX',
    reporterRole: 'FIRST_RESPONDER',
    locationName: 'Wayanad (Chooralmala Bridge Road)',
    lat: 11.559,
    lng: 76.134,
    incidentType: 'Water seepage',
    severity: 'CRITICAL',
    description: 'Brown turbid mud-water bubbling vigorously through hillside embankment base. Slurry discharge increasing rapidly.',
    imageUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=600&auto=format&fit=crop&q=80',
    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    status: 'PENDING',
    aiAssessment: {
      identifiedFeatures: ['Piezometric water outburst', 'Turbid sediment transport', 'Toe piping failure'],
      aiSeverityScore: 92,
      recommendedVerificationUrgency: 'IMMEDIATE',
      aiNotes: 'Severe indicator of internal erosion (piping). High imminent probability of retrogressive debris flow.',
      isRealAI: false
    }
  },
  {
    id: 'rep-103',
    reporterName: 'Suresh Raina',
    reporterPhone: '+91-97110-XXXXX',
    reporterRole: 'VOLUNTEER',
    locationName: 'Darjeeling (Paglajhora Sinking Zone)',
    lat: 27.043,
    lng: 88.267,
    incidentType: 'Rockfall',
    severity: 'MODERATE',
    description: 'Minor shale and quartzite rock fragments falling onto hillside roadway. Wire mesh net partially bulging.',
    timestamp: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
    status: 'RESPONDED',
    verifiedBy: 'Border Roads Task Force',
    responseNotes: 'Debris cleared from road shoulder, traffic regulated with single-lane passage.',
    aiAssessment: {
      identifiedFeatures: ['Talus detachment', 'Mesh bulge', 'Weathered rock joint failure'],
      aiSeverityScore: 54,
      recommendedVerificationUrgency: 'MEDIUM',
      aiNotes: 'Superficial rock loosening caused by rain lubricated joint planes.',
      isRealAI: false
    }
  }
];

export const INITIAL_ALERTS: EarlyWarningAlert[] = [
  {
    id: 'alt-1',
    locationId: 'loc-nilgiris',
    locationName: 'Nilgiris (Coonoor - Ooty Ghat)',
    region: 'Western Ghats',
    riskScore: 78,
    riskLevel: 'CRITICAL',
    triggerFactors: ['Rainfall 24h: 88mm', 'Soil Saturation: 78%', 'Ground displacement: 4.8mm', 'Slope: 38°'],
    timestamp: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    status: 'ACTIVE',
    recommendedAction: 'Mandatory evacuation of Coonoor hairpin slope settlements. Close Ghat road to heavy transport.',
    severity: 'EMERGENCY',
    broadcastChannels: ['SMS', 'SIREN', 'APP_PUSH', 'NDMA_CAP', 'DISTRICT_EOC'],
    issuedBy: 'Automated Early Warning Engine / District Disaster Mgmt Authority'
  },
  {
    id: 'alt-2',
    locationId: 'loc-wayanad',
    locationName: 'Wayanad (Meppadi - Chooralmala)',
    region: 'Western Ghats',
    riskScore: 89,
    riskLevel: 'CRITICAL',
    triggerFactors: ['Rainfall 24h: 112mm', 'Soil Saturation: 84%', 'Ground displacement: 6.2mm', 'Slope: 42°'],
    timestamp: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
    status: 'ACTIVE',
    recommendedAction: 'Immediate red alert evacuation. Mobilize NDRF Battalion 4 and SDRF search units to Kalpetta base.',
    severity: 'EMERGENCY',
    broadcastChannels: ['SMS', 'SIREN', 'APP_PUSH', 'NDMA_CAP', 'DISTRICT_EOC'],
    issuedBy: 'State Disaster Emergency Operations Centre'
  },
  {
    id: 'alt-3',
    locationId: 'loc-darjeeling',
    locationName: 'Darjeeling (Lebong - Paglajhora)',
    region: 'Eastern Himalayas',
    riskScore: 74,
    riskLevel: 'HIGH',
    triggerFactors: ['Rainfall 24h: 76mm', 'Soil Saturation: 74%', 'Slope: 39°'],
    timestamp: new Date(Date.now() - 75 * 60 * 1000).toISOString(),
    status: 'ACKNOWLEDGED',
    recommendedAction: 'Orange Warning. Road safety patrol deployed. Residents advised to prepare emergency go-bags.',
    severity: 'WARNING',
    broadcastChannels: ['SMS', 'APP_PUSH', 'DISTRICT_EOC'],
    issuedBy: 'Landslide Early Warning Cell',
    acknowledgedBy: 'Sub-Divisional Officer (Civil)'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Critical Landslide Warning Issued',
    message: 'Nilgiris (Coonoor - Ooty Ghat): Risk Score 78/100. Emergency evacuation protocol activated.',
    type: 'ALERT',
    timestamp: new Date(Date.now() - 34 * 60 * 1000).toISOString(),
    read: false,
    relatedLocationId: 'loc-nilgiris',
    severity: 'CRITICAL',
    linkTab: 'early-warning'
  },
  {
    id: 'notif-2',
    title: 'High Severity Citizen Report',
    message: 'New verified ground crack report at Coonoor Hairpin 4. Field verification completed.',
    type: 'REPORT',
    timestamp: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    read: false,
    severity: 'HIGH',
    linkTab: 'report-history'
  },
  {
    id: 'notif-3',
    title: 'Heavy Rainfall Threshold Exceeded',
    message: 'Wayanad telemetry stations logged 112mm rain in 24 hours. Soil moisture reached 84%.',
    type: 'WEATHER',
    timestamp: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    read: true,
    relatedLocationId: 'loc-wayanad',
    severity: 'CRITICAL',
    linkTab: 'risk-monitoring'
  },
  {
    id: 'notif-4',
    title: 'IoT Telemetry Health Check',
    message: 'All 8 slope sensor clusters in Western Ghats & Himalayas synchronized successfully.',
    type: 'SYSTEM',
    timestamp: new Date(Date.now() - 110 * 60 * 1000).toISOString(),
    read: true,
    linkTab: 'authority-dashboard'
  }
];

// Singleton in-memory state store
class LandslideStore {
  private locations: LocationZone[] = [...INITIAL_LOCATIONS];
  private safeZones: SafeZone[] = [...INITIAL_SAFE_ZONES];
  private citizenReports: CitizenReport[] = [...INITIAL_CITIZEN_REPORTS];
  private alerts: EarlyWarningAlert[] = [...INITIAL_ALERTS];
  private notifications: AppNotification[] = [...INITIAL_NOTIFICATIONS];

  // Simulation state
  private simulationActive: boolean = false;
  private simulationStep: number = 0;
  private simulationLocationBackup: LocationZone | null = null;

  constructor() {
    this.recalculateAllRisks();
  }

  public recalculateAllRisks() {
    this.locations = this.locations.map(loc => {
      const inputs: EnvironmentalInputs = {
        rainfall24h: loc.rainfall24h,
        rainfall7d: loc.rainfall7d,
        soilMoisture: loc.soilMoisture,
        temperature: loc.temperature,
        slopeAngle: loc.slopeAngle,
        elevation: loc.elevation,
        groundMovement: loc.groundDisplacementMm,
        historicalFrequency: loc.historicalFrequency
      };
      const res = calculateLandslideRisk(inputs);
      let alertStatus: LocationZone['alertStatus'] = 'NONE';
      if (res.riskLevel === 'CRITICAL') alertStatus = 'EMERGENCY';
      else if (res.riskLevel === 'HIGH') alertStatus = 'WARNING';
      else if (res.riskLevel === 'MODERATE') alertStatus = 'ADVISORY';

      return {
        ...loc,
        riskScore: res.riskScore,
        riskLevel: res.riskLevel,
        alertStatus,
        lastUpdated: new Date().toISOString()
      };
    });
  }

  public getLocations(): LocationZone[] {
    return this.locations;
  }

  public getLocationById(id: string): LocationZone | undefined {
    return this.locations.find(l => l.id === id);
  }

  public updateLocationData(id: string, updates: Partial<LocationZone>): LocationZone | null {
    const idx = this.locations.findIndex(l => l.id === id);
    if (idx === -1) return null;

    const current = this.locations[idx];
    const updated = { ...current, ...updates, lastUpdated: new Date().toISOString() };

    const inputs: EnvironmentalInputs = {
      rainfall24h: updated.rainfall24h,
      rainfall7d: updated.rainfall7d,
      soilMoisture: updated.soilMoisture,
      temperature: updated.temperature,
      slopeAngle: updated.slopeAngle,
      elevation: updated.elevation,
      groundMovement: updated.groundDisplacementMm,
      historicalFrequency: updated.historicalFrequency
    };

    const riskRes = calculateLandslideRisk(inputs);
    updated.riskScore = riskRes.riskScore;
    updated.riskLevel = riskRes.riskLevel;

    if (riskRes.riskLevel === 'CRITICAL') updated.alertStatus = 'EMERGENCY';
    else if (riskRes.riskLevel === 'HIGH') updated.alertStatus = 'WARNING';
    else if (riskRes.riskLevel === 'MODERATE') updated.alertStatus = 'ADVISORY';
    else updated.alertStatus = 'NONE';

    this.locations[idx] = updated;
    return updated;
  }

  public getSafeZones(): SafeZone[] {
    return this.safeZones;
  }

  public getCitizenReports(): CitizenReport[] {
    return this.citizenReports;
  }

  public addCitizenReport(report: CitizenReport): CitizenReport {
    this.citizenReports.unshift(report);

    // Auto-generate notification
    this.addNotification({
      id: `notif-${Date.now()}`,
      title: `New Citizen Report: ${report.incidentType}`,
      message: `${report.reporterName} reported ${report.incidentType} at ${report.locationName} (${report.severity} severity).`,
      type: 'REPORT',
      timestamp: new Date().toISOString(),
      read: false,
      severity: report.severity,
      linkTab: 'report-history'
    });

    return report;
  }

  public updateCitizenReport(id: string, updates: Partial<CitizenReport>): CitizenReport | null {
    const idx = this.citizenReports.findIndex(r => r.id === id);
    if (idx === -1) return null;
    this.citizenReports[idx] = { ...this.citizenReports[idx], ...updates };
    return this.citizenReports[idx];
  }

  public getAlerts(): EarlyWarningAlert[] {
    return this.alerts;
  }

  public addAlert(alert: EarlyWarningAlert): EarlyWarningAlert {
    this.alerts.unshift(alert);

    // Auto-generate notification
    this.addNotification({
      id: `notif-${Date.now()}`,
      title: `${alert.severity} Alert: ${alert.locationName}`,
      message: `${alert.riskLevel} Landslide Risk (${alert.riskScore}/100). ${alert.recommendedAction}`,
      type: 'ALERT',
      timestamp: new Date().toISOString(),
      read: false,
      relatedLocationId: alert.locationId,
      severity: alert.riskLevel,
      linkTab: 'early-warning'
    });

    return alert;
  }

  public updateAlert(id: string, updates: Partial<EarlyWarningAlert>): EarlyWarningAlert | null {
    const idx = this.alerts.findIndex(a => a.id === id);
    if (idx === -1) return null;
    this.alerts[idx] = { ...this.alerts[idx], ...updates };
    return this.alerts[idx];
  }

  public getNotifications(): AppNotification[] {
    return this.notifications;
  }

  public addNotification(notif: AppNotification): AppNotification {
    this.notifications.unshift(notif);
    if (this.notifications.length > 50) {
      this.notifications = this.notifications.slice(0, 50);
    }
    return notif;
  }

  public markNotificationRead(id: string): boolean {
    const notif = this.notifications.find(n => n.id === id);
    if (notif) {
      notif.read = true;
      return true;
    }
    return false;
  }

  public markAllNotificationsRead(): void {
    this.notifications.forEach(n => (n.read = true));
  }

  // --- EMERGENCY SIMULATION ENGINE ---

  public getSimulationStatus() {
    return {
      active: this.simulationActive,
      step: this.simulationStep,
      targetLocationId: 'loc-kodaikanal'
    };
  }

  public startSimulation() {
    const targetLoc = this.getLocationById('loc-kodaikanal');
    if (targetLoc && !this.simulationLocationBackup) {
      this.simulationLocationBackup = { ...targetLoc };
    }
    this.simulationActive = true;
    this.simulationStep = 1;

    // Step 1: Normal conditions (Low Risk)
    this.updateLocationData('loc-kodaikanal', {
      rainfall24h: 12,
      rainfall7d: 35,
      soilMoisture: 32,
      groundDisplacementMm: 0.3,
      vibrationHz: 0.2
    });

    this.addNotification({
      id: `notif-sim-${Date.now()}`,
      title: 'Simulation Started: Baseline Normal',
      message: 'Step 1/5: Kodaikanal baseline established. Normal dry/mild conditions. Risk score is LOW (18/100).',
      type: 'SIMULATION',
      timestamp: new Date().toISOString(),
      read: false,
      relatedLocationId: 'loc-kodaikanal',
      severity: 'LOW',
      linkTab: 'gis-map'
    });

    return {
      step: 1,
      stepName: 'Baseline Normal Conditions',
      location: this.getLocationById('loc-kodaikanal')!,
      log: 'Environmental baseline loaded: 12mm 24h rain, 32% soil moisture. Risk status: LOW.'
    };
  }

  public advanceSimulationStep(stepNumber?: number) {
    if (!this.simulationActive) {
      this.startSimulation();
    }

    const nextStep = stepNumber !== undefined ? stepNumber : (this.simulationStep % 5) + 1;
    this.simulationStep = nextStep;

    let updates: Partial<LocationZone> = {};
    let stepName = '';
    let logMessage = '';

    switch (nextStep) {
      case 1:
        stepName = 'Step 1: Normal Baseline Conditions';
        updates = {
          rainfall24h: 14,
          rainfall7d: 40,
          soilMoisture: 35,
          groundDisplacementMm: 0.4,
          vibrationHz: 0.3
        };
        logMessage = 'Step 1: Normal environmental state. Slope factor of safety > 2.0. Risk: LOW.';
        break;

      case 2:
        stepName = 'Step 2: Intense Monsoon Rainfall Trigger';
        updates = {
          rainfall24h: 65,
          rainfall7d: 145,
          soilMoisture: 58,
          groundDisplacementMm: 1.1,
          vibrationHz: 0.7
        };
        logMessage = 'Step 2: Heavy rainfall storm front arrives. Rainfall exceeds 65mm. Moisture reaches 58%. Risk transitions to MODERATE.';
        break;

      case 3:
        stepName = 'Step 3: Soil Saturation & Pore-Water Spike';
        updates = {
          rainfall24h: 110,
          rainfall7d: 280,
          soilMoisture: 82,
          groundDisplacementMm: 3.2,
          vibrationHz: 1.6
        };
        logMessage = 'Step 3: Critical soil saturation (82%) reached. Pore pressure undermines internal friction. Risk escalates to HIGH (Orange Warning).';
        // Auto issue warning alert
        this.addAlert({
          id: `alt-sim-${Date.now()}`,
          locationId: 'loc-kodaikanal',
          locationName: 'Kodaikanal (Ghat Road Sector 4)',
          region: 'Palani Hills',
          riskScore: 72,
          riskLevel: 'HIGH',
          triggerFactors: ['Rainfall 24h: 110mm', 'Soil Saturation: 82%', 'Pore-water pressure spike'],
          timestamp: new Date().toISOString(),
          status: 'ACTIVE',
          recommendedAction: 'Orange Warning issued. Restrict ghat traffic and prepare Devikulam shelter.',
          severity: 'WARNING',
          broadcastChannels: ['SMS', 'APP_PUSH', 'DISTRICT_EOC'],
          issuedBy: 'Simulation Early Warning Engine'
        });
        break;

      case 4:
        stepName = 'Step 4: Kinematic Ground Displacement & Extensometer Creep';
        updates = {
          rainfall24h: 155,
          rainfall7d: 390,
          soilMoisture: 91,
          groundDisplacementMm: 8.4,
          vibrationHz: 4.2
        };
        logMessage = 'Step 4: Active shear failure plane movement detected (8.4mm displacement). Risk surges to CRITICAL (93/100).';
        // Auto issue emergency alert
        this.addAlert({
          id: `alt-sim-crit-${Date.now()}`,
          locationId: 'loc-kodaikanal',
          locationName: 'Kodaikanal (Ghat Road Sector 4)',
          region: 'Palani Hills',
          riskScore: 93,
          riskLevel: 'CRITICAL',
          triggerFactors: ['Rainfall 24h: 155mm', 'Soil Saturation: 91%', 'Ground Movement: 8.4mm', 'High Vibration: 4.2Hz'],
          timestamp: new Date().toISOString(),
          status: 'ACTIVE',
          recommendedAction: 'EMERGENCY RED ALERT. Immediate mandatory evacuation of toe slopes and ghat sector.',
          severity: 'EMERGENCY',
          broadcastChannels: ['SMS', 'SIREN', 'APP_PUSH', 'NDMA_CAP', 'DISTRICT_EOC'],
          issuedBy: 'LandslideGuard Disaster Response Command'
        });
        break;

      case 5:
        stepName = 'Step 5: Coordinated Disaster Response & Evacuation Complete';
        updates = {
          rainfall24h: 140,
          rainfall7d: 410,
          soilMoisture: 88,
          groundDisplacementMm: 9.1,
          vibrationHz: 3.8
        };
        logMessage = 'Step 5: Full workflow completed. Citizens safely routed to Safe Zones, NDRF deployed, and sirens triggered.';
        break;
    }

    const updatedLoc = this.updateLocationData('loc-kodaikanal', updates)!;

    this.addNotification({
      id: `notif-sim-${Date.now()}`,
      title: `Simulation: ${stepName}`,
      message: `${logMessage} (Current Score: ${updatedLoc.riskScore}/100)`,
      type: 'SIMULATION',
      timestamp: new Date().toISOString(),
      read: false,
      relatedLocationId: 'loc-kodaikanal',
      severity: updatedLoc.riskLevel,
      linkTab: 'gis-map'
    });

    return {
      step: nextStep,
      stepName,
      location: updatedLoc,
      log: logMessage
    };
  }

  public resetSimulation() {
    this.simulationActive = false;
    this.simulationStep = 0;

    if (this.simulationLocationBackup) {
      this.updateLocationData('loc-kodaikanal', this.simulationLocationBackup);
      this.simulationLocationBackup = null;
    } else {
      // restore default kodaikanal
      const defaultKodai = INITIAL_LOCATIONS.find(l => l.id === 'loc-kodaikanal');
      if (defaultKodai) {
        this.updateLocationData('loc-kodaikanal', defaultKodai);
      }
    }

    // Clean simulation alerts
    this.alerts = this.alerts.filter(a => !a.id.startsWith('alt-sim'));

    this.addNotification({
      id: `notif-sim-rst-${Date.now()}`,
      title: 'Simulation Reset',
      message: 'Environmental telemetry reverted to baseline monitoring state.',
      type: 'SYSTEM',
      timestamp: new Date().toISOString(),
      read: true,
      linkTab: 'risk-monitoring'
    });

    return {
      active: false,
      step: 0,
      location: this.getLocationById('loc-kodaikanal')!
    };
  }
}

export const store = new LandslideStore();
