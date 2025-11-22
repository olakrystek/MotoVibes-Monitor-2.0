
import React from 'react';
import type { View } from '../types';
import { Icon } from './Icon';

interface BottomNavProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const NavItem: React.FC<{
    view: View;
    label: string;
    icon: React.ComponentProps<typeof Icon>['name'];
    isActive: boolean;
    onClick: () => void;
}> = ({ view, label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-1/3 py-2 transition-colors duration-300 ${
      isActive ? 'text-blue-400' : 'text-gray-400 hover:text-white'
    }`}
  >
    <Icon name={icon} />
    <span className="text-xs mt-1">{label}</span>
  </button>
);


const BottomNav: React.FC<BottomNavProps> = ({ currentView, setCurrentView }) => {
  return (
    <div className="bg-gray-900 flex justify-around border-t border-gray-700">
       <NavItem 
            view="monitor" 
            label="Monitor" 
            icon="monitor"
            isActive={currentView === 'monitor'}
            onClick={() => setCurrentView('monitor')}
        />
        <NavItem 
            view="sessions" 
            label="Sessions" 
            icon="list"
            isActive={currentView === 'sessions'}
            onClick={() => setCurrentView('sessions')}
        />
        <NavItem 
            view="settings" 
            label="Settings" 
            icon="settings"
            isActive={currentView === 'settings'}
            onClick={() => setCurrentView('settings')}
        />
    </div>
  );
};

export default BottomNav;
