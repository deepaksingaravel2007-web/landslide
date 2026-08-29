import React, { useState } from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Filter,
  Radio,
  Trash2,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RiskBadge } from '../components/RiskBadge';
import { AppNotification } from '../types';

export const NotificationsPage: React.FC = () => {
  const { notifications, unreadNotificationCount, handleNotificationClick, markAllRead } = useApp();
  const [filterCategory, setFilterCategory] = useState<'ALL' | 'ALERT' | 'REPORT' | 'SYSTEM' | 'SIMULATION'>('ALL');

  const filteredNotifications = notifications.filter(n => {
    if (filterCategory === 'ALL') return true;
    return n.category === filterCategory;
  });

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
              Push Notification Center
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span className="text-xs text-gray-400">{unreadNotificationCount} Unread</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            System & Emergency Notifications
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Real-time disaster advisories, citizen report submissions, and automated telemetry alerts.
          </p>
        </div>

        {unreadNotificationCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111] hover:bg-[#1a1a1a] text-blue-400 border border-[#333] text-xs font-semibold transition-colors"
          >
            <CheckCheck size={14} />
            <span>Mark All Read</span>
          </button>
        )}
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto">
        {(['ALL', 'ALERT', 'REPORT', 'SYSTEM', 'SIMULATION'] as const).map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
              filterCategory === cat
                ? 'bg-blue-600 text-white border-blue-500 shadow'
                : 'bg-[#0c0c0c] text-gray-400 border-[#222] hover:text-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="p-12 rounded-2xl bg-[#0c0c0c] border border-[#222] text-center text-xs text-gray-400 space-y-2">
            <Bell size={28} className="mx-auto text-gray-600" />
            <p>No notifications matching this category.</p>
          </div>
        ) : (
          filteredNotifications.map(notif => (
            <div
              key={notif.id}
              onClick={() => handleNotificationClick(notif)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 relative group shadow-md ${
                !notif.read
                  ? 'bg-blue-950/20 border-blue-500/50 hover:bg-blue-950/30'
                  : 'bg-[#0c0c0c] border-[#222] hover:bg-[#141414]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  {!notif.read && <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />}
                  <span className="text-[10px] font-mono font-bold uppercase text-gray-400 bg-[#050505] px-2 py-0.5 rounded border border-[#222]">
                    {notif.category}
                  </span>
                  <h3 className="font-bold text-sm text-gray-100 group-hover:text-blue-300 transition-colors">
                    {notif.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {notif.severity && <RiskBadge level={notif.severity} size="sm" showIcon={false} />}
                  <span className="text-[11px] font-mono text-gray-500">
                    {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed pl-4">
                {notif.message}
              </p>

              <div className="flex items-center justify-between pl-4 pt-1 text-[10px] text-gray-500">
                <span>Notification ID: {notif.id}</span>
                {notif.linkTab && (
                  <span className="text-blue-400 font-medium flex items-center gap-0.5">
                    Click to inspect {notif.linkTab} &rarr;
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
