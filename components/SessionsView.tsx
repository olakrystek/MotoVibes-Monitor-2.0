
import React, { useState, useEffect } from 'react';
import { getSessions, exportSessionToCSV } from '../services/dataService';
import type { Session } from '../types';
import { Icon } from './Icon';

const SessionsView: React.FC = () => {
  const [sessions, setSessions] = useState<Session[]>([]);

  useEffect(() => {
    setSessions(getSessions());
  }, []);

  const formatDuration = (startTime: number, endTime: number | null) => {
    if (!endTime) return 'In Progress';
    const durationSeconds = Math.round((endTime - startTime) / 1000);
    const minutes = Math.floor(durationSeconds / 60);
    const seconds = durationSeconds % 60;
    return `${minutes} min ${seconds}s`;
  };

  return (
    <div className="p-4 bg-gray-800 h-full">
      <header className="flex items-center pb-4 border-b border-gray-700">
        <h1 className="text-xl font-bold text-gray-100">Session History</h1>
      </header>
      <div className="mt-4 space-y-3 overflow-y-auto h-[calc(100%-80px)]">
        {sessions.length > 0 ? (
          sessions.sort((a,b) => b.startTime - a.startTime).map((session) => (
            <div key={session.id} className="bg-gray-700 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gray-400">{new Date(session.startTime).toLocaleString()}</p>
                  <p className="text-lg font-semibold text-gray-100 flex items-center gap-2">
                    <Icon name="location" size={16} />
                    {session.location}
                  </p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-medium text-gray-200 flex items-center gap-2">
                        <Icon name="clock" size={16} />
                        {formatDuration(session.startTime, session.endTime)}
                    </p>
                </div>
              </div>
              <div className="mt-3 text-sm text-gray-300">
                <p>
                  <strong>Avg RMS:</strong> {session.indicators?.rms.toFixed(2) || 'N/A'} m/s² | <strong>VDV:</strong> {session.indicators?.vdv.toFixed(2) || 'N/A'}
                </p>
                 {session.tag && <p className="text-xs mt-1 text-blue-300">Tag: {session.tag}</p>}
              </div>
              <div className="mt-4 flex gap-2">
                <button className="text-xs bg-gray-600 hover:bg-gray-500 text-white font-semibold py-1 px-3 rounded transition-colors">
                  Details
                </button>
                <button
                  onClick={() => exportSessionToCSV(session)}
                  className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-semibold py-1 px-3 rounded transition-colors"
                >
                  Export CSV
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-400">No recorded sessions yet.</p>
            <p className="text-sm text-gray-500">Go to the Monitor tab to start a new session.</p>
          </div>
        )}
      </div>
       <div className="absolute bottom-20 right-4">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold p-4 rounded-full shadow-lg transition-transform hover:scale-105">
           <Icon name="add" size={24}/>
        </button>
    </div>
    </div>
  );
};

export default SessionsView;
