import React from 'react';
import { ActiveTab } from '../types';

interface BottomNavBarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-white/95 dark:bg-[#040e1f]/90 backdrop-blur-xl shadow-lg border-t border-[#eaddc4] dark:border-[#6b5490]/20">
      {/* Entry */}
      <button
        onClick={() => setActiveTab('entry')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-90 ${
          activeTab === 'entry'
            ? 'bg-[#e08e0b] dark:bg-[#3d2560] text-white dark:text-[#d9a3f5] rounded-full px-4 py-1 font-bold shadow-sm'
            : 'text-[#8a7460] dark:text-[#cabfe8] hover:text-[#e08e0b] dark:hover:text-[#b9a3f5]'
        }`}
      >
        <span className={`material-symbols-outlined mb-0.5 ${activeTab === 'entry' ? 'icon-filled' : ''}`}>
          add_circle
        </span>
        <span className="font-label-caps text-[10px]">Entry</span>
      </button>

      {/* Summary */}
      <button
        onClick={() => setActiveTab('summary')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-90 ${
          activeTab === 'summary'
            ? 'bg-[#e08e0b] dark:bg-[#3d2560] text-white dark:text-[#d9a3f5] rounded-full px-4 py-1 font-bold shadow-sm'
            : 'text-[#8a7460] dark:text-[#cabfe8] hover:text-[#e08e0b] dark:hover:text-[#b9a3f5]'
        }`}
      >
        <span className={`material-symbols-outlined mb-0.5 ${activeTab === 'summary' ? 'icon-filled' : ''}`}>
          event_note
        </span>
        <span className="font-label-caps text-[10px]">Summary</span>
      </button>

      {/* Trends */}
      <button
        onClick={() => setActiveTab('trends')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-90 ${
          activeTab === 'trends'
            ? 'bg-[#e08e0b] dark:bg-[#3d2560] text-white dark:text-[#d9a3f5] rounded-full px-4 py-1 font-bold shadow-sm'
            : 'text-[#8a7460] dark:text-[#cabfe8] hover:text-[#e08e0b] dark:hover:text-[#b9a3f5]'
        }`}
      >
        <span className={`material-symbols-outlined mb-0.5 ${activeTab === 'trends' ? 'icon-filled' : ''}`}>
          query_stats
        </span>
        <span className="font-label-caps text-[10px]">Trends</span>
      </button>
    </nav>
  );
};

