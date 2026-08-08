import React, { useState } from 'react';
import { TransactionType, Category, Transaction } from '../types';

interface EntryViewProps {
  categories: Category[];
  onLogTransaction: (tx: Omit<Transaction, 'id' | 'timestamp'>) => void;
  recentTransactions?: Transaction[];
}

export const EntryView: React.FC<EntryViewProps> = ({
  categories,
  onLogTransaction,
  recentTransactions = [],
}) => {
  const [type, setType] = useState<TransactionType>('DEBIT');
  const [amountStr, setAmountStr] = useState<string>('0.00');
  const [isNew, setIsNew] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<Category>(categories[1] || categories[0]);
  const [note, setNote] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Keypad button click handler
  const handleKeypadClick = (val: string) => {
    if (val === 'backspace') {
      if (amountStr.length > 1) {
        const sliced = amountStr.slice(0, -1);
        setAmountStr(sliced.length === 0 ? '0' : sliced);
      } else {
        setAmountStr('0.00');
        setIsNew(true);
      }
      return;
    }

    if (val === '.') {
      if (!amountStr.includes('.')) {
        setAmountStr(amountStr + '.');
      }
      setIsNew(false);
      return;
    }

    // Number input
    if (isNew || amountStr === '0.00' || amountStr === '0') {
      setAmountStr(val);
      setIsNew(false);
    } else {
      if (amountStr.replace('.', '').length < 8) {
        setAmountStr(amountStr + val);
      }
    }
  };

  const handleCancel = () => {
    setAmountStr('0.00');
    setIsNew(true);
    setNote('');
  };

  const handleLog = () => {
    const num = parseFloat(amountStr);
    if (isNaN(num) || num <= 0) {
      setToastMessage('Please enter a valid amount greater than ₹0.00');
      setTimeout(() => setToastMessage(null), 3000);
      return;
    }

    const isCoffeeOrStream =
      selectedCategory.name.toLowerCase().includes('coffee') ||
      note.toLowerCase().includes('coffee') ||
      note.toLowerCase().includes('stream');

    onLogTransaction({
      type,
      amount: num,
      category: selectedCategory.name,
      categoryIcon: selectedCategory.icon,
      note: note.trim() || `${selectedCategory.name} expense`,
      isNonEssential: isCoffeeOrStream,
    });

    setToastMessage(`Logged ₹${num.toFixed(2)} ${type.toLowerCase()} for ${selectedCategory.name}`);
    setTimeout(() => setToastMessage(null), 3000);

    // Reset form
    setAmountStr('0.00');
    setIsNew(true);
    setNote('');
  };

  return (
    <main className="max-w-md mx-auto px-4 pt-6 pb-28 md:pt-10 md:pb-10">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#e08e0b] text-white dark:bg-[#8b5cf6] dark:text-[#170f2b] px-4 py-2 rounded-lg font-mono-data text-xs shadow-lg border border-[#f5b83d] dark:border-[#d9a3f5]/30 flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-sm">check_circle</span>
          {toastMessage}
        </div>
      )}

      {/* Toggle Debit / Credit */}
      <div className="flex bg-[#eaddc4]/80 dark:bg-[#3d2e5c]/50 rounded p-1 mb-6 w-full max-w-xs mx-auto backdrop-blur-md border border-[#d9c7a8] dark:border-[#6b5490]/30 shadow-inner">
        <button
          onClick={() => setType('DEBIT')}
          className={`flex-1 py-2 font-label-caps text-xs rounded transition-all text-center font-bold ${
            type === 'DEBIT'
              ? 'bg-[#e08e0b] text-white dark:bg-[#b9a3f5] dark:text-[#2a1a4d] shadow-md'
              : 'text-[#6b5842] dark:text-[#cabfe8] hover:text-[#2b2118] dark:hover:text-white'
          }`}
        >
          DEBIT
        </button>
        <button
          onClick={() => setType('CREDIT')}
          className={`flex-1 py-2 font-label-caps text-xs rounded transition-all text-center font-bold ${
            type === 'CREDIT'
              ? 'bg-emerald-600 text-white dark:bg-[#d9a3f5] dark:text-[#2a1a4d] shadow-md'
              : 'text-[#6b5842] dark:text-[#cabfe8] hover:text-[#2b2118] dark:hover:text-white'
          }`}
        >
          CREDIT
        </button>
      </div>

      {/* Amount Display */}
      <div className="text-center mb-8">
        <div className="font-mono-data text-3xl md:text-4xl tracking-tight text-[#e08e0b] dark:text-[#b9a3f5] font-bold flex items-center justify-center gap-1">
          <span className="opacity-50 text-2xl md:text-3xl">₹</span>
          <span id="amount-display">{amountStr}</span>
        </div>
        <div className="w-full h-1 bg-gradient-to-r from-[#f2a91a] to-[#f97316] dark:from-[#b9a3f5] dark:to-[#d9a3f5] mt-2 rounded-full opacity-80"></div>
      </div>

      {/* Category Grid */}
      <div className="mb-6">
        <h3 className="font-label-caps text-xs text-[#8a7460] dark:text-[#cabfe8] mb-2 uppercase tracking-wider font-semibold">
          CATEGORY
        </h3>
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory.id === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat)}
                className={`flex flex-col items-center justify-center p-2.5 rounded-lg border transition-all active:scale-95 group ${
                  isSelected
                    ? 'bg-[#fef6e7] border-[#e08e0b] text-[#a85d08] dark:bg-[#b9a3f5]/15 dark:border-[#b9a3f5] dark:text-[#b9a3f5] shadow-sm'
                    : 'bg-white border-[#eaddc4] text-[#4a3826] hover:border-[#f7cd7a] hover:bg-[#fdf6ec] dark:bg-[#2b1f47] dark:border-[#6b5490]/30 dark:text-[#cabfe8] dark:hover:border-[#b9a3f5]/50 dark:hover:text-white'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-xl mb-1 ${
                    isSelected ? 'text-[#e08e0b] dark:text-[#b9a3f5]' : 'text-[#8a7460] dark:text-[#cabfe8] group-hover:text-[#e08e0b] dark:group-hover:text-[#b9a3f5]'
                  }`}
                >
                  {cat.icon}
                </span>
                <span className="font-label-caps text-[10px] leading-tight truncate w-full text-center font-medium">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Add Note */}
      <div className="mb-8 relative">
        <label className="font-label-caps text-xs text-[#e08e0b] dark:text-[#b9a3f5] absolute -top-2.5 left-2 z-10 bg-[#fdf6ec] dark:bg-[#170f2b] px-1 font-semibold">
          NOTE
        </label>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add a description..."
          type="text"
          className="w-full bg-white border border-[#d9c7a8] focus:border-[#e08e0b] text-[#2b2118] placeholder-[#a6906f] dark:bg-[#241a3d] dark:border-[#6b5490] dark:focus:border-[#b9a3f5] dark:text-[#f0eaff] dark:placeholder-[#cabfe8]/40 px-3 py-3 text-sm outline-none rounded-lg shadow-sm transition-colors"
        />
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-2 mb-6 max-w-[300px] mx-auto">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'backspace'].map((key) => (
          <button
            key={key}
            onClick={() => handleKeypadClick(key)}
            className="h-14 font-mono-data text-lg font-semibold bg-white hover:bg-[#f5ead9] text-[#3d2e1f] border border-[#eaddc4] dark:bg-[#2b1f47] dark:hover:bg-[#3d2e5c] dark:text-[#f0eaff] dark:border-[#6b5490]/20 rounded flex items-center justify-center transition-colors active:scale-95 shadow-sm"
          >
            {key === 'backspace' ? (
              <span className="material-symbols-outlined text-xl text-[#8a7460] dark:text-[#cabfe8]">backspace</span>
            ) : (
              key
            )}
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={handleCancel}
          className="flex-1 py-3 px-4 bg-white hover:bg-[#f5ead9] border border-[#d9c7a8] text-[#4a3826] dark:bg-transparent dark:border-[#6b5490] dark:text-[#cabfe8] dark:hover:bg-[#3d2e5c]/30 font-label-caps text-xs rounded transition-colors font-semibold shadow-sm"
        >
          CANCEL
        </button>
        <button
          onClick={handleLog}
          className="flex-[2] py-3 px-4 bg-[#e08e0b] hover:bg-[#a85d08] text-white dark:bg-[#b9a3f5] dark:text-[#2a1a4d] dark:hover:bg-[#ded0fb] font-label-caps text-xs font-bold rounded shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
        >
          <span className="material-symbols-outlined text-base">check_circle</span>
          LOG TRANSACTION
        </button>
      </div>

      {/* Recent Activity Brief preview below entry */}
      {recentTransactions.length > 0 && (
        <div className="mt-10 bg-white/80 dark:bg-[#2b1f47]/60 border border-[#eaddc4] dark:border-[#6b5490]/30 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-label-caps text-xs text-[#8a7460] dark:text-[#cabfe8] uppercase tracking-wider font-semibold">
              Recent Logged Activity
            </h4>
            <span className="font-mono-data text-xs text-[#8a7460] dark:text-[#a897c9]">
              {recentTransactions.length} entries
            </span>
          </div>
          <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
            {recentTransactions.slice(0, 3).map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-2 rounded bg-[#fdf6ec] border border-[#f5ead9] dark:bg-[#241a3d]/70 dark:border-transparent text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-[#e08e0b] dark:text-[#b9a3f5]">
                    {tx.categoryIcon}
                  </span>
                  <div>
                    <div className="font-medium text-[#2b2118] dark:text-[#f0eaff]">{tx.note}</div>
                    <div className="font-mono-data text-[10px] text-[#8a7460] dark:text-[#a897c9]">
                      {tx.category} • {new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
                <div
                  className={`font-mono-data font-bold ${
                    tx.type === 'DEBIT' ? 'text-rose-600 dark:text-[#ffb4ab]' : 'text-emerald-600 dark:text-[#4edea3]'
                  }`}
                >
                  {tx.type === 'DEBIT' ? '-' : '+'}₹{tx.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
};

