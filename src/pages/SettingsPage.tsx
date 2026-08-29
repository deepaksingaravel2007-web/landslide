import React, { useEffect, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Cpu,
  Database,
  Info,
  RefreshCcw,
  Save,
  Server,
  Settings,
  Shield,
  Sliders,
  Sparkles,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fetchSystemConfig, fetchSystemHealth, resetSystemWeights, updateSystemWeights } from '../services/api';
import { RiskWeightConfig } from '../types';

export const SettingsPage: React.FC = () => {
  const { refreshData } = useApp();
  const [weights, setWeights] = useState<RiskWeightConfig>({
    rainfall24h: 0.3,
    rainfall7d: 0.15,
    soilMoisture: 0.25,
    slopeAngle: 0.15,
    groundMovement: 0.1,
    historicalFrequency: 0.05
  });

  const [health, setHealth] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    fetchSystemConfig()
      .then(cfg => {
        if (cfg && cfg.weights) setWeights(cfg.weights);
      })
      .catch(console.warn);

    fetchSystemHealth()
      .then(setHealth)
      .catch(console.warn);
  }, []);

  const totalWeight = (Object.values(weights) as number[]).reduce((a: number, b: number) => a + Number(b || 0), 0);

  const handleSaveWeights = async () => {
    setIsSaving(true);
    setSavedSuccess(false);
    try {
      const updated = await updateSystemWeights(weights);
      setWeights(updated);
      setSavedSuccess(true);
      await refreshData();
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (e) {
      console.warn('Failed to update weights:', e);
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetWeights = async () => {
    try {
      const reset = await resetSystemWeights();
      setWeights(reset);
      setSavedSuccess(true);
      await refreshData();
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (e) {
      console.warn('Failed to reset weights:', e);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8 pb-12">
      {/* Header */}
      <div className="border-b border-[#222] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
            System Tuning & Calibration
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          <span className="text-xs text-gray-400">Model Weights Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          System Settings & Geotechnical Weights
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
          Fine-tune the mathematical weight contributions applied by the deterministic landslide risk engine.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3 rounded-xl bg-green-950/40 border border-green-700 text-green-300 text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 size={16} />
          <span>Risk formula weights updated and all location hazard scores recalculated!</span>
        </div>
      )}

      {/* Model Weight Customizer */}
      <div className="p-6 rounded-3xl bg-[#0c0c0c] border border-[#222] space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#222] pb-3">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
            <Sliders size={16} />
            <span>Configurable Hazard Equation Weights (Sum = 1.0)</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-mono">
              Normalized Sum: <strong className={Math.abs(totalWeight - 1.0) < 0.01 ? 'text-green-400' : 'text-amber-400'}>{totalWeight.toFixed(2)}</strong>
            </span>
            <button
              onClick={handleResetWeights}
              className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#050505] text-gray-300 border border-[#222] hover:bg-[#1a1a1a] transition-colors"
            >
              Reset to GSI Standard
            </button>
          </div>
        </div>

        {/* Sliders Grid */}
        <div className="space-y-4 text-xs">
          {/* 24h Rain */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-gray-300">
              <span className="font-semibold">24-Hour Rainfall Weight</span>
              <span className="font-mono font-bold text-blue-400">{(weights.rainfall24h * 100).toFixed(0)}% ({weights.rainfall24h})</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.60"
              step="0.01"
              value={weights.rainfall24h}
              onChange={e => setWeights({ ...weights, rainfall24h: Number(e.target.value) })}
              className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          {/* 7d Rain */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-gray-300">
              <span className="font-semibold">7-Day Antecedent Rainfall Weight</span>
              <span className="font-mono font-bold text-blue-400">{(weights.rainfall7d * 100).toFixed(0)}% ({weights.rainfall7d})</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.40"
              step="0.01"
              value={weights.rainfall7d}
              onChange={e => setWeights({ ...weights, rainfall7d: Number(e.target.value) })}
              className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          {/* Soil Moisture */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-gray-300">
              <span className="font-semibold">Volumetric Soil Moisture Weight</span>
              <span className="font-mono font-bold text-blue-300">{(weights.soilMoisture * 100).toFixed(0)}% ({weights.soilMoisture})</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.50"
              step="0.01"
              value={weights.soilMoisture}
              onChange={e => setWeights({ ...weights, soilMoisture: Number(e.target.value) })}
              className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          {/* Slope Angle */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-gray-300">
              <span className="font-semibold">Slope Angle Gradient Weight</span>
              <span className="font-mono font-bold text-amber-400">{(weights.slopeAngle * 100).toFixed(0)}% ({weights.slopeAngle})</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.40"
              step="0.01"
              value={weights.slopeAngle}
              onChange={e => setWeights({ ...weights, slopeAngle: Number(e.target.value) })}
              className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* Ground Movement */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-gray-300">
              <span className="font-semibold">Extensometer Ground Shear Weight</span>
              <span className="font-mono font-bold text-red-400">{(weights.groundMovement * 100).toFixed(0)}% ({weights.groundMovement})</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.40"
              step="0.01"
              value={weights.groundMovement}
              onChange={e => setWeights({ ...weights, groundMovement: Number(e.target.value) })}
              className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-red-500"
            />
          </div>

          {/* Historical Frequency */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-gray-300">
              <span className="font-semibold">Historical Landslide Susceptibility Weight</span>
              <span className="font-mono font-bold text-purple-400">{(weights.historicalFrequency * 100).toFixed(0)}% ({weights.historicalFrequency})</span>
            </div>
            <input
              type="range"
              min="0.01"
              max="0.25"
              step="0.01"
              value={weights.historicalFrequency}
              onChange={e => setWeights({ ...weights, historicalFrequency: Number(e.target.value) })}
              className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>
        </div>

        <button
          onClick={handleSaveWeights}
          disabled={isSaving}
          className="w-full py-3 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Save size={15} />
          <span>{isSaving ? 'Recalculating Hazard Models...' : 'Apply & Save Geotechnical Model Weights'}</span>
        </button>
      </div>

      {/* System Infrastructure & AI Health */}
      <div className="p-6 rounded-3xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-blue-400 font-bold text-xs border-b border-[#222] pb-2.5">
          <Server size={16} />
          <span>System Infrastructure & AI Backend Health</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1">
            <div className="text-[10px] text-gray-400">Gemini 3.7 Flash Status</div>
            <div className="text-green-400 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <span>{health?.geminiStatus || 'ACTIVE (Server-side)'}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1">
            <div className="text-[10px] text-gray-400">Deterministic Engine</div>
            <div className="text-blue-300 font-bold">GSI/NDMA Weighted v1.0</div>
          </div>

          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1">
            <div className="text-[10px] text-gray-400">IoT Ingestion Protocol</div>
            <div className="text-gray-200 font-bold">MQTT / LoRaWAN simulated</div>
          </div>
        </div>
      </div>
    </div>
  );
};
