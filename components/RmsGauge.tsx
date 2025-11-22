
import React from 'react';
import { ComplianceLevel } from '../types';
import { Icon } from './Icon';

interface RmsGaugeProps {
  rms: number;
  complianceLevel: ComplianceLevel;
}

const RmsGauge: React.FC<RmsGaugeProps> = ({ rms, complianceLevel }) => {
  const getGaugeColor = () => {
    switch (complianceLevel) {
      case ComplianceLevel.Safe:
        return 'url(#safeGradient)';
      case ComplianceLevel.Warning:
        return 'url(#warningGradient)';
      case ComplianceLevel.Danger:
        return 'url(#dangerGradient)';
      default:
        return 'url(#safeGradient)';
    }
  };

  const getProgress = () => {
    // This scales the progress bar non-linearly for better visual effect.
    if (rms < 0.8) return rms / 0.8 * 0.5;
    if (rms < 1.5) return 0.5 + (rms - 0.8) / 0.7 * 0.3;
    return Math.min(0.8 + (rms - 1.5) / 2.0 * 0.2, 1);
  };

  const circumference = 2 * Math.PI * 52;
  const offset = circumference - getProgress() * circumference;

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
        <defs>
            <linearGradient id="safeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#48BB78" />
                <stop offset="100%" stopColor="#38A169" />
            </linearGradient>
            <linearGradient id="warningGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F6E05E" />
                <stop offset="100%" stopColor="#D69E2E" />
            </linearGradient>
            <linearGradient id="dangerGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F56565" />
                <stop offset="100%" stopColor="#C53030" />
            </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke="#4A5568"
          strokeWidth="10"
          fill="transparent"
        />
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke={getGaugeColor()}
          strokeWidth="10"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-xs text-gray-400">Current RMS</p>
        <p className="text-4xl font-bold text-white">{rms.toFixed(2)}</p>
        <p className="text-sm text-gray-400">m/s²</p>
        {complianceLevel !== 'SAFE' && (
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gray-700 p-1 rounded-full">
            <Icon name="warning" size={16} className={complianceLevel === 'WARNING' ? 'text-yellow-400' : 'text-red-500'}/>
          </div>
        )}
      </div>
    </div>
  );
};

export default RmsGauge;
