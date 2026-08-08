import React from 'react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  onOpenHistory?: () => void;
  transactionCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isDark,
  setIsDark,
  onOpenHistory,
  transactionCount = 0,
}) => {
  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 bg-white/90 dark:bg-[#170f2b]/80 backdrop-blur-md flex items-center justify-between px-4 md:px-10 h-14 border-b border-[#eaddc4] dark:border-[#6b5490]/20 transition-colors">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('entry')}>
        <div className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-[#f5ead9] dark:hover:bg-[#3d2e5c]/30 text-[#e08e0b] dark:text-[#b9a3f5]">
          <span className="material-symbols-outlined">account_balance_wallet</span>
        </div>
        <span className="font-bold text-xl tracking-tighter text-[#e08e0b] dark:text-[#d9a3f5] font-sans">
          MoneyFlow
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-6">
        <button
          onClick={() => setActiveTab('entry')}
          className={`px-3 py-1.5 rounded transition-colors font-medium text-sm ${
            activeTab === 'entry'
              ? 'text-[#e08e0b] dark:text-[#b9a3f5] font-bold bg-[#fef6e7] dark:bg-[#3d2e5c]/40 border-b-2 border-[#e08e0b] dark:border-[#b9a3f5]'
              : 'text-[#6b5842] dark:text-[#cabfe8] hover:bg-[#f5ead9] dark:hover:bg-[#3d2e5c]/20 hover:text-[#2b2118] dark:hover:text-white'
          }`}
        >
          Entry
        </button>
        <button
          onClick={() => setActiveTab('summary')}
          className={`px-3 py-1.5 rounded transition-colors font-medium text-sm ${
            activeTab === 'summary'
              ? 'text-[#e08e0b] dark:text-[#b9a3f5] font-bold bg-[#fef6e7] dark:bg-[#3d2e5c]/40 border-b-2 border-[#e08e0b] dark:border-[#b9a3f5]'
              : 'text-[#6b5842] dark:text-[#cabfe8] hover:bg-[#f5ead9] dark:hover:bg-[#3d2e5c]/20 hover:text-[#2b2118] dark:hover:text-white'
          }`}
        >
          Summary
        </button>
        <button
          onClick={() => setActiveTab('trends')}
          className={`px-3 py-1.5 rounded transition-colors font-medium text-sm ${
            activeTab === 'trends'
              ? 'text-[#e08e0b] dark:text-[#b9a3f5] font-bold bg-[#fef6e7] dark:bg-[#3d2e5c]/40 border-b-2 border-[#e08e0b] dark:border-[#b9a3f5]'
              : 'text-[#6b5842] dark:text-[#cabfe8] hover:bg-[#f5ead9] dark:hover:bg-[#3d2e5c]/20 hover:text-[#2b2118] dark:hover:text-white'
          }`}
        >
          Trends
        </button>
      </nav>

      <div className="flex items-center gap-2">
        {onOpenHistory && (
          <button
            onClick={onOpenHistory}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-data bg-[#f5ead9] hover:bg-[#eaddc4] dark:bg-[#2b1f47] dark:hover:bg-[#3d2e5c] text-[#3d2e1f] dark:text-[#f0eaff] rounded border border-[#d9c7a8] dark:border-[#6b5490]/40 transition-all active:scale-95 shadow-sm"
            title="View Logged Transactions"
          >
            <span className="material-symbols-outlined text-sm">receipt_long</span>
            <span className="hidden sm:inline">Logs</span>
            <span className="bg-[#e08e0b] dark:bg-[#8b5cf6] text-white dark:text-[#170f2b] px-1.5 py-0.2 rounded-full font-bold text-[10px]">
              {transactionCount}
            </span>
          </button>
        )}

        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-full hover:bg-[#f5ead9] dark:hover:bg-[#3d2e5c]/30 text-[#e08e0b] dark:text-[#c9c2f0] transition-transform active:scale-95"
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <span className="material-symbols-outlined icon-filled">
            {isDark ? 'dark_mode' : 'light_mode'}
          </span>
        </button>
      </div>
    </header>
  );
};

