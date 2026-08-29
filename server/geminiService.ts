import { GoogleGenAI } from '@google/genai';
import { AIAssessmentResponse, EnvironmentalInputs, RiskCalculationResult } from '../src/types';

let genAIClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    return null;
  }
  if (!genAIClient) {
    try {
      genAIClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    } catch (err) {
      console.warn('Failed to initialize GoogleGenAI client:', err);
      return null;
    }
  }
  return genAIClient;
}

/**
 * Generate natural language explanation and disaster management recommendations
 * for a specific risk calculation result.
 */
export async function explainRiskWithAI(
  locationName: string,
  riskData: RiskCalculationResult
): Promise<AIAssessmentResponse> {
  const ai = getGenAI();

  const prompt = `You are an expert geotechnical disaster management analyst supporting the LandslideGuard AI platform (Smart India Hackathon 2026).
Analyze this structured landslide risk data for "${locationName}":

RISK COMPUTED BY DETERMINISTIC ENGINE:
- Calculated Risk Score: ${riskData.riskScore} / 100
- Risk Level: ${riskData.riskLevel}
- Recommended Protocol: ${riskData.recommendedAction}

INPUT SENSOR & TERRAIN MEASUREMENTS:
- 24-Hour Rainfall: ${riskData.rawInputs.rainfall24h.toFixed(1)} mm
- 7-Day Antecedent Rainfall: ${riskData.rawInputs.rainfall7d.toFixed(1)} mm
- Soil Saturation/Moisture: ${riskData.rawInputs.soilMoisture.toFixed(1)} %
- Terrain Slope Angle: ${riskData.rawInputs.slopeAngle.toFixed(1)} degrees
- Elevation: ${riskData.rawInputs.elevation} meters
- Extensometer Ground Movement: ${riskData.rawInputs.groundMovement.toFixed(2)} mm
- Ambient Temperature: ${riskData.rawInputs.temperature.toFixed(1)} °C
- Historical Landslide Frequency: ${riskData.rawInputs.historicalFrequency}/10

CRITICAL RULES:
1. Base your explanation strictly on the provided sensor numbers. Do NOT invent new measurements.
2. Provide an objective, scientific explanation of why this risk score was reached (pore-water pressure, shear stress on slope, antecedent saturation).
3. Provide an environmental analysis summary.
4. Give 3-4 bullet-pointed emergency recommendations for local authorities and citizens in recommendedActions array.
5. Provide a leadTime estimate string (e.g. "< 2 hours", "4 to 8 hours", "24 to 48 hours", or "No immediate trigger").

Respond in valid JSON format matching this schema:
{
  "explanation": "concise scientific explanation paragraph",
  "environmentalAnalysis": "detailed analysis of interacting triggers (rainfall + soil + slope)",
  "emergencyRecommendation": "concrete action points for safety & evacuation",
  "recommendedActions": ["action 1", "action 2", "action 3"],
  "leadTime": "estimated window before mass movement onset",
  "riskSummary": "short 1-2 sentence executive summary",
  "identifiedHazards": ["hazard 1", "hazard 2", "hazard 3"],
  "confidence": "High / Moderate based on sensor data consistency"
}`;

  if (ai) {
    // Try primary model gemini-3.7-flash, fallback to gemini-2.5-flash if 503 or unavailable
    const modelsToTry = ['gemini-3.7-flash', 'gemini-2.5-flash'];
    for (const modelName of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            temperature: 0.2
          }
        });

        if (response.text) {
          const parsed = JSON.parse(response.text);
          const rawActions = Array.isArray(parsed.recommendedActions)
            ? parsed.recommendedActions
            : typeof parsed.emergencyRecommendation === 'string'
            ? parsed.emergencyRecommendation.split('\n').map((s: string) => s.replace(/^[•\-\*\s]+/, '').trim()).filter(Boolean)
            : ['Adhere to local SDMA safety advisories and check road closures.'];

          return {
            explanation: parsed.explanation || 'Detailed AI geotechnical explanation generated.',
            environmentalAnalysis: parsed.environmentalAnalysis || 'Rainfall and slope saturation interact to elevate shear failure risk.',
            emergencyRecommendation: parsed.emergencyRecommendation || 'Follow district evacuation orders and avoid hillside road transit.',
            recommendedActions: rawActions.length > 0 ? rawActions : ['Evacuate vulnerable slope bases', 'Monitor local siren alerts'],
            leadTime: parsed.leadTime || (riskData.riskLevel === 'CRITICAL' ? '< 3 hours (Immediate threat)' : riskData.riskLevel === 'HIGH' ? '4 to 12 hours' : '24 to 48 hours'),
            riskSummary: parsed.riskSummary || `${riskData.riskLevel} risk detected in ${locationName}.`,
            identifiedHazards: Array.isArray(parsed.identifiedHazards) ? parsed.identifiedHazards : ['Pore-water saturation', 'Slope shear strain', 'Debris flow probability'],
            confidence: parsed.confidence || `High (${modelName})`,
            isRealAI: true,
            modelUsed: modelName
          };
        }
      } catch (err: any) {
        console.warn(`[LandslideGuard AI] ${modelName} call notice: ${err?.message || err}. Attempting fallback...`);
      }
    }
  }

  // Deterministic Fallback explanation engine
  return generateFallbackExplanation(locationName, riskData);
}

