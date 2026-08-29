import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Calendar,
  CloudRain,
  Compass,
  Cpu,
  Droplets,
  Layers,
  LineChart as LineChartIcon,
  Mountain,
  PieChart as PieChartIcon,
  ShieldAlert,
  TrendingUp,
  Zap
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { useApp } from '../context/AppContext';
import { RiskBadge } from '../components/RiskBadge';

export const AnalyticsPage: React.FC = () => {
  const { locations } = useApp();

  // 1. Zone Comparison Data
  const zoneComparisonData = locations.map(l => ({
    name: l.name.split(' ')[0],
    fullName: l.name,
    riskScore: l.riskScore,
    rainfall24h: l.rainfall24h,
    soilMoisture: l.soilMoisture,
    displacement: l.groundDisplacementMm,
    slope: l.slopeAngle
  }));

  // 2. Simulated 24-Hour Timeline Surge for Western Ghats
  const timelineData = [
    { time: '00:00', rainfall: 5, soilMoisture: 42, displacement: 0.1, risk: 18 },
    { time: '04:00', rainfall: 18, soilMoisture: 52, displacement: 0.3, risk: 28 },
    { time: '08:00', rainfall: 42, soilMoisture: 68, displacement: 0.7, risk: 48 },
    { time: '12:00', rainfall: 85, soilMoisture: 79, displacement: 1.4, risk: 72 },
    { time: '16:00', rainfall: 140, soilMoisture: 88, displacement: 2.8, risk: 88 },
    { time: '20:00', rainfall: 195, soilMoisture: 94, displacement: 4.6, risk: 96 }
  ];

  // 3. Historical Monsoon Incident Distribution by Region
  const historicalRegionData = [
    { name: 'Western Ghats (Nilgiris/Wayanad)', count: 48, fill: '#06b6d4' },
    { name: 'Garhwal Himalayas (Uttarakhand)', count: 62, fill: '#3b82f6' },
    { name: 'Eastern Himalayas (Darjeeling/Sikkim)', count: 39, fill: '#8b5cf6' },
    { name: 'Himachal Pradesh (Shimla/Kullu)', count: 44, fill: '#f59e0b' },
    { name: 'Konkan Ghats (Maharashtra)', count: 28, fill: '#10b981' }
  ];

  // 4. Slope Angle vs Risk Score Correlation
  const slopeVsRiskData = locations.map(l => ({
    slope: l.slopeAngle,
    risk: l.riskScore,
    displacement: l.groundDisplacementMm,
    name: l.name
  }));

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
              Geotechnical Data Science
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span className="text-xs text-gray-400">Correlation Models & Time-Series</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Landslide Hazard Analytics
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Statistical correlations between cumulative monsoon precipitation, soil saturation curves, and slope shear kinematics.
          </p>
        </div>
      </div>

      {/* Top Chart Row: Timeline Surge & Multi-Zone Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: 24h Precipitation vs Pore Saturation vs Risk Surge */}
        <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#222] pb-2.5">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
              <TrendingUp size={15} />
              <span>Extreme Rain Event Progression (Time-Series)</span>
            </div>
            <span className="text-[10px] text-gray-500 font-mono">24h Observation Cycle</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                <XAxis dataKey="time" stroke="#777" fontSize={11} />
                <YAxis stroke="#777" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#050505', borderColor: '#222', borderRadius: '10px', fontSize: '11px', color: '#fff' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Area type="monotone" dataKey="risk" name="Composite Risk (0-100)" stroke="#ef4444" fillOpacity={1} fill="url(#riskGrad)" />
                <Area type="monotone" dataKey="rainfall" name="Rainfall (mm)" stroke="#3b82f6" fillOpacity={1} fill="url(#rainGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Cross-Zone Hazard Comparison */}
        <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#222] pb-2.5">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
              <BarChart3 size={15} />
              <span>Multi-Sector Hazard Index Comparison</span>
            </div>
            <span className="text-[10px] text-gray-500 font-mono">Live Monitored Zones</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={zoneComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                <XAxis dataKey="name" stroke="#777" fontSize={11} />
                <YAxis stroke="#777" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#050505', borderColor: '#222', borderRadius: '10px', fontSize: '11px', color: '#fff' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="riskScore" name="Risk Score (0-100)" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                <Bar dataKey="soilMoisture" name="Soil Moisture (%)" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Chart Row: Historical Region Distribution & Slope Correlation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 3: Historical Landslides by Indian Mountain Belt (5 Cols) */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#222] pb-2.5">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
              <PieChartIcon size={15} />
              <span>Historical Landslides by Mountain Belt</span>
            </div>
            <span className="text-[10px] text-gray-500 font-mono">GSI Registry 2018-2025</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={historicalRegionData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={75}
                  label={entry => `${entry.name.split(' ')[0]}: ${entry.count}`}
                  labelLine={false}
                  fontSize={10}
                >
                  {historicalRegionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#050505', borderColor: '#222', borderRadius: '10px', fontSize: '11px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Slope Angle vs Extensometer Movement Correlation (7 Cols) */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-[#0c0c0c] border border-[#222] space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#222] pb-2.5">
            <div className="flex items-center gap-2 text-green-400 font-bold text-xs">
              <Mountain size={15} />
              <span>Slope Angle (°) vs Ground Displacement (mm) Correlation</span>
            </div>
            <span className="text-[10px] text-gray-500 font-mono">Kinematic Shear Plane</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={zoneComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                <XAxis dataKey="slope" name="Slope Angle (°)" stroke="#777" fontSize={11} />
                <YAxis dataKey="displacement" stroke="#777" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#050505', borderColor: '#222', borderRadius: '10px', fontSize: '11px', color: '#fff' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="displacement" name="Ground Displacement (mm)" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
