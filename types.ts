export interface VibrationDataPoint {
  timestamp: number;
  x: number;
  y: number;
  z: number;
}

export interface VibrationIndicators {
  rms: number;
  vdv: number;
  a8?: number;
}

export enum ComplianceLevel {
  Safe = 'SAFE',
  Warning = 'WARNING',
  Danger = 'DANGER',
}

export interface Session {
  id: string;
  startTime: number;
  endTime: number | null;
  location: string;
  tag: string;
  data: VibrationDataPoint[];
  indicators: VibrationIndicators | null;
  complianceLevel: ComplianceLevel | null;
}

export type View = 'monitor' | 'sessions' | 'settings';