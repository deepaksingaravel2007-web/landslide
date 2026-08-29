import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Fingerprint,
  Globe,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  User,
  UserCheck,
  UserPlus
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';

export const LoginPage: React.FC = () => {
  const { user, setUser, setCurrentPage } = useApp();

  // Mode: 'SIGN_IN' vs 'REGISTER'
  const [authMode, setAuthMode] = useState<'SIGN_IN' | 'REGISTER'>('SIGN_IN');
  const [selectedRole, setSelectedRole] = useState<UserRole>(user.role || 'CITIZEN');

  // Form states
  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [department, setDepartment] = useState(user.department || '');
  const [badgeNumber, setBadgeNumber] = useState(user.badgeNumber || '');
  const [jurisdiction, setJurisdiction] = useState(user.jurisdiction || 'Nilgiris District & Western Ghats');
  const [rememberMe, setRememberMe] = useState(true);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Demo Profiles Handler
  const handleDemoPreset = (preset: 'CITIZEN' | 'EOC_OFFICER' | 'NDRF_COMMANDER' | 'GEOLOGIST') => {
    setAuthMode('SIGN_IN');
    if (preset === 'CITIZEN') {
      setSelectedRole('CITIZEN');
      setName('Ananya Sharma');
      setEmail('ananya.sharma@example.com');
      setPhone('+91 98421 78901');
      setDepartment('Local Resident & Eco-Tourism Coordinator');
      setBadgeNumber('');
      setJurisdiction('Nilgiris & Kodaikanal Mountain Zone');
      setPassword('citizen@safe2026');
    } else if (preset === 'EOC_OFFICER') {
      setSelectedRole('AUTHORITY');
      setName('Dr. Vikramaditya Joshi');
      setEmail('v.joshi@sdma.gov.in');
      setPhone('+91 94432 11002');
      setDepartment('State Disaster Management Authority (SDMA EOC)');
      setBadgeNumber('SDMA-EOC-884');
      setJurisdiction('Western Ghats & Himalayas Emergency Grid');
      setPassword('sdma#command2026');
    } else if (preset === 'NDRF_COMMANDER') {
      setSelectedRole('AUTHORITY');
      setName('Commandant Rajesh Rawat');
      setEmail('r.rawat@ndrf.gov.in');
      setPhone('+91 98110 54321');
      setDepartment('National Disaster Response Force (NDRF 4th Bn)');
      setBadgeNumber('NDRF-BAT-442');
      setJurisdiction('Himachal, Uttarakhand & Western Ghats Sector');
      setPassword('ndrf#battalion442');
    } else if (preset === 'GEOLOGIST') {
      setSelectedRole('AUTHORITY');
      setName('Prof. M. Kalyanasundaram');
      setEmail('m.kalyan@gsi.gov.in');
      setPhone('+91 97890 23456');
      setDepartment('Geological Survey of India (Landslide Division)');
      setBadgeNumber('GSI-SCI-109');
      setJurisdiction('National Geohazard & InSAR Telemetry Grid');
      setPassword('gsi#geotech109');
    }

    setNotification({
      type: 'success',
      message: `Selected ${preset.replace('_', ' ')} profile credentials.`
    });
  };

  // Submit Handler
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setUser({
        role: selectedRole,
        name: name.trim() || (selectedRole === 'AUTHORITY' ? 'Disaster Response Officer' : 'Local Resident'),
        email: email.trim() || `${selectedRole.toLowerCase()}@landslideguard.ai`,
        department: selectedRole === 'AUTHORITY' ? department : undefined,
        badgeNumber: selectedRole === 'AUTHORITY' ? badgeNumber : undefined,
        jurisdiction: jurisdiction.trim() || 'Western Ghats Sector',
        isAuthenticated: true
      });

      setIsSubmitting(false);
      setNotification({
        type: 'success',
        message:
          authMode === 'REGISTER'
            ? `Account successfully created! Logged in as ${name} (${selectedRole}).`
            : `Welcome back, ${name}! Signed in with ${selectedRole} clearance.`
      });

      setTimeout(() => {
        if (selectedRole === 'AUTHORITY') {
          setCurrentPage('authority-dashboard');
        } else {
          setCurrentPage('citizen-dashboard');
        }
      }, 700);
    }, 450);
  };

  const handleLogout = () => {
    setUser({
      role: 'CITIZEN',
      name: 'Guest Resident',
      email: 'guest@landslideguard.ai',
      jurisdiction: 'Western Ghats Sector 4',
      isAuthenticated: false
    });
    setName('');
    setEmail('');
    setBadgeNumber('');
    setDepartment('');
    setNotification({
      type: 'success',
      message: 'You have been signed out. Switched to Guest Resident mode.'
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-8 space-y-8 animate-in fade-in duration-200">
      {/* Top Breadcrumb / Title */}
      <div className="text-center space-y-2.5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
          <ShieldCheck size={14} className="text-blue-400" />
          <span>Multi-Tier Authentication & Access Portal</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          {authMode === 'SIGN_IN' ? 'Sign In to LandslideGuard AI' : 'Create an Early Warning Account'}
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
          Access customized hazard risk maps, receive priority disaster broadcasts, submit geo-tagged hazard reports, or dispatch emergency response teams.
        </p>
      </div>

      {/* Notification Toast */}
      {notification && (
        <div
          className={`p-3.5 rounded-xl border text-xs flex items-center justify-between gap-3 shadow-lg ${
            notification.type === 'success'
              ? 'bg-emerald-950/50 border-emerald-700/60 text-emerald-300'
              : 'bg-red-950/50 border-red-700/60 text-red-300'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 size={16} className="shrink-0" />
            <span className="font-medium">{notification.message}</span>
          </div>
          <button
            onClick={() => setNotification(null)}
            className="text-xs opacity-70 hover:opacity-100 font-mono underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Currently Logged-in Banner */}
      {user.isAuthenticated && (
        <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                user.role === 'AUTHORITY'
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                  : 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
              }`}
            >
              {user.role === 'AUTHORITY' ? <Shield size={20} /> : <User size={20} />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm sm:text-base">{user.name}</span>
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                    user.role === 'AUTHORITY'
                      ? 'bg-blue-950/70 text-blue-300 border-blue-800'
                      : 'bg-emerald-950/70 text-emerald-300 border-emerald-800'
                  }`}
                >
                  {user.role} ACTIVE
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                {user.email} • {user.department || user.jurisdiction || 'Western Ghats Sector'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (user.role === 'AUTHORITY') {
                  setCurrentPage('authority-dashboard');
                } else {
                  setCurrentPage('citizen-dashboard');
                }
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <span>Go to Dashboard</span>
              <ArrowRight size={13} />
            </button>
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 transition-colors flex items-center gap-1.5"
              title="Sign Out"
            >
              <LogOut size={13} />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Quick 1-Click Persona Shortcuts */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
            <Fingerprint size={14} className="text-blue-400" />
            <span>1-Click Test Personas & Clearances</span>
          </div>
          <span className="text-[11px] text-zinc-400">Click any card to auto-fill</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Preset 1: Citizen */}
          <button
            type="button"
            onClick={() => handleDemoPreset('CITIZEN')}
            className={`p-3.5 rounded-xl border text-left transition-all group ${
              selectedRole === 'CITIZEN' && email === 'ananya.sharma@example.com'
                ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500/40'
                : 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
                <User size={14} />
                <span>Citizen Resident</span>
              </div>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                PUBLIC
              </span>
            </div>
            <div className="font-semibold text-xs text-zinc-100 mt-2">Ananya Sharma</div>
            <div className="text-[11px] text-zinc-400 mt-0.5 truncate">Nilgiris Mountain District</div>
            <div className="text-[10px] text-emerald-400 font-mono mt-1.5">Access: Shelters & Reports</div>
          </button>

          {/* Preset 2: SDMA EOC Lead */}
          <button
            type="button"
            onClick={() => handleDemoPreset('EOC_OFFICER')}
            className={`p-3.5 rounded-xl border text-left transition-all group ${
              selectedRole === 'AUTHORITY' && email === 'v.joshi@sdma.gov.in'
                ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500/40'
                : 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-blue-400 font-bold text-xs">
                <Shield size={14} />
                <span>SDMA EOC Officer</span>
              </div>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800/60">
                EOC AUTH
              </span>
            </div>
            <div className="font-semibold text-xs text-zinc-100 mt-2">Dr. V. Joshi</div>
            <div className="text-[11px] text-zinc-400 mt-0.5 truncate">State Disaster Operations</div>
            <div className="text-[10px] text-blue-400 font-mono mt-1.5">Access: Broadcast Alerts</div>
          </button>

          {/* Preset 3: NDRF Commander */}
          <button
            type="button"
            onClick={() => handleDemoPreset('NDRF_COMMANDER')}
            className={`p-3.5 rounded-xl border text-left transition-all group ${
              selectedRole === 'AUTHORITY' && email === 'r.rawat@ndrf.gov.in'
                ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500/40'
                : 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-red-400 font-bold text-xs">
                <ShieldAlert size={14} />
                <span>NDRF Commander</span>
              </div>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-red-950 text-red-300 border border-red-800/60">
                COMMAND
              </span>
            </div>
            <div className="font-semibold text-xs text-zinc-100 mt-2">Rajesh Rawat</div>
            <div className="text-[11px] text-zinc-400 mt-0.5 truncate">4th Battalion Response</div>
            <div className="text-[10px] text-red-400 font-mono mt-1.5">Access: Incident Triage</div>
          </button>

          {/* Preset 4: GSI Geologist */}
          <button
            type="button"
            onClick={() => handleDemoPreset('GEOLOGIST')}
            className={`p-3.5 rounded-xl border text-left transition-all group ${
              selectedRole === 'AUTHORITY' && email === 'm.kalyan@gsi.gov.in'
                ? 'bg-purple-950/40 border-purple-500 ring-1 ring-purple-500/40'
                : 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-purple-400 font-bold text-xs">
                <Sparkles size={14} />
                <span>GSI Geologist</span>
              </div>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/60">
                SCIENTIFIC
              </span>
            </div>
            <div className="font-semibold text-xs text-zinc-100 mt-2">Prof. M. Kalyan</div>
            <div className="text-[11px] text-zinc-400 mt-0.5 truncate">Geological Survey India</div>
            <div className="text-[10px] text-purple-400 font-mono mt-1.5">Access: Telemetry & AI</div>
          </button>
        </div>
      </div>

      {/* Main Authentication Box */}
      <div className="rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden">
        {/* Sign In vs Register Tabs */}
        <div className="flex items-center border-b border-zinc-800 bg-zinc-900/60">
          <button
            type="button"
            onClick={() => setAuthMode('SIGN_IN')}
            className={`flex-1 py-3.5 px-4 text-xs font-bold flex items-center justify-center gap-2 transition-all border-b-2 ${
              authMode === 'SIGN_IN'
                ? 'text-white border-blue-500 bg-zinc-900'
                : 'text-zinc-400 border-transparent hover:text-zinc-200'
            }`}
          >
            <KeyRound size={15} />
            <span>Sign In to Account</span>
          </button>
          <button
            type="button"
            onClick={() => setAuthMode('REGISTER')}
            className={`flex-1 py-3.5 px-4 text-xs font-bold flex items-center justify-center gap-2 transition-all border-b-2 ${
              authMode === 'REGISTER'
                ? 'text-white border-blue-500 bg-zinc-900'
                : 'text-zinc-400 border-transparent hover:text-zinc-200'
            }`}
          >
            <UserPlus size={15} />
            <span>Register New User / Responder</span>
          </button>
        </div>

        <form onSubmit={handleAuthSubmit} className="p-6 sm:p-8 space-y-6">
          {/* Role Picker */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-300 flex items-center justify-between">
              <span>Select Role Profile</span>
              <span className="text-[11px] text-zinc-400 font-normal font-mono">
                {selectedRole === 'CITIZEN' ? 'Public Safety & Reports' : 'EOC, Alert Broadcast & Triage'}
              </span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole('CITIZEN')}
                className={`p-3.5 rounded-xl border flex items-center justify-center gap-2.5 text-xs font-bold transition-all ${
                  selectedRole === 'CITIZEN'
                    ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-950/50'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                <User size={16} />
                <span>CITIZEN / RESIDENT</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('AUTHORITY')}
                className={`p-3.5 rounded-xl border flex items-center justify-center gap-2.5 text-xs font-bold transition-all ${
                  selectedRole === 'AUTHORITY'
                    ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-950/50'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                <Shield size={16} />
                <span>DISASTER AUTHORITY (EOC)</span>
              </button>
            </div>
          </div>

          {/* Form Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                <User size={13} className="text-zinc-400" />
                <span>Full Name</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Ananya Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-colors"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                <Mail size={13} className="text-zinc-400" />
                <span>Official / Personal Email</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="e.g. resident@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-colors"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Lock size={13} className="text-zinc-400" />
                  <span>Password</span>
                </span>
                {authMode === 'SIGN_IN' && (
                  <span className="text-[10px] text-blue-400 hover:underline cursor-pointer">
                    Forgot code?
                  </span>
                )}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-zinc-400 hover:text-zinc-200"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                <Phone size={13} className="text-zinc-400" />
                <span>Emergency Contact Phone</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-colors"
              />
            </div>

            {/* Authority-specific Fields */}
            {selectedRole === 'AUTHORITY' && (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                    <Shield size={13} className="text-blue-400" />
                    <span>Department / Agency</span>
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                    placeholder="e.g. State Disaster Management Authority (SDMA)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                    <BadgeCheck size={13} className="text-blue-400" />
                    <span>Badge / Service Number</span>
                  </label>
                  <input
                    type="text"
                    value={badgeNumber}
                    onChange={e => setBadgeNumber(e.target.value)}
                    placeholder="e.g. SDMA-EOC-884"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-colors font-mono"
                  />
                </div>
              </>
            )}

            {/* Jurisdiction */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                <MapPin size={13} className="text-zinc-400" />
                <span>Assigned Sector / Region</span>
              </label>
              <input
                type="text"
                value={jurisdiction}
                onChange={e => setJurisdiction(e.target.value)}
                placeholder="e.g. Nilgiris Mountain District & Ghat Sector 4"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 transition-colors"
              />
            </div>
          </div>

          {/* Remember me & terms */}
          <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
                className="rounded bg-zinc-900 border-zinc-800 text-blue-600 focus:ring-0 w-4 h-4 cursor-pointer"
              />
              <span>Keep me signed in on this station</span>
            </label>
            <span className="text-[11px] text-zinc-400 font-mono">TLS 256-bit Encrypted</span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-950/50 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <UserCheck size={16} />
                <span>
                  {authMode === 'SIGN_IN'
                    ? `Authenticate as ${selectedRole}`
                    : `Create & Launch ${selectedRole} Account`}
                </span>
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Info & Clearance Security Level */}
      <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-xs text-zinc-400 space-y-2">
        <div className="flex items-center gap-2 text-zinc-200 font-semibold">
          <Shield size={14} className="text-blue-400" />
          <span>Role & Clearance Policies</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] leading-relaxed">
          <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800">
            <strong className="text-zinc-200">Citizen Access:</strong> Real-time risk maps, nearest safe relief shelters, personal hazard reporting, automated weather warning feeds, and SMS notification preferences.
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800">
            <strong className="text-blue-300">Authority Access:</strong> Emergency Operations Center (EOC) Command, AI threshold weighting, mass SMS / siren broadcasts, citizen report verification, and NDRF team dispatch.
          </div>
        </div>
      </div>
    </div>
  );
};
