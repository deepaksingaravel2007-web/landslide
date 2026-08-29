import React, { useState } from 'react';
import {
  Activity,
  Bell,
  CheckCheck,
  ChevronRight,
  HelpCircle,
  Menu,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  User,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RiskBadge } from './RiskBadge';

export const Navbar: React.FC<{ onToggleSidebar?: () => void }> = ({ onToggleSidebar }) => {
  const {
    setCurrentPage,
    user,
    switchRole,
    notifications,
    unreadNotificationCount,
    simulation,
    runEmergencySimulation,
    resetSimulation,
    setIsPresentationMode,
    handleNotificationClick,
    markAllRead
  } = useApp();

  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showDemoInfo, setShowDemoInfo] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur text-zinc-100 flex items-center shrink-0">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Left Brand & Mobile Toggle */}
        <div className="flex items-center gap-3">
          {onToggleSidebar && (
            <button
              type="button"
              onClick={onToggleSidebar}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 lg:hidden focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              <Menu size={20} />
            </button>
          )}

          <button
            onClick={() => setCurrentPage('landing')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center font-bold text-white shadow-md shadow-red-950/50 shrink-0 transition-transform group-hover:scale-105">
              LG
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-white leading-none">
                  LandslideGuard <span className="text-red-500">AI</span>
                </h1>
                <span className="hidden md:inline-block text-[9px] uppercase font-mono font-semibold tracking-wider px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  SIH 2026
                </span>
              </div>
              <p className="text-[10px] text-zinc-400 uppercase tracking-widest mt-1 hidden sm:block">
                Early Warning & Geotechnical Command
              </p>
            </div>
          </button>

          {/* SIMULATION & DEMO STATUS BADGE */}
          {simulation.active ? (
            <div className="flex items-center gap-2 px-3 py-1 bg-red-950/40 border border-red-800/60 rounded-full">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[11px] font-semibold text-red-400 uppercase tracking-wide font-mono">
                SIMULATION: STEP {simulation.step}/5
              </span>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setShowDemoInfo(!showDemoInfo)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-zinc-900 text-zinc-300 border border-zinc-800 hover:text-white hover:border-zinc-700 transition-colors"
                title="Click for dataset transparency details"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="tracking-wide">TELEMETRY LIVE</span>
                <HelpCircle size={11} className="opacity-60" />
              </button>

              {showDemoInfo && (
                <div className="absolute left-0 top-9 w-80 p-4 bg-zinc-900 border border-zinc-700/80 rounded-xl shadow-2xl z-50 text-xs text-zinc-300 space-y-2.5 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between text-white font-semibold border-b border-zinc-800 pb-2">
                    <span className="uppercase text-[11px] tracking-wider text-zinc-400 font-mono">System Architecture</span>
                    <button onClick={() => setShowDemoInfo(false)} className="text-zinc-400 hover:text-white">
                      <X size={14} />
                    </button>
                  </div>
                  <p className="text-zinc-300 text-xs leading-relaxed">
                    Sensor values are geotechnical simulation inputs for Western Ghats and Himalayan sectors calibrated to GSI safety standards.
                  </p>
                  <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-blue-400 space-y-1">
                    <div>• Deterministic Scoring: Active</div>
                    <div>• Gemini AI Reasoning: Connected</div>
                    <div>• Leaflet GIS Threat Mapping: Operational</div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* SIH Presentation Tour */}
          <button
            onClick={() => setIsPresentationMode(true)}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 transition-colors"
          >
            <Sparkles size={13} className="text-amber-400" />
            <span>SIH Tour</span>
          </button>

          {/* Simulation Toggle */}
          {!simulation.active ? (
            <button
              onClick={runEmergencySimulation}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-md shadow-red-950/40 transition-all hover:scale-[1.02]"
            >
              <Play size={12} className="fill-white" />
              <span className="hidden sm:inline">Simulate Hazard</span>
              <span className="sm:hidden">Sim</span>
            </button>
          ) : (
            <button
              onClick={() => resetSimulation()}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700 transition-colors"
              title="Reset Simulation to normal baseline"
            >
              <RotateCcw size={12} />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}

          {/* Role Switcher Pill */}
          <div className="flex items-center bg-zinc-900 p-1 rounded-lg border border-zinc-800 text-xs font-medium">
            <button
              onClick={() => switchRole('CITIZEN')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                user.role === 'CITIZEN'
                  ? 'bg-zinc-800 text-white font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <User size={13} />
              <span className="hidden sm:inline text-[11px]">Citizen</span>
            </button>
            <button
              onClick={() => switchRole('AUTHORITY')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                user.role === 'AUTHORITY'
                  ? 'bg-blue-600 text-white font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Shield size={13} />
              <span className="hidden sm:inline text-[11px]">Authority</span>
            </button>
          </div>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifDropdown(!showNotifDropdown)}
              className="relative p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800 transition-colors"
              aria-label="View notifications"
            >
              <Bell size={17} />
              {unreadNotificationCount > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-red-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {unreadNotificationCount}
                </span>
              )}
            </button>

            {/* Notification Popover Dropdown */}
            {showNotifDropdown && (
              <div className="absolute right-0 top-11 w-80 sm:w-96 bg-zinc-900 border border-zinc-700/80 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                <div className="p-3 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell size={14} className="text-red-500" />
                    <span className="font-bold text-xs text-white uppercase tracking-wide">Emergency Alerts Feed</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-950/60 text-red-400 font-mono border border-red-900/60">
                      {unreadNotificationCount} new
                    </span>
                  </div>
                  {unreadNotificationCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-[11px] text-zinc-400 hover:text-blue-400 flex items-center gap-1 transition-colors"
                    >
                      <CheckCheck size={12} />
                      <span>Mark all read</span>
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-zinc-800/60">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-zinc-500 font-mono">
                      No notifications currently.
                    </div>
                  ) : (
                    notifications.slice(0, 6).map(notif => (
                      <div
                        key={notif.id}
                        onClick={() => {
                          handleNotificationClick(notif);
                          setShowNotifDropdown(false);
                        }}
                        className={`p-3 text-xs hover:bg-zinc-800/60 cursor-pointer transition-colors ${
                          !notif.read ? 'bg-red-950/20 border-l-2 border-red-500' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="font-semibold text-zinc-200">{notif.title}</span>
                          {notif.severity && (
                            <RiskBadge level={notif.severity} size="sm" showIcon={false} />
                          )}
                        </div>
                        <p className="text-zinc-400 line-clamp-2 leading-relaxed text-[11px]">{notif.message}</p>
                        <div className="mt-1.5 text-[10px] text-zinc-500 font-mono flex items-center justify-between">
                          <span>{new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          <span className="text-blue-400 flex items-center gap-0.5">
                            View <ChevronRight size={10} />
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-2.5 bg-zinc-950 border-t border-zinc-800 text-center">
                  <button
                    onClick={() => {
                      setCurrentPage('notifications');
                      setShowNotifDropdown(false);
                    }}
                    className="text-xs text-blue-400 hover:text-blue-300 font-semibold py-1 w-full block transition-colors"
                  >
                    View All Notifications ({notifications.length})
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar Tag & Login Trigger */}
          <button
            onClick={() => setCurrentPage('login')}
            className="flex items-center gap-2.5 pl-2.5 py-1 pr-1.5 rounded-xl hover:bg-zinc-900 border border-transparent hover:border-zinc-800 transition-all text-left group focus:outline-none"
            title="Manage Profile, Switch Account, or Sign In"
          >
            <div className="hidden sm:block text-right">
              <p className="text-[11px] font-semibold text-white group-hover:text-blue-400 leading-none transition-colors">
                {user.name ? user.name.split(' ')[0] : 'Sign In'}
              </p>
              <p className="text-[9px] text-zinc-400 uppercase tracking-widest mt-0.5 font-mono">
                {user.isAuthenticated ? user.role : 'Guest'}
              </p>
            </div>
            <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-bold transition-transform group-hover:scale-105 ${
              user.role === 'AUTHORITY'
                ? 'bg-blue-600/20 text-blue-400 border-blue-500/40'
                : 'bg-zinc-800 text-zinc-200 border-zinc-700'
            }`}>
              {user.name ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2) : <User size={14} />}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

