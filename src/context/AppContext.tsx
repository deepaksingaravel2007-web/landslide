import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  advanceSimulation,
  createAlert as apiCreateAlert,
  fetchAlerts,
  fetchCitizenReports,
  fetchLocations,
  fetchNotifications,
  fetchSafeZones,
  fetchSystemConfig,
  markAllNotificationsAsRead,
  markNotificationAsRead,
  resetEmergencySimulation,
  startEmergencySimulation,
  updateAlertStatus as apiUpdateAlertStatus,
  updateReportStatus as apiUpdateReportStatus
} from '../services/api';
import {
  AppNotification,
  CitizenReport,
  EarlyWarningAlert,
  LocationZone,
  SafeZone,
  UserRole,
  UserSession
} from '../types';

export type AppPage =
  | 'landing'
  | 'login'
  | 'citizen-dashboard'
  | 'risk-monitoring'
  | 'ai-prediction'
  | 'gis-map'
  | 'report-incident'
  | 'report-history'
  | 'early-warning'
  | 'notifications'
  | 'safe-zones'
  | 'authority-dashboard'
  | 'alert-management'
  | 'incident-management'
  | 'analytics'
  | 'settings'
  | 'methodology';

interface SimulationStatus {
  active: boolean;
  step: number;
  stepName?: string;
  log?: string;
  location?: LocationZone;
}

