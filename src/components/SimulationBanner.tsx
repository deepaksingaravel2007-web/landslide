import React from 'react';
import { ChevronRight, RotateCcw, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SimulationBanner: React.FC = () => {
  const { simulation, nextSimulationStep, resetSimulation } = useApp();

  if (!simulation.active) return null;

  const steps = [
    { num: 1, label: 'Baseline' },
    { num: 2, label: 'Heavy Rain' },
    { num: 3, label: 'Soil Saturation' },
    { num: 4, label: 'Ground Shear' },
    { num: 5, label: 'Evacuation' }
  ];

  return (
    <div className="bg-zinc-950 border-b border-red-900/60 text-zinc-200 px-4 py-2.5 shadow-lg shadow-black/50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        {/* Left Status */}
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-red-600 text-white shadow-md shadow-red-950/50">
            <ShieldAlert size={16} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold font-mono tracking-wide text-red-400 uppercase text-[11px]">
                Hazard Simulation Active
              </span>
              <span className="text-[10px] bg-zinc-900 px-2 py-0.5 rounded-md border border-zinc-800 font-mono text-zinc-300">
                Target: Kodaikanal (Ghat Road Sector 4)
              </span>
            </div>
            <p className="text-zinc-400 text-[11px] mt-0.5 line-clamp-1">
              {simulation.log || 'Advancing multi-stage landslide disaster simulation protocol...'}
            </p>
          </div>
        </div>

        {/* Step Progress Tracker */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {steps.map(s => {
            const isDone = simulation.step > s.num;
            const isCurrent = simulation.step === s.num;
            return (
              <button
                key={s.num}
                onClick={() => nextSimulationStep(s.num)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition-all border ${
                  isCurrent
                    ? 'bg-red-600 text-white font-bold border-red-500 shadow-sm'
                    : isDone
                    ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800/50'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                }`}
              >
                <span>Step {s.num}</span>
                <span className="opacity-80 font-sans">({s.label})</span>
              </button>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => nextSimulationStep()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-md shadow-red-950/40 transition-colors"
          >
            <span>Next Stage</span>
            <ChevronRight size={13} />
          </button>
          <button
            onClick={() => resetSimulation()}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium transition-colors border border-zinc-700"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};

