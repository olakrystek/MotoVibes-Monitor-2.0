
import type { Session, VibrationDataPoint } from '../types';

const SESSIONS_STORAGE_KEY = 'motoVibesSessions';

export const getSessions = (): Session[] => {
  try {
    const sessionsJson = localStorage.getItem(SESSIONS_STORAGE_KEY);
    return sessionsJson ? JSON.parse(sessionsJson) : [];
  } catch (error) {
    console.error("Failed to parse sessions from localStorage", error);
    return [];
  }
};

export const saveSession = (session: Session) => {
  try {
    const existingSessions = getSessions();
    const updatedSessions = [...existingSessions, session];
    localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(updatedSessions));
  } catch (error) {
    console.error("Failed to save session to localStorage", error);
  }
};

export const exportSessionToCSV = (session: Session) => {
  if (!session.data || session.data.length === 0) {
    alert("No data to export for this session.");
    return;
  }

  const headers = ['timestamp', 'acceleration_x', 'acceleration_y', 'acceleration_z'];
  const rows = session.data.map((point: VibrationDataPoint) =>
    [point.timestamp, point.x.toFixed(4), point.y.toFixed(4), point.z.toFixed(4)].join(',')
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

  const link = document.createElement("a");
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `session_${session.id}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
