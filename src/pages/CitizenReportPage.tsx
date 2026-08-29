import React, { useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ChevronRight,
  Crosshair,
  FileCheck,
  Image as ImageIcon,
  Info,
  MapPin,
  Send,
  ShieldAlert,
  Sparkles,
  Upload,
  User,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { submitCitizenReport } from '../services/api';
import { RiskBadge } from '../components/RiskBadge';

export const CitizenReportPage: React.FC = () => {
  const { user, locations, refreshData, setCurrentPage } = useApp();

  const [reporterName, setReporterName] = useState(user.name || '');
  const [reporterPhone, setReporterPhone] = useState('');

  React.useEffect(() => {
    if (user.name) setReporterName(user.name);
  }, [user.name]);
  const [locationName, setLocationName] = useState(locations[0]?.name || 'Nilgiris Upper Ridge');
  const [lat, setLat] = useState(locations[0]?.lat || 11.41);
  const [lng, setLng] = useState(locations[0]?.lng || 76.7);
  const [incidentType, setIncidentType] = useState('Ground crack');
  const [severity, setSeverity] = useState<'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL'>('HIGH');
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReport, setSubmittedReport] = useState<any | null>(null);
  const [error, setError] = useState('');

  const incidentTypes = [
    'Ground crack',
    'Soil erosion & gullying',
    'Rockfall / Boulders',
    'Debris slide / Mudflow',
    'Road blockage / Retaining wall failure',
    'Sudden water seepage from slope',
    'Tilted trees / Power poles',
    'Other hazard'
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        setLat(Number(pos.coords.latitude.toFixed(4)));
        setLng(Number(pos.coords.longitude.toFixed(4)));
      },
      err => {
        console.warn('Geolocation failed:', err);
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const newReport = await submitCitizenReport({
        reporterName: reporterName || 'Anonymous Citizen',
        reporterPhone,
        reporterRole: user.role,
        locationName,
        lat,
        lng,
        incidentType,
        severity,
        description,
        imageUrl: imagePreview || undefined
      });

      setSubmittedReport(newReport);
      await refreshData();
    } catch (err: any) {
      setError(err.message || 'Failed to submit report');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8 pb-12">
      {/* Top Header */}
      <div className="border-b border-[#222] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
            Crowdsourced Hazard Surveillance
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
          <span className="text-xs text-gray-400">AI Vision Verification Pipeline</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Report Landslide or Slope Anomaly
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
          Submit observed ground cracks, rockfalls, or road blockages. Submissions are instantly analyzed by Gemini Vision AI and routed to District Disaster Authorities.
        </p>
      </div>

      {submittedReport ? (
        <div className="p-6 rounded-3xl bg-[#0c0c0c] border border-green-500/50 space-y-5 shadow-2xl animate-in zoom-in-95 duration-200">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-green-950/40 text-green-400 border border-green-700/60">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Incident Report Dispatched Successfully</h2>
              <div className="text-xs text-green-400 font-mono">
                Report ID: {submittedReport.id} | Timestamp: {new Date(submittedReport.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed">
            Your field report has been logged in the State Disaster Management registry. Emergency field verification teams and local village panchayat monitors have been alerted.
          </p>

          {/* AI Vision Assessment Preview */}
          {submittedReport.aiAssessment && (
            <div className="p-4 rounded-xl bg-[#050505] border border-[#222] space-y-2 text-xs">
              <div className="flex items-center gap-2 text-blue-300 font-bold">
                <Sparkles size={15} className="text-yellow-400" />
                <span>AI Vision & Geotechnical Preliminary Assessment</span>
              </div>
              <div className="text-gray-300 leading-relaxed">
                <strong>Preliminary Summary:</strong> {submittedReport.aiAssessment.summary}
              </div>
              <div className="flex items-center gap-2 text-[11px] text-gray-400 font-mono pt-1">
                <span>Calculated Threat Level:</span>
                <RiskBadge level={submittedReport.aiAssessment.calculatedSeverity} size="sm" />
                <span>Confidence: {Math.round(submittedReport.aiAssessment.confidence * 100)}%</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => {
                setSubmittedReport(null);
                setDescription('');
                setImagePreview(null);
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#1a1a1a] text-gray-200 hover:bg-[#222] transition-colors"
            >
              Submit Another Report
            </button>
            <button
              onClick={() => setCurrentPage('report-history')}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-colors flex items-center gap-1.5 shadow"
            >
              <FileCheck size={14} />
              <span>View in Citizen Reports History</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 rounded-3xl bg-[#0c0c0c] border border-[#222] space-y-6 shadow-xl">
          {error && (
            <div className="p-3 rounded-xl bg-red-950/40 border border-red-800 text-red-300 text-xs flex items-center gap-2">
              <AlertTriangle size={15} />
              <span>{error}</span>
            </div>
          )}

          {/* Incident Type Grid */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-300">Hazard / Incident Classification</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {incidentTypes.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setIncidentType(t)}
                  className={`p-2.5 rounded-xl text-xs font-medium text-left border transition-all ${
                    incidentType === t
                      ? 'bg-blue-950/30 border-blue-500 text-blue-300 font-semibold ring-1 ring-blue-500/40 shadow-sm'
                      : 'bg-[#050505] border-[#222] text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Severity Level Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-300">Observed Urgency / Severity</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['LOW', 'MODERATE', 'HIGH', 'CRITICAL'] as const).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSeverity(lvl)}
                  className={`p-2.5 rounded-xl text-xs font-mono font-bold text-center border transition-all ${
                    severity === lvl
                      ? lvl === 'CRITICAL'
                        ? 'bg-red-600 text-white border-red-500 shadow-md'
                        : lvl === 'HIGH'
                        ? 'bg-orange-600 text-white border-orange-500 shadow-md'
                        : lvl === 'MODERATE'
                        ? 'bg-amber-600 text-white border-amber-500 shadow-md'
                        : 'bg-green-600 text-white border-green-500 shadow-md'
                      : 'bg-[#050505] border-[#222] text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Location & GPS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300">Location Landmark / Sector</label>
              <input
                type="text"
                required
                value={locationName}
                onChange={e => setLocationName(e.target.value)}
                placeholder="e.g. Ooty Ghat Road Hairpin 7"
                className="w-full px-3.5 py-2 rounded-lg bg-[#050505] border border-[#222] text-gray-100 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-gray-300">GPS Coordinates (Lat, Lng)</label>
                <button
                  type="button"
                  onClick={handleLocateMe}
                  className="text-[11px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  <Crosshair size={12} />
                  <span>Use Device GPS</span>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  step="0.0001"
                  value={lat}
                  onChange={e => setLat(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-[#050505] border border-[#222] text-gray-100 text-xs font-mono focus:outline-none focus:border-blue-500"
                  placeholder="Latitude"
                />
                <input
                  type="number"
                  step="0.0001"
                  value={lng}
                  onChange={e => setLng(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-[#050505] border border-[#222] text-gray-100 text-xs font-mono focus:outline-none focus:border-blue-500"
                  placeholder="Longitude"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300">Incident Details & Ground Observations</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe crack width, ongoing mud flow, road blockage, sounds of rock movement, or tilted utility poles..."
              className="w-full px-3.5 py-2 rounded-lg bg-[#050505] border border-[#222] text-gray-100 text-xs focus:outline-none focus:border-blue-500 leading-relaxed"
            />
          </div>

          {/* Photo Upload & AI Vision Preview */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Camera size={14} className="text-blue-400" />
                <span>Upload Field Photograph (AI Vision Enabled)</span>
              </span>
              <span className="text-[10px] text-gray-500 font-mono">PNG, JPG up to 10MB</span>
            </label>

            {imagePreview ? (
              <div className="relative rounded-2xl overflow-hidden border border-blue-500/40 max-w-sm">
                <img src={imagePreview} alt="Field observation" className="w-full h-48 object-cover" />
                <button
                  type="button"
                  onClick={() => setImagePreview(null)}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-[#0c0c0c]/90 text-gray-300 hover:text-white"
                >
                  <X size={14} />
                </button>
                <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-[#050505]/90 border border-blue-500/40 text-[10px] font-mono text-blue-300 flex items-center gap-1">
                  <Sparkles size={11} className="text-yellow-400" />
                  <span>Ready for Gemini Multimodal Analysis</span>
                </div>
              </div>
            ) : (
              <label className="border-2 border-dashed border-[#222] hover:border-blue-500/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#050505] transition-colors">
                <div className="p-3 rounded-xl bg-[#0c0c0c] border border-[#222] text-blue-400">
                  <Upload size={20} />
                </div>
                <div className="text-center">
                  <div className="text-xs font-semibold text-gray-200">Click to upload or drag photograph here</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">Captures slope fissures, rockslides, or culvert overflow</div>
                </div>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>

          {/* Reporter Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#222]">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-gray-300">Reporter Name</label>
                <button
                  type="button"
                  onClick={() => setCurrentPage('login')}
                  className="text-[10px] text-blue-400 hover:text-blue-300 underline font-mono"
                >
                  Switch Profile
                </button>
              </div>
              <input
                type="text"
                value={reporterName}
                onChange={e => setReporterName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-[#050505] border border-[#222] text-gray-100 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300">Contact Phone (Optional for SMS updates)</label>
              <input
                type="tel"
                value={reporterPhone}
                onChange={e => setReporterPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2 rounded-lg bg-[#050505] border border-[#222] text-gray-100 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Send size={15} />
            <span>{isSubmitting ? 'Analyzing & Transmitting Incident...' : 'Submit Incident Report to EOC'}</span>
          </button>
        </form>
      )}
    </div>
  );
};
