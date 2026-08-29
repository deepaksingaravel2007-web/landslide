import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  Lightbulb,
  Mountain,
  Shield,
  Sparkles,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MethodologyPage: React.FC = () => {
  const { setCurrentPage } = useApp();

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8 pb-12">
      {/* Header */}
      <div className="border-b border-[#222] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
            Smart India Hackathon 2026
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          <span className="text-xs text-gray-400">Scientific & Architecture Documentation</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          LandslideGuard AI Methodology & Engineering Architecture
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
          Mathematical formulation, deterministic risk scoring, multimodal AI reasoning boundaries, and GIS integration standard.
        </p>
      </div>

      {/* SIH 2026 Problem Statement Alignment */}
      <div className="p-6 rounded-3xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-blue-400 font-bold text-xs border-b border-[#222] pb-2.5">
          <Award size={16} />
          <span>1. SIH 2026 Problem Statement Alignment & Innovation</span>
        </div>
        <p className="text-xs text-gray-300 leading-relaxed">
          Landslides in India's mountainous terrains (Western Ghats, Uttarakhand, Himachal Pradesh, Sikkim) cause catastrophic loss of life and infrastructure. Traditional monitoring relies on isolated rain gauges or retrospective satellite analysis.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1">
            <div className="font-bold text-gray-200">1. Hybrid Model Architecture</div>
            <p className="text-gray-400 text-[11px]">
              Pairing a deterministic mathematical geotechnical formula with Gemini 3.7 Flash AI reasoning.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1">
            <div className="font-bold text-gray-200">2. Crowdsourced AI Vision</div>
            <p className="text-gray-400 text-[11px]">
              Instant computer vision verification of citizen-submitted ground fissures and mud slips.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1">
            <div className="font-bold text-gray-200">3. Multi-Channel Early Warning</div>
            <p className="text-gray-400 text-[11px]">
              NDMA Common Alerting Protocol (CAP) compliant broadcast system for citizen and authority EOCs.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Deterministic Risk Engine Formula */}
      <div className="p-6 rounded-3xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-blue-400 font-bold text-xs border-b border-[#222] pb-2.5">
          <Code2 size={16} />
          <span>2. Geotechnical Mathematical Risk Scoring Formula</span>
        </div>
        <p className="text-xs text-gray-300 leading-relaxed">
          The risk score is calculated using an empirical weighted multi-factor regression equation calibrated against Geological Survey of India (GSI) thresholds:
        </p>

        {/* Math Formula Card */}
        <div className="p-4 rounded-2xl bg-[#050505] border border-blue-500/40 text-xs font-mono space-y-2 text-blue-300">
          <div className="text-[11px] text-gray-400 uppercase">Composite Risk Score Equation (0 to 100):</div>
          <div className="text-sm font-bold text-white py-1">
            Risk = (w_r24 × N(R_24)) + (w_r7d × N(R_7d)) + (w_sm × N(SM)) + (w_slope × N(θ)) + (w_disp × N(D)) + (w_hist × H)
          </div>
          <div className="text-[11px] text-gray-400 grid grid-cols-2 gap-2 pt-2 border-t border-[#222]">
            <div>• N(R_24): 24h Rain clamped to [0, 250mm]</div>
            <div>• N(R_7d): 7d Rain clamped to [0, 500mm]</div>
            <div>• N(SM): Soil Moisture clamped to [0, 100%]</div>
            <div>• N(θ): Slope Angle clamped to [0, 60°]</div>
            <div>• N(D): Displacement clamped to [0, 5mm]</div>
            <div>• H: Historical Susceptibility Index [0, 1]</div>
          </div>
        </div>

        {/* Threshold tiers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
          <div className="p-2.5 rounded-lg bg-green-950/40 border border-green-800/60 text-green-300">
            <div className="font-bold">LOW RISK</div>
            <div className="text-[10px] text-gray-400">Score: 0 - 34</div>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-950/40 border border-amber-800/60 text-amber-300">
            <div className="font-bold">MODERATE</div>
            <div className="text-[10px] text-gray-400">Score: 35 - 59</div>
          </div>
          <div className="p-2.5 rounded-lg bg-orange-950/40 border border-orange-800/60 text-orange-300">
            <div className="font-bold">HIGH RISK</div>
            <div className="text-[10px] text-gray-400">Score: 60 - 79</div>
          </div>
          <div className="p-2.5 rounded-lg bg-red-950/40 border border-red-800/60 text-red-300">
            <div className="font-bold">CRITICAL</div>
            <div className="text-[10px] text-gray-400">Score: 80 - 100</div>
          </div>
        </div>
      </div>

      {/* 3. Gemini AI Role & Ethical Boundaries */}
      <div className="p-6 rounded-3xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-yellow-400 font-bold text-xs border-b border-[#222] pb-2.5">
          <Sparkles size={16} />
          <span>3. AI Reasoning & Scientific Transparency Disclaimers</span>
        </div>
        <p className="text-xs text-gray-300 leading-relaxed">
          To maintain engineering rigor and safety standards, LandslideGuard AI strictly defines the boundary between numerical physics models and LLM multimodal capabilities:
        </p>

        <div className="space-y-2 text-xs">
          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] flex items-start gap-2.5">
            <CheckCircle2 size={16} className="text-blue-400 mt-0.5 shrink-0" />
            <div>
              <strong className="text-white">Deterministic Geotechnical Baseline:</strong> Numerical risk scores, slope factor of safety, and automated siren triggers are computed deterministically without relying on AI hallucination.
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] flex items-start gap-2.5">
            <CheckCircle2 size={16} className="text-blue-400 mt-0.5 shrink-0" />
            <div>
              <strong className="text-white">Gemini 3.7 Flash Multimodal Role:</strong> Gemini provides natural language disaster explanations, actionable evacuation instructions, "What-If" scenario reasoning, and computer vision classification of ground cracks.
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] flex items-start gap-2.5">
            <CheckCircle2 size={16} className="text-blue-400 mt-0.5 shrink-0" />
            <div>
              <strong className="text-white">Clear Visual Demarcation:</strong> The UI explicitly labels deterministic mathematical calculations vs. Gemini AI generated insights with visual badges.
            </div>
          </div>
        </div>
      </div>

      {/* 4. Future Roadmap: Machine Learning Models */}
      <div className="p-6 rounded-3xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-purple-400 font-bold text-xs border-b border-[#222] pb-2.5">
          <Cpu size={16} />
          <span>4. Future Production Roadmap (Phase 2 & 3)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1">
            <div className="font-bold text-purple-300">XGBoost & Random Forest</div>
            <p className="text-gray-400 text-[11px]">
              Trained on 10,000+ historical Indian landslide occurrences with lithological & slope aspect features.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1">
            <div className="font-bold text-purple-300">LSTM / Temporal CNN</div>
            <p className="text-gray-400 text-[11px]">
              Deep sequential neural networks for 48-hour antecedent rainfall saturation curve forecasting.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#050505] border border-[#222] space-y-1">
            <div className="font-bold text-purple-300">InSAR Satellite Pipeline</div>
            <p className="text-gray-400 text-[11px]">
              Automated Sentinel-1 radar interferometry for millimeter-scale surface subsidence tracking.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-blue-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="text-gray-300">
          Ready to test the live early-warning system in action?
        </div>
        <button
          onClick={() => setCurrentPage('ai-prediction')}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors shadow"
        >
          Open AI Risk Prediction Engine &rarr;
        </button>
      </div>
    </div>
  );
};
