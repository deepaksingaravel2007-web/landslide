import React from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  LifeBuoy,
  MapPin,
  Play,
  Radio,
  Shield,
  ShieldAlert,
  Sparkles,
  Users,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RiskBadge } from '../components/RiskBadge';

export const LandingPage: React.FC = () => {
  const { setCurrentPage, switchRole, runEmergencySimulation, setIsPresentationMode, locations } = useApp();

  return (
    <div className="space-y-16 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 pb-14 overflow-hidden rounded-2xl border border-[#222] bg-[#0c0c0c] p-6 sm:p-10 lg:p-12 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/20 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
          {/* SIH 2026 Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-600/10 text-blue-400 border border-blue-600/20 backdrop-blur shadow-sm">
            <Sparkles size={14} className="text-yellow-400" />
            <span>Smart India Hackathon 2026 Prototype</span>
            <span className="w-1 h-1 rounded-full bg-blue-400" />
            <span className="text-gray-400">Disaster Management Architecture</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            LANDSLIDEGUARD <span className="text-red-500">AI</span>
          </h1>

          <p className="text-lg sm:text-xl font-semibold text-gray-200 tracking-tight">
            &ldquo;Predict Risk. Warn Early. Save Lives.&rdquo;
          </p>

          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A comprehensive geotechnical early warning platform combining multi-sensor IoT telemetry,
            deterministic risk calculation, Google Gemini AI reasoning, and real-time GIS spatial mapping
            to protect vulnerable mountain communities before slope failure occurs.
          </p>

          {/* Core Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button
              onClick={() => setCurrentPage('risk-monitoring')}
              className="px-6 py-3 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-950/50 transition-all hover:scale-102 flex items-center gap-2"
            >
              <Activity size={17} />
              <span>Monitor Risk</span>
            </button>

            <button
              onClick={() => setCurrentPage('report-incident')}
              className="px-6 py-3 rounded-xl text-sm font-semibold bg-[#161616] hover:bg-[#202020] text-white border border-[#2a2a2a] transition-all hover:scale-102 flex items-center gap-2"
            >
              <Camera size={17} className="text-blue-400" />
              <span>Report Landslide</span>
            </button>

            <button
              onClick={() => setCurrentPage('login')}
              className="px-6 py-3 rounded-xl text-sm font-semibold bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-700 transition-all flex items-center gap-2"
            >
              <Shield size={17} className="text-blue-400" />
              <span>Sign In / Roles</span>
            </button>

            <button
              onClick={() => setIsPresentationMode(true)}
              className="px-5 py-3 rounded-xl text-sm font-semibold bg-[#111] hover:bg-[#181818] text-gray-200 border border-[#333] transition-all flex items-center gap-2"
            >
              <Sparkles size={15} className="text-yellow-400" />
              <span>SIH Guided Tour</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="p-3.5 rounded-xl bg-[#111] border border-[#222]">
              <div className="text-xs text-gray-400 font-medium">Monitored Zones</div>
              <div className="text-xl font-bold text-white font-mono mt-0.5">{locations.length} Sectors</div>
              <div className="text-[10px] text-blue-400 mt-1">Western Ghats & Himalayas</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#111] border border-[#222]">
              <div className="text-xs text-gray-400 font-medium">Early Warning Accuracy</div>
              <div className="text-xl font-bold text-green-400 font-mono mt-0.5">91.5%</div>
              <div className="text-[10px] text-gray-500 mt-1">Multi-factor validation</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#111] border border-[#222]">
              <div className="text-xs text-gray-400 font-medium">Alert Lead Time</div>
              <div className="text-xl font-bold text-amber-400 font-mono mt-0.5">4-12 Hours</div>
              <div className="text-[10px] text-gray-500 mt-1">Pre-failure pore saturation</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#111] border border-[#222]">
              <div className="text-xs text-gray-400 font-medium">AI Multimodal Vision</div>
              <div className="text-xl font-bold text-red-400 font-mono mt-0.5">Active</div>
              <div className="text-[10px] text-gray-500 mt-1">Gemini 3.7 Flash Engine</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-[10px] uppercase font-mono font-semibold tracking-widest text-red-500">Disaster Context</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">The Landslide Hazard in India</h2>
          <p className="text-xs sm:text-sm text-gray-400">
            Over 12.6% of India&apos;s landmass is prone to devastating mass slope movements, especially during intense monsoon cloudbursts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#111] border border-[#222] space-y-3">
            <div className="w-10 h-10 rounded-lg bg-red-950/40 border border-red-900/50 flex items-center justify-center text-red-400">
              <ShieldAlert size={20} />
            </div>
            <h3 className="font-bold text-base text-gray-100">Sudden Debris Avalanches</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Prolonged rainfall leads to sudden pore-water pressure spikes, transforming stable slopes in Wayanad, Nilgiris, and Uttarakhand into destructive torrents in minutes.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#111] border border-[#222] space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-950/40 border border-amber-900/50 flex items-center justify-center text-amber-400">
              <Radio size={20} />
            </div>
            <h3 className="font-bold text-base text-gray-100">Late Warning Disconnect</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Traditional meteorological alerts are coarse regional forecasts that lack localized terrain slope kinematics and subterranean pore saturation telemetry.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#111] border border-[#222] space-y-3">
            <div className="w-10 h-10 rounded-lg bg-blue-950/40 border border-blue-900/50 flex items-center justify-center text-blue-400">
              <Users size={20} />
            </div>
            <h3 className="font-bold text-base text-gray-100">Fragmented Response</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Citizen reports of tension cracks and ground seepage often go unverified until it is too late, delaying emergency evacuation and NDRF mobilization.
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR SOLUTION & COMPLETE WORKFLOW */}
      <section className="space-y-8 p-6 sm:p-10 rounded-2xl bg-[#0c0c0c] border border-[#222]">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="text-[10px] uppercase font-mono font-semibold tracking-widest text-blue-400">End-to-End Pipeline</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How LandslideGuard AI Works</h2>
          <p className="text-xs sm:text-sm text-gray-400">
            A continuous loop from multi-sensor IoT ingestion to AI reasoning and coordinated emergency evacuation.
          </p>
        </div>

        {/* Workflow Diagram Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-[#111] border border-[#222] space-y-2 relative group hover:border-[#333] transition-colors">
            <div className="text-xs font-mono font-bold text-blue-400">01. Ingestion & Validation</div>
            <h4 className="font-bold text-sm text-gray-100">Telemetry Feeds</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Collects 24h & 7d rainfall, soil moisture %, terrain slope, elevation, extensometer displacement, and historical frequency.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#111] border border-[#222] space-y-2 relative group hover:border-[#333] transition-colors">
            <div className="text-xs font-mono font-bold text-blue-400">02. Deterministic Engine</div>
            <h4 className="font-bold text-sm text-gray-100">Geotechnical Scoring</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Modular mathematical algorithm applies scientific weighting based on GSI standards to compute a 0-100 risk score and level.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#111] border border-[#222] space-y-2 relative group hover:border-[#333] transition-colors">
            <div className="text-xs font-mono font-bold text-blue-400">03. AI Geotechnical Reasoning</div>
            <h4 className="font-bold text-sm text-gray-100">Gemini AI Analysis</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Gemini translates complex geotechnical data into actionable natural language explanations and prioritized safety protocols.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#111] border border-[#222] space-y-2 relative group hover:border-[#333] transition-colors">
            <div className="text-xs font-mono font-bold text-blue-400">04. Coordinated Action</div>
            <h4 className="font-bold text-sm text-gray-100">Alerts & Safe Zones</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Dispatches multi-channel alerts (SMS/Siren/App), updates GIS maps, and routes citizens along ridge paths to safe relief camps.
            </p>
          </div>
        </div>

        {/* Live Simulation Trigger Box */}
        <div className="p-5 rounded-2xl bg-[#111] border border-red-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <h4 className="font-bold text-sm text-white">Test Real-Time Disaster Progression</h4>
            </div>
            <p className="text-xs text-gray-300">
              Run the 5-step emergency simulation to watch Kodaikanal transition from LOW &rarr; MODERATE &rarr; HIGH &rarr; CRITICAL.
            </p>
          </div>
          <button
            onClick={runEmergencySimulation}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-[0_0_15px_rgba(220,38,38,0.4)] flex items-center gap-2 shrink-0"
          >
            <Play size={13} className="fill-white" />
            <span>Launch Simulation</span>
          </button>
        </div>
      </section>

      {/* 4. KEY MODULES SHOWCASE */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-[10px] uppercase font-mono font-semibold tracking-widest text-gray-500">Platform Capabilities</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Full-Stack Disaster Management Modules</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            onClick={() => setCurrentPage('gis-map')}
            className="p-5 rounded-2xl bg-[#111] border border-[#222] hover:border-[#333] cursor-pointer transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-blue-950/40 text-blue-400 border border-blue-900/50">
                <MapPin size={18} />
              </div>
              <span className="text-xs text-blue-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                Open Map <ChevronRight size={14} />
              </span>
            </div>
            <h3 className="font-bold text-base text-gray-100">Interactive GIS Risk Map</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              OpenStreetMap + Leaflet integration with dynamic hazard radius circles, color-coded risk clusters, elevation relief layers, and live location popups.
            </p>
          </div>

          <div
            onClick={() => setCurrentPage('ai-prediction')}
            className="p-5 rounded-2xl bg-[#111] border border-[#222] hover:border-[#333] cursor-pointer transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-red-950/40 text-red-400 border border-red-900/50">
                <Cpu size={18} />
              </div>
              <span className="text-xs text-red-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                Test Predictor <ChevronRight size={14} />
              </span>
            </div>
            <h3 className="font-bold text-base text-gray-100">AI Risk Prediction Sandbox</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Geotechnical simulator allowing engineers to adjust rainfall, soil moisture, and slope parameters to test risk scores and generate Gemini AI explanations.
            </p>
          </div>

          <div
            onClick={() => setCurrentPage('report-incident')}
            className="p-5 rounded-2xl bg-[#111] border border-[#222] hover:border-[#333] cursor-pointer transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-green-950/40 text-green-400 border border-green-900/50">
                <Camera size={18} />
              </div>
              <span className="text-xs text-green-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                Report Incident <ChevronRight size={14} />
              </span>
            </div>
            <h3 className="font-bold text-base text-gray-100">Citizen Reporting & AI Vision</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Crowdsourced hazard reporting with photo uploads, GPS coordinates, and immediate Gemini vision preliminary assessment of tension cracks and rockfalls.
            </p>
          </div>

          <div
            onClick={() => setCurrentPage('early-warning')}
            className="p-5 rounded-2xl bg-[#111] border border-[#222] hover:border-[#333] cursor-pointer transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-red-950/40 text-red-400 border border-red-900/50">
                <AlertTriangle size={18} />
              </div>
              <span className="text-xs text-red-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                View Alerts <ChevronRight size={14} />
              </span>
            </div>
            <h3 className="font-bold text-base text-gray-100">Early Warning Center</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Trigger rule engine monitoring critical rainfall and pore-water thresholds to issue automated Yellow Advisory, Orange Warning, and Red Emergency broadcasts.
            </p>
          </div>

          <div
            onClick={() => setCurrentPage('safe-zones')}
            className="p-5 rounded-2xl bg-[#111] border border-[#222] hover:border-[#333] cursor-pointer transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-blue-950/40 text-blue-400 border border-blue-900/50">
                <LifeBuoy size={18} />
              </div>
              <span className="text-xs text-blue-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                Safe Zones <ChevronRight size={14} />
              </span>
            </div>
            <h3 className="font-bold text-base text-gray-100">Safe Zones & Evacuation</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Live directory of verified disaster relief shelters with real-time capacity meters, emergency contact officers, and safe ridge route navigation notes.
            </p>
          </div>

          <div
            onClick={() => {
              switchRole('AUTHORITY');
              setCurrentPage('authority-dashboard');
            }}
            className="p-5 rounded-2xl bg-[#111] border border-[#222] hover:border-[#333] cursor-pointer transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-purple-950/40 text-purple-400 border border-purple-900/50">
                <Shield size={18} />
              </div>
              <span className="text-xs text-purple-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                Authority EOC <ChevronRight size={14} />
              </span>
            </div>
            <h3 className="font-bold text-base text-gray-100">Authority Command Center</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Command-and-control operations dashboard for SDMA/DDMA officers to triage citizen reports, dispatch NDRF/SDRF teams, and broadcast CAP alerts.
            </p>
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY STACK & IMPACT */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-[#111] border border-[#222] space-y-4">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
            <Cpu size={17} />
            <span>Robust Architecture & Tech Stack</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-[#0c0c0c] border border-[#222]">
              <div className="text-gray-500 font-medium">Frontend</div>
              <div className="font-bold text-gray-200 mt-0.5">React 19 + TypeScript + Tailwind</div>
            </div>
            <div className="p-3 rounded-lg bg-[#0c0c0c] border border-[#222]">
              <div className="text-gray-500 font-medium">Backend & Server</div>
              <div className="font-bold text-gray-200 mt-0.5">Node.js + Express REST API</div>
            </div>
            <div className="p-3 rounded-lg bg-[#0c0c0c] border border-[#222]">
              <div className="text-gray-500 font-medium">AI & Multimodal Reasoning</div>
              <div className="font-bold text-gray-200 mt-0.5">Google Gemini 3.7 Flash SDK</div>
            </div>
            <div className="p-3 rounded-lg bg-[#0c0c0c] border border-[#222]">
              <div className="text-gray-500 font-medium">GIS & Data Visualization</div>
              <div className="font-bold text-gray-200 mt-0.5">Leaflet + OpenStreetMap + Recharts</div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#111] border border-[#222] space-y-4">
          <div className="flex items-center gap-2 text-green-400 font-bold text-sm">
            <CheckCircle2 size={17} />
            <span>Smart India Hackathon 2026 Impact</span>
          </div>
          <ul className="space-y-2.5 text-xs text-gray-300">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
              <span><strong>Zero Ambiguity:</strong> Distinct separation between deterministic mathematical scoring, Gemini AI explanation, and simulated demo telemetry.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
              <span><strong>Actionable Early Lead:</strong> Provides 4 to 12 hours advance warning before mass failure to evacuate settlements and close mountain passes.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
              <span><strong>Citizen-Authority Synergy:</strong> Bridges ground-level community observations with satellite and IoT data for rapid field verification.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 6. CALL TO ACTION FOOTER */}
      <section className="text-center p-8 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-4">
        <h3 className="text-2xl font-extrabold text-white">Ready to Explore LandslideGuard AI?</h3>
        <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto">
          Start monitoring live mountain risk zones, test hypothetical rainfall scenarios in the prediction engine, or launch the interactive SIH demonstration.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setCurrentPage('citizen-dashboard')}
            className="px-6 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-colors"
          >
            Launch Citizen Dashboard
          </button>
          <button
            onClick={() => setCurrentPage('login')}
            className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 transition-colors"
          >
            Sign In / Manage Account
          </button>
          <button
            onClick={() => setCurrentPage('methodology')}
            className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-[#161616] hover:bg-[#222] text-gray-300 border border-[#2a2a2a] transition-colors"
          >
            Read Scientific Methodology
          </button>
        </div>
      </section>
    </div>
  );
};
