import React, { useState } from 'react';
import useVibrationData from '../hooks/useVibrationData';
import VibrationChart from './VibrationChart';
import RmsGauge from './RmsGauge';
import { Icon } from './Icon';
import { MOCK_LOCATIONS } from '../constants';
import { ComplianceLevel } from '../types';

const LocationSelector: React.FC<{
    locations: string[];
    selectedLocation: string;
    onSelect: (location: string) => void;
    disabled: boolean;
}> = ({ locations, selectedLocation, onSelect, disabled }) => (
    <div className="bg-gray-900 rounded-full p-1 flex justify-around">
        {locations.map(location => (
            <button
                key={location}
                onClick={() => onSelect(location)}
                disabled={disabled}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 w-full ${
                    selectedLocation === location
                    ? 'bg-blue-600 text-white'
                    : 'bg-transparent text-gray-400 hover:bg-gray-700 disabled:hover:bg-transparent'
                } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
                {location}
            </button>
        ))}
    </div>
);

const MonitorTabSelector: React.FC<{
    selectedTab: 'graph' | 'indicators';
    onSelect: (tab: 'graph' | 'indicators') => void;
}> = ({ selectedTab, onSelect }) => (
    <div className="bg-gray-900 rounded-full p-1 flex justify-around">
        <button
            onClick={() => onSelect('graph')}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 w-full ${
                selectedTab === 'graph'
                ? 'bg-blue-600 text-white'
                : 'bg-transparent text-gray-400 hover:bg-gray-700'
            }`}
        >
            Live Graph
        </button>
        <button
            onClick={() => onSelect('indicators')}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 w-full ${
                selectedTab === 'indicators'
                ? 'bg-blue-600 text-white'
                : 'bg-transparent text-gray-400 hover:bg-gray-700'
            }`}
        >
            Indicators
        </button>
    </div>
);


const MonitorView: React.FC = () => {
  const {
    isConnected,
    isRecording,
    session,
    chartData,
    startRecording,
    stopRecording,
  } = useVibrationData();
  const [selectedLocation, setSelectedLocation] = useState(MOCK_LOCATIONS[0]);
  const [activeTab, setActiveTab] = useState<'graph' | 'indicators'>('graph');

  const handleStartStop = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording(selectedLocation);
    }
  };

  return (
    <div className="p-4 bg-gray-800 flex flex-col h-full">
      <header className="flex justify-between items-center flex-shrink-0">
        <h1 className="text-xl font-bold text-gray-100">MotoVibes</h1>
        <div className="text-xs font-medium flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></span>
            {isConnected ? 'Connected: ESP32_VibeSensor' : 'Disconnected'}
        </div>
      </header>

      <div className="my-4 flex-shrink-0">
        <LocationSelector 
            locations={MOCK_LOCATIONS}
            selectedLocation={selectedLocation}
            onSelect={setSelectedLocation}
            disabled={isRecording}
        />
      </div>

      <div className="flex-grow flex flex-col min-h-0">
        <div className="flex-shrink-0 mb-4">
            <MonitorTabSelector selectedTab={activeTab} onSelect={setActiveTab} />
        </div>
        
        {activeTab === 'graph' && (
          <div className="flex-grow flex flex-col min-h-0">
            <div className="flex-grow min-h-0">
                <VibrationChart data={chartData} />
            </div>
            <div className="flex-shrink-0 flex justify-center items-center pt-2">
                 <RmsGauge 
                    rms={session?.indicators?.rms || 0} 
                    complianceLevel={session?.complianceLevel || ComplianceLevel.Safe} 
                />
            </div>
          </div>
        )}

        {activeTab === 'indicators' && (
          <div className="flex-grow overflow-y-auto space-y-4 flex flex-col justify-start items-center py-4">
            <div className="w-full bg-green-900 bg-opacity-40 border border-green-700 rounded-lg p-3 space-y-1">
                <p className="text-sm font-semibold text-green-300">ISO 2631-1 Compliance</p>
                <p className="text-2xl font-bold text-white">
                    {(session?.indicators?.a8 || 0).toFixed(2)} <span className="text-lg font-medium text-gray-400">m/s²</span> <span className="text-base font-normal text-gray-400">(A(8) value)</span>
                </p>
                <p className="text-sm text-green-300">Current exposure level is considered <span className="font-bold">{session?.complianceLevel || 'SAFE'}</span>.</p>
            </div>

            <div className="w-full bg-blue-900 bg-opacity-40 border border-blue-700 rounded-lg p-3 flex items-center space-x-3">
                <Icon name="info" className="text-blue-300 flex-shrink-0" size={20} />
                <div className="flex-1">
                    <p className="text-sm font-semibold text-blue-300">Health Guidance</p>
                    <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                        High VDV values suggest significant shock-type vibrations. Prolonged exposure can increase health risks. Consider taking breaks or improving suspension.
                    </p>
                </div>
                <button className="bg-green-500 rounded-full h-12 w-12 flex items-center justify-center text-white flex-shrink-0 hover:bg-green-600 transition-colors">
                    <Icon name="play" size={24} className="ml-1" />
                </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex-shrink-0">
        <button
          onClick={handleStartStop}
          className={`w-full py-4 rounded-lg text-lg font-bold flex items-center justify-center gap-3 transition-colors duration-300 ${
            isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          <Icon name={isRecording ? 'stop' : 'play'} />
          {isRecording ? 'STOP RECORDING' : 'START RECORDING'}
        </button>
      </div>
    </div>
  );
};

export default MonitorView;