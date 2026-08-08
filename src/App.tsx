import React, { useState, useEffect } from 'react';
import { ActiveTab, Transaction, DailySavingsItem } from './types';
import {
  INITIAL_CATEGORIES,
  INITIAL_TRANSACTIONS,
  INITIAL_NON_ESSENTIALS,
} from './data/initialData';
import { Header } from './components/Header';
import { BottomNavBar } from './components/BottomNavBar';
import { EntryView } from './components/EntryView';
import { SummaryView } from './components/SummaryView';
import { TrendsView } from './components/TrendsView';
import { TransactionHistoryModal } from './components/TransactionHistoryModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('entry');
  const [isDark, setIsDark] = useState<boolean>(true);
  const [dailyLimit, setDailyLimit] = useState<number>(2000);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // Sync document root dark class on theme state change
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Initialize transactions from localStorage or default
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem('fintech_transactions');
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [nonEssentials, setNonEssentials] = useState<DailySavingsItem[]>(() => {
    try {
      const saved = localStorage.getItem('fintech_nonessentials');
      return saved ? JSON.parse(saved) : INITIAL_NON_ESSENTIALS;
    } catch {
      return INITIAL_NON_ESSENTIALS;
    }
  });

  // Save transactions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('fintech_transactions', JSON.stringify(transactions));
    } catch (e) {
      console.error('Failed to save transactions:', e);
    }
  }, [transactions]);

  // Save non-essentials to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('fintech_nonessentials', JSON.stringify(nonEssentials));
    } catch (e) {
      console.error('Failed to save non-essentials:', e);
    }
  }, [nonEssentials]);

  // Add a logged transaction
  const handleLogTransaction = (txData: Omit<Transaction, 'id' | 'timestamp'>) => {
    const newTx: Transaction = {
      ...txData,
      id: 'tx-' + Date.now(),
      timestamp: new Date().toISOString(),
    };

    setTransactions((prev) => [newTx, ...prev]);

    if (txData.isNonEssential) {
      const newItem: DailySavingsItem = {
        id: 'sav-' + Date.now(),
        name: txData.note,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        amount: txData.amount,
        icon: txData.categoryIcon,
        category: txData.category,
      };
      setNonEssentials((prev) => [newItem, ...prev]);
    }
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleRemoveNonEssential = (id: string) => {
    setNonEssentials((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to reset all transaction history?')) {
      setTransactions([]);
      setNonEssentials([]);
      localStorage.removeItem('fintech_transactions');
      localStorage.removeItem('fintech_nonessentials');
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf6ec] dark:bg-[#170f2b] text-[#2b2118] dark:text-[#f0eaff] font-sans antialiased selection:bg-[#d97706] selection:text-white dark:selection:bg-[#8b5cf6] dark:selection:text-[#00285d] pt-14 transition-colors duration-200">
      {/* Top App Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDark={isDark}
        setIsDark={setIsDark}
        onOpenHistory={() => setIsHistoryOpen(true)}
        transactionCount={transactions.length}
      />

      {/* View Switcher */}
      {activeTab === 'entry' && (
        <EntryView
          categories={INITIAL_CATEGORIES}
          onLogTransaction={handleLogTransaction}
          recentTransactions={transactions}
        />
      )}

      {activeTab === 'summary' && (
        <SummaryView
          transactions={transactions}
          nonEssentials={nonEssentials}
          onRemoveNonEssential={handleRemoveNonEssential}
          dailyLimit={dailyLimit}
          setDailyLimit={setDailyLimit}
        />
      )}

      {activeTab === 'trends' && <TrendsView transactions={transactions} />}

      {/* Bottom Mobile Navigation Bar */}
      <BottomNavBar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Transaction History Modal Drawer */}
      <TransactionHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        transactions={transactions}
        onDeleteTransaction={handleDeleteTransaction}
        onClearAll={handleClearAll}
      />
    </div>
  );
}

