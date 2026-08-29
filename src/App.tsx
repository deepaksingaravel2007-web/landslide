import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { SimulationBanner } from './components/SimulationBanner';
import { SIHGuideModal } from './components/SIHGuideModal';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { CitizenDashboard } from './pages/CitizenDashboard';
import { RiskMonitoringDashboard } from './pages/RiskMonitoringDashboard';
import { GisMapPage } from './pages/GisMapPage';
import { AIPredictionPage } from './pages/AIPredictionPage';
import { CitizenReportPage } from './pages/CitizenReportPage';
import { ReportHistoryPage } from './pages/ReportHistoryPage';
import { EarlyWarningPage } from './pages/EarlyWarningPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { SafeZonesPage } from './pages/SafeZonesPage';
import { AuthorityDashboard } from './pages/AuthorityDashboard';
import { AlertManagementPage } from './pages/AlertManagementPage';
import { IncidentManagementPage } from './pages/IncidentManagementPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';
import { MethodologyPage } from './pages/MethodologyPage';

const AppContent: React.FC = () => {
  const { currentPage, isPresentationMode, setIsPresentationMode } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] flex flex-col font-sans selection:bg-red-600 selection:text-white">
      {/* Top Navigation */}
      <Navbar onToggleSidebar={() => setSidebarOpen(prev => !prev)} />

      {/* Live SIH Simulation Banner */}
      <SimulationBanner />

      <div className="flex-1 flex overflow-hidden">
        {/* Responsive Sidebar (shown unless on login) */}
        {currentPage !== 'login' && (
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto w-full">
          {currentPage === 'landing' && <LandingPage />}
          {currentPage === 'login' && <LoginPage />}
          {currentPage === 'citizen-dashboard' && <CitizenDashboard />}
          {currentPage === 'risk-monitoring' && <RiskMonitoringDashboard />}
          {currentPage === 'gis-map' && <GisMapPage />}
          {currentPage === 'ai-prediction' && <AIPredictionPage />}
          {currentPage === 'report-incident' && <CitizenReportPage />}
          {currentPage === 'report-history' && <ReportHistoryPage />}
          {currentPage === 'early-warning' && <EarlyWarningPage />}
          {currentPage === 'notifications' && <NotificationsPage />}
          {currentPage === 'safe-zones' && <SafeZonesPage />}
          {currentPage === 'authority-dashboard' && <AuthorityDashboard />}
          {currentPage === 'alert-management' && <AlertManagementPage />}
          {currentPage === 'incident-management' && <IncidentManagementPage />}
          {currentPage === 'analytics' && <AnalyticsPage />}
          {currentPage === 'settings' && <SettingsPage />}
          {currentPage === 'methodology' && <MethodologyPage />}
        </main>
      </div>

      {/* Sophisticated Dark Telemetry Status Footer */}
      <footer className="h-10 border-t border-[#222] bg-[#0a0a0a] px-4 sm:px-6 flex items-center justify-between text-[11px] text-gray-500 font-mono shrink-0">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-gray-400">System Status: Nominal (142 sensors active)</span>
          </div>
          <div className="hidden sm:block">Last Sync: 10:42:15 IST</div>
          <div className="hidden md:block">Satellite: INSAT-3DR Synced</div>
        </div>
        <div className="text-gray-400">LG-CORE v1.0.4 Prototype</div>
      </footer>

      {/* SIH Walkthrough Modal */}
      <SIHGuideModal isOpen={isPresentationMode} onClose={() => setIsPresentationMode(false)} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