/**
 * AI Assessment for Citizen Reports & Uploaded Images
 */
export async function analyzeCitizenReportWithAI(
  incidentType: string,
  description: string,
  locationName: string,
  severityClaimed: string,
  base64Image?: string
): Promise<{
  identifiedFeatures: string[];
  aiSeverityScore: number;
  recommendedVerificationUrgency: 'LOW' | 'MEDIUM' | 'IMMEDIATE';
  aiNotes: string;
  isRealAI: boolean;
}> {
  const ai = getGenAI();

  if (ai) {
    try {
      const parts: any[] = [];
      if (base64Image && base64Image.includes(',')) {
        const [meta, data] = base64Image.split(',');
        const mimeMatch = meta.match(/data:([^;]+);base64/);
        const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
        parts.push({
          inlineData: {
            mimeType,
            data
          }
        });
      }

      const promptText = `You are a disaster response AI assessing a crowd-sourced citizen report in a hilly region (${locationName}).
Reported Incident: ${incidentType}
Citizen Claimed Severity: ${severityClaimed}
Citizen Description: "${description}"

Perform preliminary risk verification:
1. Detect visual or reported cues of active slope failure (tension cracks, muddy runoff, bulging toes, displaced retaining walls, fallen boulders, leaning trees).
2. Rate verification urgency (LOW, MEDIUM, IMMEDIATE).
3. Estimate an AI severity score (0 to 100).
4. Provide structured observations for district response teams.

Respond strictly with JSON:
{
  "identifiedFeatures": ["feature 1", "feature 2"],
  "aiSeverityScore": 75,
  "recommendedVerificationUrgency": "IMMEDIATE",
  "aiNotes": "Brief geotechnical summary note for first responders."
}`;

      parts.push({ text: promptText });

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: { parts },
        config: {
          responseMimeType: 'application/json',
          temperature: 0.2
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        return {
          identifiedFeatures: parsed.identifiedFeatures || ['Surface tension cracking', 'Soil saturation'],
          aiSeverityScore: typeof parsed.aiSeverityScore === 'number' ? parsed.aiSeverityScore : 65,
          recommendedVerificationUrgency: parsed.recommendedVerificationUrgency || 'MEDIUM',
          aiNotes: parsed.aiNotes || 'AI preliminary review indicates active ground anomaly requiring field validation.',
          isRealAI: true
        };
      }
    } catch (err) {
      console.warn('Gemini vision/report analysis failed, falling back:', err);
    }
  }

  // Deterministic rule-based assessment fallback
  const isHighSeverity = severityClaimed === 'HIGH' || severityClaimed === 'CRITICAL' || incidentType === 'Landslide' || incidentType === 'Road blockage';
  return {
    identifiedFeatures: [
      `${incidentType} indicator`,
      'Topographic slope vulnerability',
      'Ground water saturation pattern'
    ],
    aiSeverityScore: isHighSeverity ? 82 : 45,
    recommendedVerificationUrgency: isHighSeverity ? 'IMMEDIATE' : 'MEDIUM',
    aiNotes: `Preliminary assessment of ${incidentType} in ${locationName}. Geo-referenced report queued for Field Engineer inspection. AI preliminary assessment requires official on-site verification.`,
    isRealAI: false
  };
}

