import { useState, useEffect, useRef, useCallback } from 'react';
// FIX: Import ComplianceLevel as a value to access its members, and other interfaces as types.
import { ComplianceLevel } from '../types';
import type { Session, VibrationDataPoint, VibrationIndicators } from '../types';
import { SAMPLING_RATE_HZ, UI_UPDATE_INTERVAL_MS, DATA_GENERATION_INTERVAL_MS, CHART_DATA_POINTS, SAFE_THRESHOLD, WARNING_THRESHOLD } from '../constants';
import { saveSession } from '../services/dataService';

const useVibrationData = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [chartData, setChartData] = useState<VibrationDataPoint[]>([]);
  
  const dataIntervalRef = useRef<number | null>(null);
  const uiIntervalRef = useRef<number | null>(null);
  const dataBufferRef = useRef<VibrationDataPoint[]>([]);

  const evaluateCompliance = (rmsWeighted: number, durationMillis: number): { compliance: ComplianceLevel; a8: number } => {
    const T0 = 8 * 3600 * 1000; // 8 hours in milliseconds
    const T = durationMillis;
    // FIX: Use ComplianceLevel enum member instead of string literal for type safety.
    if (T === 0) return { compliance: ComplianceLevel.Safe, a8: 0 };
    const A8 = rmsWeighted * Math.sqrt(T / T0);

    let compliance: ComplianceLevel;
    // FIX: Use ComplianceLevel enum member instead of string literal for type safety.
    if (A8 < SAFE_THRESHOLD) {
        compliance = ComplianceLevel.Safe;
    // FIX: Use ComplianceLevel enum member instead of string literal for type safety.
    } else if (A8 < WARNING_THRESHOLD) {
        compliance = ComplianceLevel.Warning;
    } else {
    // FIX: Use ComplianceLevel enum member instead of string literal for type safety.
        compliance = ComplianceLevel.Danger;
    }
    return { compliance, a8: A8 };
  };

  const calculateIndicators = useCallback((data: VibrationDataPoint[], duration: number): { indicators: VibrationIndicators, compliance: ComplianceLevel } => {
    if (data.length < 10) {
      // FIX: Use ComplianceLevel enum member instead of string literal for type safety.
      return { indicators: { rms: 0, vdv: 0, a8: 0 }, compliance: ComplianceLevel.Safe };
    }
    
    const rms = Math.sqrt(data.reduce((sum, p) => sum + p.x**2 + p.y**2 + p.z**2, 0) / data.length);
    
    const dt = 1.0 / SAMPLING_RATE_HZ;
    const sumA4 = data.reduce((sum, p) => {
        // Simplified Wk weighting (this is not a proper IIR filter but a placeholder)
        const magnitude = Math.sqrt(p.x**2 + p.y**2 + p.z**2);
        return sum + (magnitude**4) * dt;
    }, 0);
    const vdv = Math.pow(sumA4, 0.25);

    const { compliance, a8 } = evaluateCompliance(rms, duration);

    return { indicators: { rms, vdv, a8 }, compliance };
  }, []);

  const stopRecording = useCallback(() => {
    if (dataIntervalRef.current) clearInterval(dataIntervalRef.current);
    if (uiIntervalRef.current) clearInterval(uiIntervalRef.current);
    
    dataIntervalRef.current = null;
    uiIntervalRef.current = null;
    
    setIsRecording(false);
    if (session) {
      const finalSession = { ...session, endTime: Date.now(), data: dataBufferRef.current };
      const { indicators, compliance } = calculateIndicators(finalSession.data, finalSession.endTime - finalSession.startTime);
      const sessionToSave = {...finalSession, indicators, complianceLevel: compliance };
      setSession(sessionToSave);
      saveSession(sessionToSave);
    }
    dataBufferRef.current = [];
  }, [session, calculateIndicators]);

  const startRecording = (location: string) => {
    const newSession: Session = {
      id: `session_${Date.now()}`,
      startTime: Date.now(),
      endTime: null,
      location,
      tag: '',
      data: [],
      indicators: { rms: 0, vdv: 0, a8: 0 },
      // FIX: Use ComplianceLevel enum member instead of string literal for type safety.
      complianceLevel: ComplianceLevel.Safe,
    };
    setSession(newSession);
    setIsRecording(true);
    dataBufferRef.current = [];
    setChartData([]);

    dataIntervalRef.current = window.setInterval(() => {
      // Simulate data from ESP32
      const noise = () => (Math.random() - 0.5) * 0.5;
      const baseVibration = Math.sin(Date.now() / 200) * 1.5;
      const newDataPoint: VibrationDataPoint = {
        timestamp: Date.now(),
        x: baseVibration + noise(),
        y: baseVibration * 0.8 + noise(),
        z: 9.8 + baseVibration * 0.2 + noise(),
      };
      dataBufferRef.current.push(newDataPoint);
    }, DATA_GENERATION_INTERVAL_MS);

    uiIntervalRef.current = window.setInterval(() => {
        const currentData = [...dataBufferRef.current];
        const duration = Date.now() - newSession.startTime;
        const { indicators, compliance } = calculateIndicators(currentData, duration);

        setSession(prev => prev ? {...prev, indicators, complianceLevel: compliance} : null);
        
        const newChartData = currentData.slice(-CHART_DATA_POINTS);
        setChartData(newChartData);
    }, UI_UPDATE_INTERVAL_MS);
  };
  
  useEffect(() => {
    return () => {
      if (dataIntervalRef.current) clearInterval(dataIntervalRef.current);
      if (uiIntervalRef.current) clearInterval(uiIntervalRef.current);
    };
  }, []);

  return {
    isConnected,
    isRecording,
    session,
    chartData,
    startRecording,
    stopRecording,
  };
};

export default useVibrationData;