interface AppContextType {
  currentPage: AppPage;
  setCurrentPage: (page: AppPage) => void;
  user: UserSession;
  setUser: React.Dispatch<React.SetStateAction<UserSession>>;
  switchRole: (role: UserRole) => void;
  locations: LocationZone[];
  selectedLocation: LocationZone | null;
  setSelectedLocation: (loc: LocationZone | null) => void;
  alerts: EarlyWarningAlert[];
  citizenReports: CitizenReport[];
  safeZones: SafeZone[];
  notifications: AppNotification[];
  unreadNotificationCount: number;
  refreshData: () => Promise<void>;
  isLoading: boolean;
  isLiveSync: boolean;
  setIsLiveSync: (v: boolean) => void;
  simulation: SimulationStatus;
  runEmergencySimulation: () => Promise<void>;
  nextSimulationStep: (step?: number) => Promise<void>;
  resetSimulation: () => Promise<void>;
  isPresentationMode: boolean;
  setIsPresentationMode: (v: boolean) => void;
  systemConfig: any;
  handleNotificationClick: (notif: AppNotification) => void;
  markAllRead: () => Promise<void>;
  createAlert: (alertData: any) => Promise<any>;
  updateAlertStatus: (id: string, status: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED', officerName?: string) => Promise<any>;
  updateReportStatus: (id: string, status: 'PENDING' | 'VERIFIED' | 'RESPONDED' | 'REJECTED', officerName?: string, notes?: string) => Promise<any>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEMO_CITIZEN: UserSession = {
  role: 'CITIZEN',
  name: 'Ananya Sharma',
  email: 'ananya.sharma@example.com',
  jurisdiction: 'Nilgiris District, Tamil Nadu',
  isAuthenticated: true
};

const DEMO_AUTHORITY: UserSession = {
  role: 'AUTHORITY',
  name: 'Dr. Vikramaditya Joshi (SDMA Lead)',
  email: 'v.joshi@sdma.gov.in',
  badgeNumber: 'DISASTER-OPS-884',
  department: 'State Disaster Management Authority & EOC',
  jurisdiction: 'Western Ghats & Himalayas Zone',
  isAuthenticated: true
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<AppPage>('landing');
  const [user, setUser] = useState<UserSession>(DEMO_CITIZEN);
  const [locations, setLocations] = useState<LocationZone[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<LocationZone | null>(null);
  const [alerts, setAlerts] = useState<EarlyWarningAlert[]>([]);
  const [citizenReports, setCitizenReports] = useState<CitizenReport[]>([]);
  const [safeZones, setSafeZones] = useState<SafeZone[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLiveSync, setIsLiveSync] = useState(true);
  const [systemConfig, setSystemConfig] = useState<any>(null);
  const [isPresentationMode, setIsPresentationMode] = useState(false);

  const [simulation, setSimulation] = useState<SimulationStatus>({
    active: false,
    step: 0,
    stepName: 'Idle'
  });

  const refreshData = async () => {
    try {
      const [locs, alts, reps, sz, notifs, cfg] = await Promise.all([
        fetchLocations().catch(() => []),
        fetchAlerts().catch(() => []),
        fetchCitizenReports().catch(() => []),
        fetchSafeZones().catch(() => []),
        fetchNotifications().catch(() => ({ notifications: [], unreadCount: 0 })),
        fetchSystemConfig().catch(() => null)
      ]);

      setLocations(locs);
      if (locs.length > 0 && !selectedLocation) {
        setSelectedLocation(locs[0]);
      } else if (selectedLocation) {
        const updated = locs.find(l => l.id === selectedLocation.id);
        if (updated) setSelectedLocation(updated);
      }
      setAlerts(alts);
      setCitizenReports(reps);
      setSafeZones(sz);
      setNotifications(
        (notifs.notifications || []).map((n: any) => ({
          ...n,
          category: n.type || n.category
        }))
      );
      setUnreadNotificationCount(notifs.unreadCount || 0);
      setSystemConfig(cfg);
    } catch (err) {
      console.warn('Data sync warning:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Periodic polling for real-time feel
  useEffect(() => {
    if (!isLiveSync) return;
    const timer = setInterval(() => {
      refreshData();
    }, 12000);
    return () => clearInterval(timer);
  }, [isLiveSync, selectedLocation?.id]);

  const switchRole = (role: UserRole) => {
    if (role === 'AUTHORITY') {
      setUser(DEMO_AUTHORITY);
      if (currentPage === 'citizen-dashboard') {
        setCurrentPage('authority-dashboard');
      }
    } else {
      setUser(DEMO_CITIZEN);
      if (
        currentPage === 'authority-dashboard' ||
        currentPage === 'alert-management' ||
        currentPage === 'incident-management'
      ) {
        setCurrentPage('citizen-dashboard');
      }
    }
  };

  const createAlert = async (alertData: any) => {
    const res = await apiCreateAlert(alertData);
    await refreshData();
    return res;
  };

  const updateAlertStatus = async (
    id: string,
    status: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED',
    officerName?: string
  ) => {
    const res = await apiUpdateAlertStatus(id, status, officerName);
    await refreshData();
    return res;
  };

  const updateReportStatus = async (
    id: string,
    status: 'PENDING' | 'VERIFIED' | 'RESPONDED' | 'REJECTED',
    officerName?: string,
    notes?: string
  ) => {
    const res = await apiUpdateReportStatus(id, status, officerName, notes);
    await refreshData();
    return res;
  };

  const runEmergencySimulation = async () => {
    try {
      const res = await startEmergencySimulation();
      setSimulation({
        active: true,
        step: res.step,
        stepName: res.stepName,
        log: res.log,
        location: res.location
      });
      await refreshData();
      if (res.location) {
        setSelectedLocation(res.location);
      }
    } catch (err) {
      console.error('Failed to run simulation:', err);
    }
  };

  const nextSimulationStep = async (stepNum?: number) => {
    try {
      const res = await advanceSimulation(stepNum);
      setSimulation({
        active: true,
        step: res.step,
        stepName: res.stepName,
        log: res.log,
        location: res.location
      });
      await refreshData();
      if (res.location) {
        setSelectedLocation(res.location);
      }
    } catch (err) {
      console.error('Failed to step simulation:', err);
    }
  };

  const resetSimulation = async () => {
    try {
      await resetEmergencySimulation();
      setSimulation({
        active: false,
        step: 0,
        stepName: 'Reset Complete'
      });
      await refreshData();
    } catch (err) {
      console.error('Failed to reset simulation:', err);
    }
  };

  const handleNotificationClick = async (notif: AppNotification) => {
    try {
      await markNotificationAsRead(notif.id);
      setNotifications(prev => prev.map(n => (n.id === notif.id ? { ...n, read: true } : n)));
      setUnreadNotificationCount(prev => Math.max(0, prev - 1));
      if (notif.linkTab) {
        setCurrentPage(notif.linkTab as AppPage);
      }
      if (notif.relatedLocationId) {
        const found = locations.find(l => l.id === notif.relatedLocationId);
        if (found) setSelectedLocation(found);
      }
    } catch (e) {
      console.warn('Failed to mark notification read:', e);
    }
  };

  const markAllRead = async () => {
    try {
      await markAllNotificationsAsRead();
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      setUnreadNotificationCount(0);
    } catch (e) {
      console.warn('Failed to mark all read:', e);
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        user,
        setUser,
        switchRole,
        locations,
        selectedLocation,
        setSelectedLocation,
        alerts,
        citizenReports,
        safeZones,
        notifications,
        unreadNotificationCount,
        refreshData,
        isLoading,
        isLiveSync,
        setIsLiveSync,
        simulation,
        runEmergencySimulation,
        nextSimulationStep,
        resetSimulation,
        isPresentationMode,
        setIsPresentationMode,
        systemConfig,
        handleNotificationClick,
        markAllRead,
        createAlert,
        updateAlertStatus,
        updateReportStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