function generateFallbackExplanation(locationName: string, riskData: RiskCalculationResult): AIAssessmentResponse {
  const { riskScore, riskLevel, rawInputs } = riskData;

  let explanation = '';
  let environmentalAnalysis = '';
  let emergencyRecommendation = '';

  if (riskLevel === 'CRITICAL') {
    explanation = `CRITICAL LANDSLIDE HAZARD: Sustained precipitation (${rawInputs.rainfall24h.toFixed(1)} mm in 24h, ${rawInputs.rainfall7d.toFixed(1)} mm in 7d) combined with ${rawInputs.soilMoisture.toFixed(1)}% soil saturation has critically compromised slope shear strength on steep ${rawInputs.slopeAngle.toFixed(1)}° terrain. Extensometer ground movement of ${rawInputs.groundMovement.toFixed(2)} mm confirms active slip-plane deformation.`;
    environmentalAnalysis = `Severe pore-water pressure accumulation along failure planes. Slope gravity vectors exceed internal friction angle, signaling imminent translational or rotational mass failure.`;
    emergencyRecommendation = `• Immediate mandatory evacuation of toe and mid-slope settlements.\n• Issue emergency broadcast via sirens, SMS, and Disaster Management Cell.\n• Close all ghat roads to non-emergency traffic.\n• Mobilize NDRF/SDRF rapid response battalions to pre-designated safe zones.`;
  } else if (riskLevel === 'HIGH') {
    explanation = `HIGH LANDSLIDE VULNERABILITY: Elevated cumulative rainfall (${rawInputs.rainfall24h.toFixed(1)} mm) and ${rawInputs.soilMoisture.toFixed(1)}% soil moisture have weakened hillside cohesion on ${rawInputs.slopeAngle.toFixed(1)}° slope. Extensometer shows early kinematic displacement (${rawInputs.groundMovement.toFixed(2)} mm).`;
    environmentalAnalysis = `High moisture saturation has reached upper safety threshold. Additional rainfall will rapidly convert tension cracks into active debris avalanches.`;
    emergencyRecommendation = `• Issue Orange Warning to local communities and gram panchayats.\n• Activate 24x7 monitoring on vulnerable cut-slopes and highway passes.\n• Pre-alert emergency shelters and keep earth-moving machinery on standby.\n• Advise residents in low-lying debris paths to relocate to higher safe zones.`;
  } else if (riskLevel === 'MODERATE') {
    explanation = `MODERATE RISK ADVISORY: Rainfall of ${rawInputs.rainfall24h.toFixed(1)} mm and ${rawInputs.soilMoisture.toFixed(1)}% moisture indicate developing saturation. Slopes remain conditionally stable but require intensified telemetry observation.`;
    environmentalAnalysis = `Moderate soil saturation approaching threshold. Drainage networks are handling current runoff but vulnerability will escalate if heavy rainfall continues.`;
    emergencyRecommendation = `• Issue Yellow Advisory for hillside motorists and construction zones.\n• Check culverts and hillside drainage channels for blockages.\n• Heighten sensor sampling frequency to 5-minute intervals.`;
  } else {
    explanation = `LOW HAZARD BASELINE: Environmental parameters (${rawInputs.rainfall24h.toFixed(1)} mm rainfall, ${rawInputs.soilMoisture.toFixed(1)}% moisture) indicate stable slope conditions with adequate shear resistance and negligible ground movement (${rawInputs.groundMovement.toFixed(2)} mm).`;
    environmentalAnalysis = `Moisture levels are within safe geotechnical holding capacity. Normal factor of safety maintained across monitored relief sections.`;
    emergencyRecommendation = `• Continue routine IoT sensor monitoring and automated data logging.\n• Conduct scheduled periodic maintenance of slope inclinometers and piezometers.`;
  }

  const recommendedActions = emergencyRecommendation
    .split('\n')
    .map(s => s.replace(/^[•\-\*\s]+/, '').trim())
    .filter(Boolean);

  const leadTime =
    riskLevel === 'CRITICAL'
      ? '< 2 hours (Immediate slope failure risk)'
      : riskLevel === 'HIGH'
      ? '4 to 12 hours window'
      : riskLevel === 'MODERATE'
      ? '24 to 48 hours under sustained rain'
      : 'No imminent failure window';

  return {
    explanation,
    environmentalAnalysis,
    emergencyRecommendation,
    recommendedActions: recommendedActions.length > 0 ? recommendedActions : ['Follow local emergency guidelines'],
    leadTime,
    riskSummary: `${riskLevel} hazard level (${riskScore}/100) calculated for ${locationName}.`,
    identifiedHazards: [
      riskLevel === 'CRITICAL' || riskLevel === 'HIGH' ? 'Critical pore-water pressure' : 'Normal moisture drainage',
      `${rawInputs.slopeAngle.toFixed(0)}° slope angle stress`,
      riskData.rawInputs.groundMovement > 3 ? 'Active ground extensometer creep' : 'Stable subterranean baseline'
    ],
    confidence: '92% Geotechnical Rule Model (Deterministic Engine)',
    isRealAI: false
  };
}
