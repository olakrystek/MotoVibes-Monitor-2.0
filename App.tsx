
import React, { useState } from 'react';
import MonitorView from './components/MonitorView';
import SessionsView from './components/SessionsView';
import SettingsView from './components/SettingsView';
import BottomNav from './components/BottomNav';
import type { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('monitor');

  const renderView = () => {
    switch (currentView) {
      case 'monitor':
        return <MonitorView />;
      case 'sessions':
        return <SessionsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <MonitorView />;
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center">
      <div className="w-full max-w-sm h-[800px] max-h-[90vh] bg-gray-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col relative border-4 border-gray-700">
        <div className="flex-grow overflow-y-auto">
          {renderView()}
        </div>
        <BottomNav currentView={currentView} setCurrentView={setCurrentView} />
      </div>
    </div>
  );
};

export default App;
