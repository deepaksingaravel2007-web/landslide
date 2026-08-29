import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';
import { RiskLevel } from '../types';

interface RiskBadgeProps {
  level: RiskLevel;
  score?: number;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
  pulse?: boolean;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({
  level,
  score,
  showIcon = true,
  size = 'md',
  pulse = false
}) => {
  let bgClasses = '';
  let textClasses = '';
  let borderClasses = '';
  let IconComponent = CheckCircle;

  switch (level) {
    case 'LOW':
      bgClasses = 'bg-green-950/30';
      textClasses = 'text-green-400';
      borderClasses = 'border-green-800/40';
      IconComponent = CheckCircle;
      break;
    case 'MODERATE':
      bgClasses = 'bg-yellow-950/30';
      textClasses = 'text-yellow-400';
      borderClasses = 'border-yellow-800/40';
      IconComponent = AlertCircle;
      break;
    case 'HIGH':
      bgClasses = 'bg-orange-950/40';
      textClasses = 'text-orange-400';
      borderClasses = 'border-orange-800/50';
      IconComponent = AlertTriangle;
      break;
    case 'CRITICAL':
      bgClasses = 'bg-red-950/40';
      textClasses = 'text-red-400';
      borderClasses = 'border-red-900/60';
      IconComponent = ShieldAlert;
      break;
  }

  const sizeClasses = {
    sm: 'text-[10px] px-1.5 py-0.5 gap-1',
    md: 'text-[11px] px-2.5 py-0.5 gap-1.5 font-semibold',
    lg: 'text-xs px-3 py-1 gap-2 font-bold tracking-wide'
  }[size];

  const iconSizes = {
    sm: 11,
    md: 13,
    lg: 15
  }[size];

  return (
    <span
      className={`inline-flex items-center rounded border font-mono tracking-tight uppercase transition-all shadow-sm ${bgClasses} ${textClasses} ${borderClasses} ${sizeClasses} ${
        pulse && level === 'CRITICAL' ? 'animate-pulse ring-1 ring-red-500/50' : ''
      }`}
    >
      {showIcon && <IconComponent size={iconSizes} className="shrink-0" />}
      <span>{level}</span>
      {score !== undefined && (
        <span className="opacity-80 font-mono text-[0.9em] font-normal border-l border-current/30 pl-1.5 ml-0.5">
          {score}/100
        </span>
      )}
    </span>
  );
};
