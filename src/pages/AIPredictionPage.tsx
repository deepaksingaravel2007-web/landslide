import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bot,
  Brain,
  CheckCircle,
  CloudRain,
  Compass,
  Cpu,
  Droplets,
  HelpCircle,
  Info,
  Layers,
  MapPin,
  Mountain,
  RefreshCcw,
  Shield,
  ShieldAlert,
  Sparkles,
  Thermometer,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { predictLandslideRisk } from '../services/api';
import { EnvironmentalInputs, RiskCalculationResult } from '../types';
import { RiskBadge } from '../components/RiskBadge';

export const AIPredictionPage: React.FC = () => {
  const { selectedLocation, locations } = useApp();

  const [locationName, setLocationName] = useState(
    selectedLocation ? selectedLocation.name : 'Nilgiris Upper Ridge'
  );

  const [inputs, setInputs] = useState<EnvironmentalInputs>({
    rainfall24h: selectedLocation ? selectedLocation.rainfall24h : 65,
    rainfall7d: selectedLocation ? selectedLocation.rainfall7d : 190,
    soilMoisture: selectedLocation ? selectedLocation.soilMoisture : 75,
    temperature: selectedLocation ? selectedLocation.temperature : 18,
    slopeAngle: selectedLocation ? selectedLocation.slopeAngle : 35,
    elevation: selectedLocation ? selectedLocation.elevation : 2100,
    groundMovement: selectedLocation ? selectedLocation.groundDisplacementMm : 1.2,
    historicalFrequency: selectedLocation ? selectedLocation.historicalFrequency : 7
  });

  const [result, setResult] = useState<
    (RiskCalculationResult & { aiExplanation?: any; isDemoEngine?: boolean }) | null
  >(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState('');

  // Sync inputs if selectedLocation changes
  useEffect(() => {
    if (selectedLocation) {
      setLocationName(selectedLocation.name);
      setInputs({
        rainfall24h: selectedLocation.rainfall24h,
        rainfall7d: selectedLocation.rainfall7d,
        soilMoisture: selectedLocation.soilMoisture,
        temperature: selectedLocation.temperature,
        slopeAngle: selectedLocation.slopeAngle,
        elevation: selectedLocation.elevation,
        groundMovement: selectedLocation.groundDisplacementMm,
        historicalFrequency: selectedLocation.historicalFrequency
      });
    }
  }, [selectedLocation?.id]);

  const handleComputeRisk = async (includeAI: boolean = true) => {
    setIsCalculating(true);
    setError('');
    try {
      const data = await predictLandslideRisk(inputs, locationName, includeAI);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to compute risk');
    } finally {
      setIsCalculating(false);
    }
  };

  // Run initial calculation
  useEffect(() => {
    handleComputeRisk(true);
  }, []);

  const handlePreset = (type: 'SAFE' | 'MONSOON_SURGE' | 'DEBRIS_AVALANCHE') => {
    if (type === 'SAFE') {
      setInputs({
        rainfall24h: 12,
        rainfall7d: 35,
        soilMoisture: 38,
        temperature: 21,
        slopeAngle: 22,
        elevation: 1200,
        groundMovement: 0.1,
        historicalFrequency: 2
      });
    } else if (type === 'MONSOON_SURGE') {
      setInputs({
        rainfall24h: 75,
        rainfall7d: 220,
        soilMoisture: 78,
        temperature: 16,
        slopeAngle: 34,
        elevation: 1950,
        groundMovement: 1.6,
        historicalFrequency: 6
      });
    } else if (type === 'DEBRIS_AVALANCHE') {
      setInputs({
        rainfall24h: 160,
        rainfall7d: 390,
        soilMoisture: 94,
        temperature: 14,
        slopeAngle: 42,
        elevation: 2300,
        groundMovement: 4.8,
        historicalFrequency: 9
      });
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="border-b border-[#222] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
            Hybrid Predictive Intelligence
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          <span className="text-xs text-gray-400">Deterministic Algorithm + Gemini 3.7 Flash</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          AI Landslide Risk Prediction Engine
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
          Simulate geotechnical scenarios, compute multi-factor hazard scores based on GSI standards, and receive AI explanations.
        </p>
      </div>

      {/* Model Transparency Disclaimer Banner */}
      <div className="p-3.5 rounded-xl bg-[#0c0c0c] border border-[#222] flex items-start gap-3 text-xs text-gray-300">
        <Info size={16} className="text-blue-400 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-blue-300 font-semibold">Scientific Architecture Separation:</strong>{' '}
          The 0-100 numerical hazard score is computed by a <em>deterministic geotechnical algorithm</em> using weighted rainfall, slope, pore moisture, and displacement.
          Google Gemini AI provides <em>expert natural language explanations and prioritized response recommendations</em> based on the calculated factors.
        </div>
      </div>

      {/* Main Grid: Left Controls vs Right Prediction Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Sliders and Inputs (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#222] pb-3">
              <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
                <Cpu size={15} />
                <span>Geotechnical Input Parameters</span>
              </div>

              {/* Presets */}
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-gray-400">Presets:</span>
                <button
                  type="button"
                  onClick={() => handlePreset('SAFE')}
                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-green-950/40 text-green-300 border border-green-800/60 hover:bg-green-900/50"
                >
                  Safe Dry
                </button>
                <button
                  type="button"
                  onClick={() => handlePreset('MONSOON_SURGE')}
                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-950/40 text-amber-300 border border-amber-800/60 hover:bg-amber-900/50"
                >
                  Monsoon
                </button>
                <button
                  type="button"
                  onClick={() => handlePreset('DEBRIS_AVALANCHE')}
                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-red-950/40 text-red-300 border border-red-800/60 hover:bg-red-900/50"
                >
                  Cloudburst
                </button>
              </div>
            </div>

            {/* Target Location Name */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-300">Monitored Zone / Sector</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={locationName}
                  onChange={e => setLocationName(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg bg-[#050505] border border-[#222] text-xs text-gray-200 focus:outline-none focus:border-blue-500"
                />
                <select
                  onChange={e => {
                    const loc = locations.find(l => l.name === e.target.value);
                    if (loc) {
                      setLocationName(loc.name);
                      setInputs({
                        rainfall24h: loc.rainfall24h,
                        rainfall7d: loc.rainfall7d,
                        soilMoisture: loc.soilMoisture,
                        temperature: loc.temperature,
                        slopeAngle: loc.slopeAngle,
                        elevation: loc.elevation,
                        groundMovement: loc.groundDisplacementMm,
                        historicalFrequency: loc.historicalFrequency
                      });
                    }
                  }}
                  className="px-2 py-2 rounded-lg bg-[#050505] border border-[#222] text-xs text-gray-400 focus:outline-none"
                >
                  <option value="">Load Zone</option>
                  {locations.map(l => (
                    <option key={l.id} value={l.name}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sliders Grid */}
            <div className="space-y-4 pt-1 text-xs">
              {/* Rainfall 24h */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-gray-300">
                  <span className="flex items-center gap-1.5 font-medium">
                    <CloudRain size={14} className="text-blue-400" />
                    <span>24-Hour Rainfall</span>
                  </span>
                  <span className="font-mono font-bold text-blue-400">{inputs.rainfall24h} mm</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="250"
                  step="1"
                  value={inputs.rainfall24h}
                  onChange={e => setInputs({ ...inputs, rainfall24h: Number(e.target.value) })}
                  className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-blue-400"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                  <span>0 mm (Dry)</span>
                  <span>65 mm (Advisory)</span>
                  <span>115 mm (Warning)</span>
                  <span>200+ mm (Extreme)</span>
                </div>
              </div>

              {/* 7-Day Cumulative Rainfall */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-gray-300">
                  <span className="flex items-center gap-1.5 font-medium">
                    <CloudRain size={14} className="text-blue-400" />
                    <span>7-Day Antecedent Rainfall</span>
                  </span>
                  <span className="font-mono font-bold text-blue-400">{inputs.rainfall7d} mm</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="600"
                  step="5"
                  value={inputs.rainfall7d}
                  onChange={e => setInputs({ ...inputs, rainfall7d: Number(e.target.value) })}
                  className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-blue-400"
                />
              </div>

              {/* Soil Moisture */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-gray-300">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Droplets size={14} className="text-blue-300" />
                    <span>Volumetric Soil Moisture</span>
                  </span>
                  <span className="font-mono font-bold text-blue-300">{inputs.soilMoisture}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={inputs.soilMoisture}
                  onChange={e => setInputs({ ...inputs, soilMoisture: Number(e.target.value) })}
                  className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-blue-300"
                />
              </div>

              {/* Slope Angle */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-gray-300">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Mountain size={14} className="text-amber-400" />
                    <span>Terrain Slope Angle</span>
                  </span>
                  <span className="font-mono font-bold text-amber-400">{inputs.slopeAngle}°</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="65"
                  step="1"
                  value={inputs.slopeAngle}
                  onChange={e => setInputs({ ...inputs, slopeAngle: Number(e.target.value) })}
                  className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
              </div>

              {/* Ground Displacement */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-gray-300">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Activity size={14} className="text-red-400" />
                    <span>Extensometer Displacement (24h)</span>
                  </span>
                  <span className="font-mono font-bold text-red-400">{inputs.groundMovement} mm</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={inputs.groundMovement}
                  onChange={e => setInputs({ ...inputs, groundMovement: Number(e.target.value) })}
                  className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-red-400"
                />
              </div>

              {/* Additional row: Elevation, Temp, Historical */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-2 rounded-lg bg-[#050505] border border-[#222]">
                  <label className="text-[10px] text-gray-500">Elevation (m)</label>
                  <input
                    type="number"
                    value={inputs.elevation}
                    onChange={e => setInputs({ ...inputs, elevation: Number(e.target.value) })}
                    className="w-full bg-transparent font-mono font-bold text-gray-200 text-xs mt-0.5 focus:outline-none"
                  />
                </div>

                <div className="p-2 rounded-lg bg-[#050505] border border-[#222]">
                  <label className="text-[10px] text-gray-500">Temp (°C)</label>
                  <input
                    type="number"
                    value={inputs.temperature}
                    onChange={e => setInputs({ ...inputs, temperature: Number(e.target.value) })}
                    className="w-full bg-transparent font-mono font-bold text-gray-200 text-xs mt-0.5 focus:outline-none"
                  />
                </div>

                <div className="p-2 rounded-lg bg-[#050505] border border-[#222]">
                  <label className="text-[10px] text-gray-500">History (0-10)</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={inputs.historicalFrequency}
                    onChange={e => setInputs({ ...inputs, historicalFrequency: Number(e.target.value) })}
                    className="w-full bg-transparent font-mono font-bold text-gray-200 text-xs mt-0.5 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Compute Button */}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleComputeRisk(true)}
                disabled={isCalculating}
                className="flex-1 py-3 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Sparkles size={15} className="text-white" />
                <span>{isCalculating ? 'Computing & Analyzing...' : 'Run Mathematical Prediction + AI Reasoning'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Prediction Results & AI Explanation (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-red-950/80 border border-red-700 text-red-300 text-xs flex items-center gap-2">
              <AlertTriangle size={16} />
              <span>{error}</span>
            </div>
          )}

          {result ? (
            <div className="space-y-4">
              {/* Score Card */}
              <div
                className={`p-5 rounded-2xl border shadow-xl relative overflow-hidden space-y-4 ${
                  result.riskLevel === 'CRITICAL'
                    ? 'bg-red-950/30 border-red-700/60'
                    : result.riskLevel === 'HIGH'
                    ? 'bg-orange-950/30 border-orange-700/60'
                    : result.riskLevel === 'MODERATE'
                    ? 'bg-amber-950/30 border-amber-700/50'
                    : 'bg-green-950/30 border-green-700/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-300">
                    Predicted Slope Hazard
                  </span>
                  <RiskBadge level={result.riskLevel} score={result.riskScore} size="lg" pulse />
                </div>

                <div className="flex items-baseline gap-3">
                  <div className="text-4xl sm:text-5xl font-extrabold font-mono text-white tracking-tight">
                    {result.riskScore}
                  </div>
                  <div className="text-xs text-gray-400 font-mono">
                    / 100 Composite Score<br />
                    Confidence: {Math.round(result.confidenceScore > 1 ? result.confidenceScore : (result.confidenceScore || 0.92) * 100)}%
                  </div>
                </div>

                {/* Factor Contribution Breakdown */}
                {result.factorContributions && (
                  <div className="space-y-2 pt-2 border-t border-[#222] text-xs">
                    <div className="text-[11px] font-bold text-gray-300 font-mono">
                      Factor Contribution Scores
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                      <div className="p-2 rounded bg-[#050505] border border-[#222] flex justify-between">
                        <span className="text-gray-400">24h Rain ({Math.round((result.factorContributions.rainfall24h?.weight ?? 0.2) * 100)}%):</span>
                        <span className="font-bold text-gray-200">{result.factorContributions.rainfall24h?.score ?? 0}</span>
                      </div>
                      <div className="p-2 rounded bg-[#050505] border border-[#222] flex justify-between">
                        <span className="text-gray-400">Soil Moisture ({Math.round((result.factorContributions.soilMoisture?.weight ?? 0.2) * 100)}%):</span>
                        <span className="font-bold text-gray-200">{result.factorContributions.soilMoisture?.score ?? 0}</span>
                      </div>
                      <div className="p-2 rounded bg-[#050505] border border-[#222] flex justify-between">
                        <span className="text-gray-400">Slope Angle ({Math.round((result.factorContributions.slopeAngle?.weight ?? 0.15) * 100)}%):</span>
                        <span className="font-bold text-gray-200">{result.factorContributions.slopeAngle?.score ?? 0}</span>
                      </div>
                      <div className="p-2 rounded bg-[#050505] border border-[#222] flex justify-between">
                        <span className="text-gray-400">Displacement ({Math.round((result.factorContributions.groundMovement?.weight ?? 0.15) * 100)}%):</span>
                        <span className="font-bold text-gray-200">{result.factorContributions.groundMovement?.score ?? 0}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Primary Trigger Badges */}
                <div className="space-y-1 pt-1">
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">
                    Identified Trigger Vectors
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(result.primaryTriggers && result.primaryTriggers.length > 0
                      ? result.primaryTriggers
                      : ['Baseline Telemetry']
                    ).map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#050505] text-blue-300 border border-blue-500/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Gemini AI Geotechnical Analysis Card */}
              {result.aiExplanation && (
                <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-3.5 shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#222] pb-2.5">
                    <div className="flex items-center gap-2 text-blue-300 font-bold text-xs">
                      <Sparkles size={15} className="text-yellow-400" />
                      <span>Gemini AI Geotechnical Analysis</span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 bg-[#050505] px-2 py-0.5 rounded border border-[#222]">
                      {result.aiExplanation.modelUsed || (result.aiExplanation.isRealAI ? 'Gemini 3.7 Flash' : 'Hybrid AI Fallback')}
                    </span>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed">
                    {result.aiExplanation.explanation}
                  </p>

                  <div className="space-y-2 pt-1 text-xs">
                    <div className="text-[11px] font-bold text-green-400 font-mono flex items-center gap-1.5">
                      <CheckCircle size={13} />
                      <span>Prioritized Emergency Recommendations</span>
                    </div>
                    <ul className="space-y-1.5 text-[11px] text-gray-300 pl-2">
                      {(Array.isArray(result.aiExplanation.recommendedActions) && result.aiExplanation.recommendedActions.length > 0
                        ? result.aiExplanation.recommendedActions
                        : typeof result.aiExplanation.emergencyRecommendation === 'string'
                        ? result.aiExplanation.emergencyRecommendation.split('\n').map((s: string) => s.replace(/^[•\-\*\s]+/, '').trim()).filter(Boolean)
                        : ['Adhere to local SDMA safety advisories and check road closures.']
                      ).map((act: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {result.aiExplanation.leadTime && (
                    <div className="p-2.5 rounded-lg bg-[#050505] border border-[#222] text-[11px] text-gray-400">
                      <strong className="text-gray-300">Lead-time Estimation:</strong> {result.aiExplanation.leadTime}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="p-12 rounded-2xl bg-[#0c0c0c] border border-[#222] text-center space-y-2 text-gray-500">
              <Cpu size={32} className="mx-auto text-gray-600" />
              <p className="text-xs">Adjust parameters on the left and click predict to calculate risk.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
