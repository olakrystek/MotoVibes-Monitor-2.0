
import React from 'react';

const SettingsView: React.FC = () => {
  return (
    <div className="p-4 bg-gray-800 h-full">
      <header className="flex items-center pb-4 border-b border-gray-700">
        <h1 className="text-xl font-bold text-gray-100">Settings</h1>
      </header>
      <div className="mt-4 text-center text-gray-400">
        <p>Settings will be available in a future version.</p>
      </div>
    </div>
  );
};

export default SettingsView;
