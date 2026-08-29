import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  MapPin,
  Radio,
  RotateCcw,
  Shield,
  Sparkles,
  Users,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SIHGuideModal: React.FC = () => {
  const { isPresentationMode, setIsPresentationMode, setCurrentPage, nextSimulationStep, resetSimulation } = useApp();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (!isPresentationMode) return null;

  const presentationSteps = [
    {
      step: 1,
      title: 'Normal Geotechnical Baseline Conditions',
      page: 'gis-map' as const,
      badge: 'Step 1: Ingestion',
      icon: MapPin,
      color: 'text-emerald-400',
      description:
        'Continuous IoT sensor streams (rainfall, soil moisture, piezometers, and extensometers) monitor vulnerable ghat corridors across Western Ghats and Himalayas. Baseline conditions show normal factor of safety (Risk score: LOW).',
      actionLabel: 'View GIS Baseline',
      simStep: 1
    },
    {
      step: 2,
      title: 'Monsoon Torrential Rainfall Surge',
      page: 'risk-monitoring' as const,
      badge: 'Step 2: Trigger Surge',
      icon: Activity,
      color: 'text-amber-400',
      description:
        'Intense precipitation exceeds 65mm in 24 hours. The automated telemetry array registers rapid water infiltration and drainage channel saturation in Kodaikanal Ghat Sector.',
      actionLabel: 'Simulate Heavy Rain',
      simStep: 2
    },
    {
      step: 3,
      title: 'Pore-Water Saturation Threshold Breach',
      page: 'ai-prediction' as const,
      badge: 'Step 3: Geotechnical Stress',
      icon: Cpu,
      color: 'text-orange-400',
      description:
        'Volumetric soil moisture spikes past 80%. Deep subterranean pore-water pressure drastically undermines soil shear strength along ancient colluvial slip planes.',
      actionLabel: 'Compute Risk Escalation',
      simStep: 3
    },
    {
      step: 4,
      title: 'Deterministic Risk Engine & AI Explanation',
      page: 'ai-prediction' as const,
      badge: 'Step 4: AI & Mathematical Scoring',
      icon: Sparkles,
      color: 'text-cyan-400',
      description:
        'The deterministic mathematical model calculates a composite hazard score of 93/100 (CRITICAL). Simultaneously, Google Gemini AI generates a scientific rationale and prioritized disaster recommendations.',
      actionLabel: 'Inspect AI Explanation',
      simStep: 4
    },
    {
      step: 5,
      title: 'GIS Map Dynamic Threat Polygon Update',
      page: 'gis-map' as const,
      badge: 'Step 5: Spatial Mapping',
      icon: MapPin,
      color: 'text-rose-400',
      description:
        'Leaflet GIS mapping immediately renders a pulsing red emergency hazard zone around the affected ghat hairpin curves with real-time popup telemetry cards.',
      actionLabel: 'Open Threat Map',
      simStep: 4
    },
    {
      step: 6,
      title: 'Automated Early Warning Broadcast',
      page: 'early-warning' as const,
      badge: 'Step 6: Alert Engine',
      icon: AlertTriangle,
      color: 'text-rose-400',
      description:
        'The Early Warning Center triggers Red Emergency Alerts dispatched through multi-channel networks: SMS, Emergency Sirens, NDMA CAP protocols, and In-App push warnings.',
      actionLabel: 'Review Early Warning Feed',
      simStep: 4
    },
    {
      step: 7,
      title: 'Citizen Notification & Safe Shelter Navigation',
      page: 'safe-zones' as const,
      badge: 'Step 7: Public Safety',
      icon: Users,
      color: 'text-emerald-400',
      description:
        'Citizens in the risk cone receive urgent push notifications directing them along geocoded ridge routes away from debris runout fans toward designated safe relief shelters.',
      actionLabel: 'View Safe Shelter Routes',
      simStep: 5
    },
    {
      step: 8,
      title: 'Authority Command Response & Triage',
      page: 'authority-dashboard' as const,
      badge: 'Step 8: Command Mobilization',
      icon: Shield,
      color: 'text-blue-400',
      description:
        'District Emergency Operations Centre (EOC) acknowledges the red alert, mobilizes NDRF Battalion 4 & SDRF heavy machinery, triages citizen photos, and secures the ghat pass.',
      actionLabel: 'Launch Authority Command',
      simStep: 5
    }
  ];

  const current = presentationSteps[currentStepIndex];
  const Icon = current.icon;

  const handleStepExecute = () => {
    setCurrentPage(current.page);
    nextSimulationStep(current.simStep);
  };

  const handleNext = () => {
    if (currentStepIndex < presentationSteps.length - 1) {
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      setCurrentPage(presentationSteps[nextIdx].page);
      nextSimulationStep(presentationSteps[nextIdx].simStep);
    } else {
      setIsPresentationMode(false);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      const prevIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevIdx);
      setCurrentPage(presentationSteps[prevIdx].page);
      nextSimulationStep(presentationSteps[prevIdx].simStep);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-6 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-600 text-white shadow">
              <Sparkles size={20} className="text-yellow-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  SIH 2026 Presentation Walkthrough
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {current.badge}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                End-to-End Landslide Early Warning & Disaster Response Demonstration
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsPresentationMode(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Step Indicator Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Stage {current.step} of 8</span>
            <span className="text-cyan-300 font-semibold">{Math.round((current.step / 8) * 100)}% Complete</span>
          </div>
          <div className="grid grid-cols-8 gap-1.5">
            {presentationSteps.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => {
                  setCurrentStepIndex(idx);
                  setCurrentPage(s.page);
                  nextSimulationStep(s.simStep);
                }}
                className={`h-2 rounded-full transition-all ${
                  idx === currentStepIndex
                    ? 'bg-cyan-400 ring-2 ring-cyan-400/40'
                    : idx < currentStepIndex
                    ? 'bg-emerald-500'
                    : 'bg-slate-800'
                }`}
                title={s.title}
              />
            ))}
          </div>
        </div>

        {/* Content Card */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-slate-900 border border-slate-700 ${current.color}`}>
              <Icon size={24} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-100">{current.title}</h4>
              <span className="text-xs text-cyan-400 font-mono">Active Target Page: {current.page}</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {current.description}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800 gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentStepIndex === 0}
              className="px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => {
                resetSimulation();
                setCurrentStepIndex(0);
              }}
              className="px-2.5 py-2 rounded-lg text-xs font-medium bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors flex items-center gap-1"
            >
              <RotateCcw size={12} />
              <span>Reset Sim</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleStepExecute}
              className="px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-cyan-300 hover:bg-slate-700 border border-cyan-500/30 transition-colors"
            >
              {current.actionLabel}
            </button>
            <button
              onClick={handleNext}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-900/40 flex items-center gap-1.5 transition-colors"
            >
              <span>{currentStepIndex === 7 ? 'Complete Tour' : 'Next Step'}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
