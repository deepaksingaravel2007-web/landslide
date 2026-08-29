import { Request, Response, Router } from 'express';
import { EnvironmentalInputs } from '../src/types';
import { analyzeCitizenReportWithAI, explainRiskWithAI } from './geminiService';
import { calculateLandslideRisk, getRiskWeights, resetRiskWeights, updateRiskWeights } from './riskEngine';
import { store } from './store';

export const apiRouter = Router();

// 1. Locations
apiRouter.get('/locations', (req: Request, res: Response) => {
  try {
    const locations = store.getLocations();
    res.json({
      success: true,
      data: locations,
      total: locations.length,
      demoMode: true,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.get('/locations/:id', (req: Request, res: Response) => {
  const loc = store.getLocationById(req.params.id);
  if (!loc) {
    return res.status(404).json({ success: false, error: 'Location not found' });
  }
  res.json({ success: true, data: loc });
});

// 2. Risk Overview
apiRouter.get('/risk', (req: Request, res: Response) => {
  try {
    const locations = store.getLocations();
    const riskBreakdown = {
      LOW: locations.filter(l => l.riskLevel === 'LOW').length,
      MODERATE: locations.filter(l => l.riskLevel === 'MODERATE').length,
      HIGH: locations.filter(l => l.riskLevel === 'HIGH').length,
      CRITICAL: locations.filter(l => l.riskLevel === 'CRITICAL').length
    };
    const averageScore = Math.round(
      locations.reduce((acc, curr) => acc + curr.riskScore, 0) / locations.length
    );

    res.json({
      success: true,
      data: {
        totalMonitoredZones: locations.length,
        averageScore,
        riskBreakdown,
        highRiskLocations: locations.filter(l => l.riskLevel === 'HIGH' || l.riskLevel === 'CRITICAL'),
        lastUpdated: new Date().toISOString()
      }
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 3. Predict Risk (Deterministic Mathematical Engine + AI Assessment)
apiRouter.post('/predict-risk', async (req: Request, res: Response) => {
  try {
    const {
      rainfall24h = 0,
      rainfall7d = 0,
      soilMoisture = 0,
      temperature = 20,
      slopeAngle = 25,
      elevation = 1000,
      groundMovement = 0,
      historicalFrequency = 5,
      locationName = 'Custom Analysis Zone',
      includeAIExplanation = true
    } = req.body;

    const inputs: EnvironmentalInputs = {
      rainfall24h: Number(rainfall24h),
      rainfall7d: Number(rainfall7d),
      soilMoisture: Number(soilMoisture),
      temperature: Number(temperature),
      slopeAngle: Number(slopeAngle),
      elevation: Number(elevation),
      groundMovement: Number(groundMovement),
      historicalFrequency: Number(historicalFrequency)
    };

    // Calculate deterministic score
    const calculation = calculateLandslideRisk(inputs);

    // AI explanation if requested
    let aiExplanation = null;
    if (includeAIExplanation) {
      aiExplanation = await explainRiskWithAI(locationName, calculation);
    }

    res.json({
      success: true,
      data: {
        ...calculation,
        locationName,
        aiExplanation,
        isDemoEngine: true
      }
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Failed to compute landslide risk' });
  }
});

// 4. Environmental Data Feeds
apiRouter.get('/environmental-data', (req: Request, res: Response) => {
  const locations = store.getLocations();
  const summary = locations.map(l => ({
    locationId: l.id,
    locationName: l.name,
    rainfall24h: l.rainfall24h,
    rainfall7d: l.rainfall7d,
    soilMoisture: l.soilMoisture,
    temperature: l.temperature,
    groundDisplacementMm: l.groundDisplacementMm,
    vibrationHz: l.vibrationHz,
    slopeAngle: l.slopeAngle,
    elevation: l.elevation,
    lastTelemetrySync: l.lastUpdated,
    source: 'Simulated IoT Geophone & Piezometer Array'
  }));

  res.json({
    success: true,
    data: summary,
    demoMode: true,
    telemetryProtocol: 'MQTT / LoRaWAN v1.3 simulated'
  });
});

// 5. Alerts
apiRouter.get('/alerts', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: store.getAlerts()
  });
});

apiRouter.post('/alerts', (req: Request, res: Response) => {
  try {
    const {
      locationId,
      locationName,
      region = 'Western Ghats',
      riskScore = 80,
      riskLevel = 'CRITICAL',
      triggerFactors = ['Manual Alert Dispatch'],
      recommendedAction = 'Evacuation Advisory in effect.',
      severity = 'EMERGENCY',
      broadcastChannels = ['SMS', 'APP_PUSH'],
      issuedBy = 'Disaster Management Officer'
    } = req.body;

    const newAlert = store.addAlert({
      id: `alt-${Date.now()}`,
      locationId: locationId || 'loc-custom',
      locationName: locationName || 'Monitored Sector',
      region,
      riskScore: Number(riskScore),
      riskLevel,
      triggerFactors,
      timestamp: new Date().toISOString(),
      status: 'ACTIVE',
      recommendedAction,
      severity,
      broadcastChannels,
      issuedBy
    });

    res.status(201).json({ success: true, data: newAlert });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

apiRouter.patch('/alerts/:id', (req: Request, res: Response) => {
  const { status, acknowledgedBy, resolvedNotes } = req.body;
  const updates: any = {};
  if (status) updates.status = status;
  if (acknowledgedBy) updates.acknowledgedBy = acknowledgedBy;
  if (status === 'RESOLVED') updates.resolvedAt = new Date().toISOString();

  const updated = store.updateAlert(req.params.id, updates);
  if (!updated) {
    return res.status(404).json({ success: false, error: 'Alert not found' });
  }
  res.json({ success: true, data: updated });
});

// 6. Citizen Reports
apiRouter.get('/reports', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: store.getCitizenReports()
  });
});

apiRouter.post('/reports', async (req: Request, res: Response) => {
  try {
    const {
      reporterName = 'Anonymous Citizen',
      reporterPhone = '',
      reporterRole = 'CITIZEN',
      locationName = 'Monitored Hillside',
      lat = 11.353,
      lng = 76.795,
      incidentType = 'Ground crack',
      severity = 'HIGH',
      description = '',
      imageUrl = ''
    } = req.body;

    // Run AI preliminary vision/report assessment
    let aiAssessment = null;
    try {
      aiAssessment = await analyzeCitizenReportWithAI(
        incidentType,
        description,
        locationName,
        severity,
        imageUrl
      );
    } catch (e) {
      console.warn('AI analysis error in report submission:', e);
    }

    const newReport = store.addCitizenReport({
      id: `rep-${Date.now().toString().slice(-6)}`,
      reporterName,
      reporterPhone,
      reporterRole,
      locationName,
      lat: Number(lat),
      lng: Number(lng),
      incidentType,
      severity,
      description,
      imageUrl: imageUrl || undefined,
      timestamp: new Date().toISOString(),
      status: 'PENDING',
      aiAssessment: aiAssessment || undefined
    });

    res.status(201).json({ success: true, data: newReport });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

apiRouter.patch('/reports/:id', (req: Request, res: Response) => {
  const { status, verifiedBy, responseNotes } = req.body;
  const updates: any = {};
  if (status) updates.status = status;
  if (verifiedBy) updates.verifiedBy = verifiedBy;
  if (responseNotes) updates.responseNotes = responseNotes;

  const updated = store.updateCitizenReport(req.params.id, updates);
  if (!updated) {
    return res.status(404).json({ success: false, error: 'Report not found' });
  }
  res.json({ success: true, data: updated });
});

// 7. Notifications
apiRouter.get('/notifications', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: store.getNotifications(),
    unreadCount: store.getNotifications().filter(n => !n.read).length
  });
});

apiRouter.patch('/notifications/:id/read', (req: Request, res: Response) => {
  const ok = store.markNotificationRead(req.params.id);
  res.json({ success: ok });
});

apiRouter.post('/notifications/mark-all-read', (req: Request, res: Response) => {
  store.markAllNotificationsRead();
  res.json({ success: true });
});

// 8. Safe Zones
apiRouter.get('/safe-zones', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: store.getSafeZones()
  });
});

// 9. AI Analysis endpoints
apiRouter.post('/ai/analyze', async (req: Request, res: Response) => {
  try {
    const { locationName, riskData } = req.body;
    if (!riskData) {
      return res.status(400).json({ success: false, error: 'Missing riskData in payload' });
    }
    const result = await explainRiskWithAI(locationName || 'Monitored Sector', riskData);
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

apiRouter.post('/ai/analyze-image', async (req: Request, res: Response) => {
  try {
    const { incidentType, description, locationName, severity, base64Image } = req.body;
    const result = await analyzeCitizenReportWithAI(
      incidentType || 'Slope crack',
      description || '',
      locationName || 'Monitored Sector',
      severity || 'HIGH',
      base64Image
    );
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 10. Emergency Simulation Endpoints
apiRouter.get('/simulation/status', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: store.getSimulationStatus()
  });
});

apiRouter.post('/simulation/start', (req: Request, res: Response) => {
  const result = store.startSimulation();
  res.json({ success: true, data: result });
});

apiRouter.post('/simulation/step', (req: Request, res: Response) => {
  const { stepNumber } = req.body;
  const result = store.advanceSimulationStep(stepNumber ? Number(stepNumber) : undefined);
  res.json({ success: true, data: result });
});

apiRouter.post('/simulation/reset', (req: Request, res: Response) => {
  const result = store.resetSimulation();
  res.json({ success: true, data: result });
});

// 11. System Configuration & Configurable Weights
apiRouter.get('/system/config', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      weights: getRiskWeights(),
      geminiConnected: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
      demoMode: true,
      iotPollingIntervalSec: 15,
      version: '1.0.0-SIH2026',
      platform: 'LandslideGuard AI Early Warning System'
    }
  });
});

apiRouter.put('/system/config', (req: Request, res: Response) => {
  try {
    const { weights } = req.body;
    if (weights) {
      const updated = updateRiskWeights(weights);
      store.recalculateAllRisks();
      return res.json({ success: true, data: { weights: updated } });
    }
    res.json({ success: true, data: { weights: getRiskWeights() } });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

apiRouter.post('/system/config/reset-weights', (req: Request, res: Response) => {
  const reset = resetRiskWeights();
  store.recalculateAllRisks();
  res.json({ success: true, data: { weights: reset } });
});

apiRouter.get('/system/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    geminiStatus: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') ? 'ACTIVE' : 'FALLBACK_MODE',
    database: 'IN_MEMORY_DEMO_STORE',
    activeSensors: 8,
    activeAlerts: store.getAlerts().filter(a => a.status === 'ACTIVE').length
  });
});
