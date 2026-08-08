import React, { useState } from 'react';
import { Transaction } from '../types';

interface TransactionHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
  onClearAll: () => void;
}

export const TransactionHistoryModal: React.FC<TransactionHistoryModalProps> = ({
  isOpen,
  onClose,
  transactions,
  onDeleteTransaction,
  onClearAll,
}) => {
  const [filterType, setFilterType] = useState<'ALL' | 'DEBIT' | 'CREDIT'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filtered = transactions.filter((t) => {
    const matchesType = filterType === 'ALL' || t.type === filterType;
    const matchesSearch =
      t.note.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#eaddc4] dark:bg-[#2b1f47] dark:border-[#6b5490] rounded-xl max-w-xl w-full p-6 shadow-2xl relative max-h-[85vh] flex flex-col text-[#2b2118] dark:text-[#f0eaff]">
        <div className="flex items-center justify-between pb-4 border-b border-[#eaddc4] dark:border-[#6b5490]/40">
          <div>
            <h3 className="font-bold text-lg text-[#2b2118] dark:text-white">Transaction Logs</h3>
            <p className="text-xs text-[#8a7460] dark:text-[#cabfe8]">
              {transactions.length} total entries recorded in kinetic state
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#a6906f] hover:text-[#3d2e1f] dark:hover:text-white p-1 rounded-full hover:bg-[#f5ead9] dark:hover:bg-[#3d2e5c]"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 my-4">
          <input
            type="text"
            placeholder="Search note or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-[#f5ead9] border border-[#d9c7a8] dark:bg-[#241a3d] dark:border-[#6b5490] rounded px-3 py-1.5 text-xs text-[#2b2118] dark:text-white placeholder-[#a6906f] dark:placeholder-[#a897c9] outline-none focus:border-[#e08e0b] dark:focus:border-[#b9a3f5]"
          />
          <div className="flex bg-[#f5ead9] dark:bg-[#241a3d] p-1 rounded border border-[#d9c7a8] dark:border-[#6b5490]/40">
            {(['ALL', 'DEBIT', 'CREDIT'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilterType(f)}
                className={`px-3 py-1 text-[11px] font-label-caps rounded font-bold transition-colors ${
                  filterType === f
                    ? 'bg-[#e08e0b] text-white dark:bg-[#b9a3f5] dark:text-[#2a1a4d] shadow-sm'
                    : 'text-[#6b5842] dark:text-[#cabfe8] hover:text-[#2b2118] dark:hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 min-h-[200px]">
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-xs text-[#8a7460] dark:text-[#a897c9]">
              No transactions matching search criteria.
            </div>
          ) : (
            filtered.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between p-3 bg-[#fdf6ec] border border-[#eaddc4] dark:bg-[#241a3d] dark:border-[#6b5490]/30 rounded-lg text-xs hover:border-[#f7cd7a] dark:hover:border-[#b9a3f5]/30 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      t.type === 'DEBIT' ? 'bg-rose-100 text-rose-600 dark:bg-[#93000a]/20 dark:text-[#ffb4ab]' : 'bg-emerald-100 text-emerald-600 dark:bg-[#00a572]/20 dark:text-[#4edea3]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-base">{t.categoryIcon}</span>
                  </div>
                  <div>
                    <div className="font-bold text-[#2b2118] dark:text-[#f0eaff]">{t.note}</div>
                    <div className="font-mono-data text-[11px] text-[#8a7460] dark:text-[#a897c9]">
                      {t.category} • {new Date(t.timestamp).toLocaleDateString()}{' '}
                      {new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono-data font-bold text-sm ${
                      t.type === 'DEBIT' ? 'text-rose-600 dark:text-[#ffb4ab]' : 'text-emerald-600 dark:text-[#4edea3]'
                    }`}
                  >
                    {t.type === 'DEBIT' ? '-' : '+'}₹{t.amount.toFixed(2)}
                  </span>
                  <button
                    onClick={() => onDeleteTransaction(t.id)}
                    className="text-[#a6906f] hover:text-rose-600 dark:text-[#a897c9] dark:hover:text-[#ffb4ab] p-1 rounded transition-colors"
                    title="Delete Entry"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-4 border-t border-[#eaddc4] dark:border-[#6b5490]/40 flex justify-between items-center mt-2">
          {transactions.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-xs text-rose-600 dark:text-[#ffb4ab] hover:underline flex items-center gap-1 font-mono-data"
            >
              <span className="material-symbols-outlined text-sm">cleaning_services</span>
              Clear All Logs
            </button>
          )}
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#e08e0b] text-white dark:bg-[#b9a3f5] dark:text-[#2a1a4d] rounded text-xs font-bold hover:bg-[#a85d08] dark:hover:bg-white ml-auto transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
