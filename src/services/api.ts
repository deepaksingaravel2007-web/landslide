import {
  AppNotification,
  CitizenReport,
  EarlyWarningAlert,
  EnvironmentalInputs,
  LocationZone,
  RiskCalculationResult,
  RiskWeightConfig,
  SafeZone
} from '../types';

const API_BASE = '/api';

export async function fetchLocations(): Promise<LocationZone[]> {
  const res = await fetch(`${API_BASE}/locations`);
  if (!res.ok) throw new Error('Failed to fetch locations');
  const json = await res.json();
  return json.data;
}

export async function fetchLocationById(id: string): Promise<LocationZone> {
  const res = await fetch(`${API_BASE}/locations/${id}`);
  if (!res.ok) throw new Error('Failed to fetch location details');
  const json = await res.json();
  return json.data;
}

export async function fetchRiskOverview(): Promise<any> {
  const res = await fetch(`${API_BASE}/risk`);
  if (!res.ok) throw new Error('Failed to fetch risk overview');
  const json = await res.json();
  return json.data;
}

export async function predictLandslideRisk(
  inputs: EnvironmentalInputs,
  locationName: string = 'Custom Zone',
  includeAIExplanation: boolean = true
): Promise<RiskCalculationResult & { aiExplanation?: any }> {
  const res = await fetch(`${API_BASE}/predict-risk`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...inputs, locationName, includeAIExplanation })
  });
  if (!res.ok) throw new Error('Failed to calculate landslide risk');
  const json = await res.json();
  return json.data;
}

export async function fetchEnvironmentalData(): Promise<any[]> {
  const res = await fetch(`${API_BASE}/environmental-data`);
  if (!res.ok) throw new Error('Failed to fetch environmental data');
  const json = await res.json();
  return json.data;
}

export async function fetchAlerts(): Promise<EarlyWarningAlert[]> {
  const res = await fetch(`${API_BASE}/alerts`);
  if (!res.ok) throw new Error('Failed to fetch alerts');
  const json = await res.json();
  return json.data;
}

export async function createAlert(alertData: Partial<EarlyWarningAlert>): Promise<EarlyWarningAlert> {
  const res = await fetch(`${API_BASE}/alerts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(alertData)
  });
  if (!res.ok) throw new Error('Failed to create alert');
  const json = await res.json();
  return json.data;
}

export async function updateAlertStatus(
  id: string,
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED',
  acknowledgedBy?: string
): Promise<EarlyWarningAlert> {
  const res = await fetch(`${API_BASE}/alerts/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, acknowledgedBy })
  });
  if (!res.ok) throw new Error('Failed to update alert');
  const json = await res.json();
  return json.data;
}

export async function fetchCitizenReports(): Promise<CitizenReport[]> {
  const res = await fetch(`${API_BASE}/reports`);
  if (!res.ok) throw new Error('Failed to fetch reports');
  const json = await res.json();
  return json.data;
}

export async function submitCitizenReport(reportData: Partial<CitizenReport>): Promise<CitizenReport> {
  const res = await fetch(`${API_BASE}/reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(reportData)
  });
  if (!res.ok) throw new Error('Failed to submit citizen report');
  const json = await res.json();
  return json.data;
}

export async function updateReportStatus(
  id: string,
  status: 'PENDING' | 'VERIFIED' | 'RESPONDED' | 'REJECTED',
  verifiedBy?: string,
  responseNotes?: string
): Promise<CitizenReport> {
  const res = await fetch(`${API_BASE}/reports/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, verifiedBy, responseNotes })
  });
  if (!res.ok) throw new Error('Failed to update report status');
  const json = await res.json();
  return json.data;
}

export async function fetchNotifications(): Promise<{ notifications: AppNotification[]; unreadCount: number }> {
  const res = await fetch(`${API_BASE}/notifications`);
  if (!res.ok) throw new Error('Failed to fetch notifications');
  const json = await res.json();
  return { notifications: json.data, unreadCount: json.unreadCount };
}

export async function markNotificationAsRead(id: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/notifications/${id}/read`, { method: 'PATCH' });
  return res.ok;
}

export async function markAllNotificationsAsRead(): Promise<boolean> {
  const res = await fetch(`${API_BASE}/notifications/mark-all-read`, { method: 'POST' });
  return res.ok;
}

export async function fetchSafeZones(): Promise<SafeZone[]> {
  const res = await fetch(`${API_BASE}/safe-zones`);
  if (!res.ok) throw new Error('Failed to fetch safe zones');
  const json = await res.json();
  return json.data;
}

export async function analyzeImageWithAI(payload: {
  incidentType: string;
  description: string;
  locationName: string;
  severity: string;
  base64Image: string;
}): Promise<any> {
  const res = await fetch(`${API_BASE}/ai/analyze-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to analyze image with AI');
  const json = await res.json();
  return json.data;
}

export async function startEmergencySimulation(): Promise<any> {
  const res = await fetch(`${API_BASE}/simulation/start`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to start simulation');
  const json = await res.json();
  return json.data;
}

export async function advanceSimulation(stepNumber?: number): Promise<any> {
  const res = await fetch(`${API_BASE}/simulation/step`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stepNumber })
  });
  if (!res.ok) throw new Error('Failed to advance simulation step');
  const json = await res.json();
  return json.data;
}

export async function resetEmergencySimulation(): Promise<any> {
  const res = await fetch(`${API_BASE}/simulation/reset`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to reset simulation');
  const json = await res.json();
  return json.data;
}

export async function fetchSystemConfig(): Promise<any> {
  const res = await fetch(`${API_BASE}/system/config`);
  if (!res.ok) throw new Error('Failed to fetch system config');
  const json = await res.json();
  return json.data;
}

export async function updateSystemWeights(weights: Partial<RiskWeightConfig>): Promise<RiskWeightConfig> {
  const res = await fetch(`${API_BASE}/system/config`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ weights })
  });
  if (!res.ok) throw new Error('Failed to update system weights');
  const json = await res.json();
  return json.data.weights;
}

export async function resetSystemWeights(): Promise<RiskWeightConfig> {
  const res = await fetch(`${API_BASE}/system/config/reset-weights`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to reset weights');
  const json = await res.json();
  return json.data.weights;
}

export async function fetchSystemHealth(): Promise<any> {
  const res = await fetch(`${API_BASE}/system/health`);
  if (!res.ok) throw new Error('Failed to fetch system health');
  return res.json();
}
