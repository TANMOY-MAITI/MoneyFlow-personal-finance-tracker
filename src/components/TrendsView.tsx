import React, { useState } from 'react';
import { Transaction } from '../types';

interface TrendsViewProps {
  transactions: Transaction[];
}

export const TrendsView: React.FC<TrendsViewProps> = ({ transactions }) => {
  const [metricMode, setMetricMode] = useState<'volume' | 'debit' | 'credit'>('volume');
  const [showExportModal, setShowExportModal] = useState<boolean>(false);

  // Derive real calculations strictly from user's logged transactions
  const totalDebit = transactions
    .filter((t) => t.type === 'DEBIT')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalCredit = transactions
    .filter((t) => t.type === 'CREDIT')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalVolume = totalDebit + totalCredit;
  const netBalance = totalCredit - totalDebit;
  const totalCount = transactions.length;

  const debitTransactions = transactions.filter((t) => t.type === 'DEBIT');
  const creditTransactions = transactions.filter((t) => t.type === 'CREDIT');

  const avgTransaction = totalCount > 0 ? totalVolume / totalCount : 0;
  const largestExpense = debitTransactions.reduce((max, t) => Math.max(max, t.amount), 0);

  // Category breakdown for DEBIT transactions
  const categoryTotals: { [key: string]: { amount: number; icon: string } } = {};
  debitTransactions.forEach((t) => {
    if (!categoryTotals[t.category]) {
      categoryTotals[t.category] = { amount: 0, icon: t.categoryIcon };
    }
    categoryTotals[t.category].amount += t.amount;
  });

  const categoryList = Object.keys(categoryTotals).map((catName) => {
    const amount = categoryTotals[catName].amount;
    const percentage = totalDebit > 0 ? Math.round((amount / totalDebit) * 100) : 0;
    return {
      name: catName,
      amount,
      icon: categoryTotals[catName].icon,
      percentage,
    };
  }).sort((a, b) => b.amount - a.amount);

  // Monthly trends calculated from transaction timestamps
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  // Build monthly data from real transactions
  const monthlyStats: { [key: string]: { debit: number; credit: number; total: number } } = {};
  
  // Default past 6 months structure
  const now = new Date();
  const pastMonths: string[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${monthNames[d.getMonth()]} ${d.getFullYear().toString().slice(-2)}`;
    pastMonths.push(key);
    monthlyStats[key] = { debit: 0, credit: 0, total: 0 };
  }

  // Populate actual data
  transactions.forEach((t) => {
    const d = new Date(t.timestamp);
    if (!isNaN(d.getTime())) {
      const key = `${monthNames[d.getMonth()]} ${d.getFullYear().toString().slice(-2)}`;
      if (!monthlyStats[key]) {
        monthlyStats[key] = { debit: 0, credit: 0, total: 0 };
        if (!pastMonths.includes(key)) pastMonths.push(key);
      }
      if (t.type === 'DEBIT') monthlyStats[key].debit += t.amount;
      if (t.type === 'CREDIT') monthlyStats[key].credit += t.amount;
      monthlyStats[key].total += t.amount;
    }
  });

  const maxMonthlyVal = Math.max(
    ...pastMonths.map((m) => {
      const st = monthlyStats[m] || { debit: 0, credit: 0, total: 0 };
      return metricMode === 'debit' ? st.debit : metricMode === 'credit' ? st.credit : st.total;
    }),
    1
  );

  const [activeBarKey, setActiveBarKey] = useState<string | null>(pastMonths[pastMonths.length - 1] || null);

  const handleExport = () => {
    const reportData = {
      exportedAt: new Date().toISOString(),
      summary: {
        totalVolume,
        totalDebit,
        totalCredit,
        netBalance,
        totalTransactionsCount: totalCount,
        averageTransactionValue: avgTransaction,
        largestExpense,
      },
      categoryBreakdown: categoryList,
      monthlyBreakdown: pastMonths.map((m) => ({ month: m, ...monthlyStats[m] })),
      transactions,
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `MoneyFlow_Financial_Report_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setShowExportModal(true);
    setTimeout(() => setShowExportModal(false), 3000);
  };

  return (
    <main className="px-4 md:px-10 py-6 max-w-7xl mx-auto space-y-6 pb-28 md:pb-10">
      {/* Toast Notification for Export */}
      {showExportModal && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white dark:bg-[#4edea3] dark:text-[#002113] px-4 py-2 rounded-lg font-mono-data text-xs shadow-xl border border-emerald-400 dark:border-[#d9a3f5]/30 flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-sm">file_download_done</span>
          Financial Report JSON Exported Successfully!
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#eaddc4] dark:border-[#6b5490]/20 pb-4">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl text-[#2b2118] dark:text-[#f0eaff]">Analytics Dashboard</h1>
          <p className="font-body-sm text-xs md:text-sm text-[#6b5842] dark:text-[#cabfe8] mt-1">
            Real-time financial analytics derived strictly from your transaction entries.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExport}
            className="bg-[#e08e0b] hover:bg-[#a85d08] text-white dark:bg-[#b9a3f5] dark:text-[#2a1a4d] dark:hover:bg-[#ded0fb] font-label-caps text-xs font-bold px-4 py-2 rounded flex items-center gap-2 transition-all shadow-md active:scale-95"
          >
            <span className="material-symbols-outlined text-base">download</span>
            EXPORT REPORT
          </button>
        </div>
      </div>

      {/* Primary Metrics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Total Processing Volume */}
        <div className="glass-card rounded-xl p-5 md:col-span-8 flex flex-col justify-between min-h-[160px] relative overflow-hidden group shadow-sm">
          <div className="z-10 relative">
            <h3 className="font-label-caps text-xs text-[#8a7460] dark:text-[#cabfe8] uppercase tracking-wider font-semibold">
              Total Processing Volume
            </h3>
            <div className="flex items-baseline gap-3 mt-2 flex-wrap">
              <span className="font-bold text-3xl md:text-4xl text-[#e08e0b] dark:text-[#f0eaff] font-mono-data tracking-tighter">
                ₹{totalVolume.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="flex items-center text-[#4a3826] dark:text-[#d9a3f5] font-mono-data text-xs bg-[#fef6e7] dark:bg-[#8b5cf6]/15 px-2.5 py-0.5 rounded-full font-bold border border-[#fbe3ad] dark:border-transparent">
                {totalCount} {totalCount === 1 ? 'Entry' : 'Entries'}
              </span>
            </div>
          </div>
          <div className="z-10 mt-4 flex items-center gap-4 text-xs font-mono-data text-[#6b5842] dark:text-[#cabfe8]">
            <span>Debits: ₹{totalDebit.toFixed(2)}</span>
            <span>•</span>
            <span>Credits: ₹{totalCredit.toFixed(2)}</span>
          </div>
        </div>

        {/* Net Balance Card */}
        <div className="glass-card rounded-xl p-5 md:col-span-4 flex flex-col justify-between shadow-sm">
          <div>
            <h3 className="font-label-caps text-xs text-[#8a7460] dark:text-[#cabfe8] uppercase flex items-center gap-1.5 font-bold tracking-wider">
              <span className="material-symbols-outlined text-sm">account_balance</span>
              Net Ledger Balance
            </h3>
            <div className={`mt-2 font-mono-data font-bold text-2xl md:text-3xl ${
              netBalance >= 0 ? 'text-emerald-600 dark:text-[#4edea3]' : 'text-rose-600 dark:text-[#ffb4ab]'
            }`}>
              ₹{netBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-1">
            <div className="flex justify-between font-mono-data text-xs text-[#6b5842] dark:text-[#cabfe8]">
              <span>Debits vs Credits</span>
              <span className="font-bold text-[#e08e0b] dark:text-[#b9a3f5]">
                {totalVolume > 0 ? Math.round((totalDebit / totalVolume) * 100) : 0}% / {totalVolume > 0 ? Math.round((totalCredit / totalVolume) * 100) : 0}%
              </span>
            </div>
            <div className="w-full h-2 bg-[#eaddc4] dark:bg-[#3d2e5c] rounded-full overflow-hidden flex shadow-inner">
              <div
                className="h-full bg-rose-500 dark:bg-[#ffb4ab]"
                style={{ width: `${totalVolume > 0 ? (totalDebit / totalVolume) * 100 : 50}%` }}
              ></div>
              <div
                className="h-full bg-emerald-500 dark:bg-[#4edea3]"
                style={{ width: `${totalVolume > 0 ? (totalCredit / totalVolume) * 100 : 50}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Secondary Stat Bento Trio */}
        <div className="glass-card rounded-xl p-5 md:col-span-4 flex flex-col justify-between h-32 hover:border-[#f7cd7a] dark:hover:border-[#b9a3f5]/40 transition-all shadow-sm">
          <span className="font-label-caps text-xs text-[#8a7460] dark:text-[#a897c9] uppercase font-bold tracking-wider">
            Logged Transactions
          </span>
          <div className="font-bold text-2xl md:text-3xl text-[#2b2118] dark:text-[#b9a3f5] font-mono-data">
            {totalCount}
          </div>
          <div className="flex items-center gap-2 text-[#6b5842] dark:text-[#cabfe8] font-mono-data text-xs">
            <span>{debitTransactions.length} Debits</span>
            <span>•</span>
            <span>{creditTransactions.length} Credits</span>
          </div>
        </div>

        <div className="glass-card rounded-xl p-5 md:col-span-4 flex flex-col justify-between h-32 hover:border-[#fdba74] dark:hover:border-[#d9a3f5]/40 transition-all shadow-sm">
          <span className="font-label-caps text-xs text-[#8a7460] dark:text-[#a897c9] uppercase font-bold tracking-wider">
            Average Entry Value
          </span>
          <div className="font-bold text-2xl md:text-3xl text-[#e08e0b] dark:text-[#d9a3f5] font-mono-data">
            ₹{avgTransaction.toFixed(2)}
          </div>
          <div className="font-mono-data text-xs text-[#8a7460] dark:text-[#a897c9]">
            Across all logged operations
          </div>
        </div>

        <div className="glass-card rounded-xl p-5 md:col-span-4 flex flex-col justify-between h-32 hover:border-rose-300 dark:hover:border-[#ffb4ab]/40 transition-all shadow-sm">
          <span className="font-label-caps text-xs text-[#8a7460] dark:text-[#a897c9] uppercase font-bold tracking-wider">
            Largest Expense Logged
          </span>
          <div className="font-bold text-2xl md:text-3xl text-rose-600 dark:text-[#ffb4ab] font-mono-data">
            ₹{largestExpense.toFixed(2)}
          </div>
          <div className="font-mono-data text-xs text-[#8a7460] dark:text-[#a897c9]">
            Single peak debit
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spend by Category Breakdown */}
        <div className="glass-card rounded-xl p-5 col-span-1 flex flex-col items-center shadow-sm">
          <h2 className="font-bold text-base text-[#2b2118] dark:text-[#f0eaff] self-start w-full mb-4 border-b border-[#eaddc4] dark:border-[#3d2e5c] pb-2">
            Spend by Category
          </h2>

          {categoryList.length === 0 ? (
            <div className="py-12 text-center text-[#8a7460] dark:text-[#a897c9] font-mono-data text-xs space-y-2">
              <span className="material-symbols-outlined text-3xl text-[#a6906f] block">donut_large</span>
              <p>No expense data logged yet.</p>
              <p className="text-[10px] text-[#a6906f]">Log DEBIT transactions to build your category breakdown.</p>
            </div>
          ) : (
            <>
              <div className="relative w-36 h-36 my-4 flex items-center justify-center">
                {/* Conic Gradient Donut calculated dynamically */}
                <div
                  className="w-36 h-36 rounded-full flex items-center justify-center shadow-md transition-all"
                  style={{
                    background: categoryList.length === 1
                      ? '#f2a91a'
                      : `conic-gradient(${categoryList
                          .map((cat, idx) => {
                            const prevPct = categoryList
                              .slice(0, idx)
                              .reduce((acc, c) => acc + c.percentage, 0);
                            const currPct = prevPct + cat.percentage;
                            const colors = ['#f2a91a', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
                            const color = colors[idx % colors.length];
                            return `${color} ${prevPct}% ${currPct}%`;
                          })
                          .join(', ')})`,
                  }}
                >
                  <div className="w-28 h-28 bg-white dark:bg-[#2b1f47] rounded-full flex items-center justify-center border border-[#eaddc4] dark:border-[#6b5490]/30">
                    <span className="font-mono-data font-bold text-xs text-[#3d2e1f] dark:text-[#f0eaff]">
                      ₹{totalDebit.toFixed(0)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full space-y-2.5 mt-2 max-h-48 overflow-y-auto pr-1">
                {categoryList.map((cat, idx) => {
                  const colors = ['bg-[#f2a91a]', 'bg-[#f97316]', 'bg-emerald-500', 'bg-amber-500', 'bg-pink-500', 'bg-purple-500'];
                  const colorClass = colors[idx % colors.length];
                  return (
                    <div
                      key={cat.name}
                      className="flex justify-between items-center text-xs p-1.5 rounded hover:bg-[#f5ead9] dark:hover:bg-[#3d2e5c]/30 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${colorClass}`}></div>
                        <span className="font-body-sm text-[#4a3826] dark:text-[#cabfe8] font-medium">{cat.name}</span>
                      </div>
                      <div className="font-mono-data font-bold text-[#2b2118] dark:text-[#f0eaff]">
                        ₹{cat.amount.toFixed(2)} ({cat.percentage}%)
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Monthly Trends Bar Chart */}
        <div className="glass-card rounded-xl p-5 col-span-1 lg:col-span-2 flex flex-col shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 border-b border-[#eaddc4] dark:border-[#3d2e5c] pb-2 w-full">
            <h2 className="font-bold text-base text-[#2b2118] dark:text-[#f0eaff]">Monthly Trends</h2>
            <div className="flex gap-1 bg-[#f5ead9] dark:bg-[#2b1f47] p-1 rounded-lg border border-[#eaddc4] dark:border-[#6b5490]/30">
              {(['volume', 'debit', 'credit'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMetricMode(m)}
                  className={`px-2.5 py-1 font-label-caps text-[11px] rounded transition-all capitalize ${
                    metricMode === m
                      ? 'bg-[#e08e0b] text-white dark:bg-[#b9a3f5] dark:text-[#2a1a4d] font-bold shadow-sm'
                      : 'text-[#6b5842] dark:text-[#cabfe8] hover:text-[#2b2118] dark:hover:text-white'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {totalCount === 0 ? (
            <div className="flex-grow w-full flex flex-col items-center justify-center py-16 text-[#8a7460] dark:text-[#a897c9] font-mono-data text-xs space-y-2">
              <span className="material-symbols-outlined text-4xl text-[#a6906f]">bar_chart</span>
              <p>No transaction history recorded.</p>
              <p className="text-[11px] text-[#a6906f]">Log entries in the Entry tab to see monthly trends.</p>
            </div>
          ) : (
            <>
              <div className="flex-grow w-full relative min-h-[220px] flex items-end justify-between px-4 py-2 border-b border-l border-[#d9c7a8] dark:border-[#6b5490]/40">
                {/* Background Grid lines */}
                <div className="absolute top-0 left-0 w-full border-t border-[#eaddc4] dark:border-[#6b5490]/20"></div>
                <div className="absolute top-1/3 left-0 w-full border-t border-[#eaddc4] dark:border-[#6b5490]/20"></div>
                <div className="absolute top-2/3 left-0 w-full border-t border-[#eaddc4] dark:border-[#6b5490]/20"></div>

                {/* Interactive Bars derived from actual transaction history */}
                {pastMonths.map((mKey) => {
                  const st = monthlyStats[mKey] || { debit: 0, credit: 0, total: 0 };
                  const val = metricMode === 'debit' ? st.debit : metricMode === 'credit' ? st.credit : st.total;
                  const heightPct = maxMonthlyVal > 0 ? Math.max(Math.round((val / maxMonthlyVal) * 100), 4) : 4;
                  const isHovered = activeBarKey === mKey;

                  return (
                    <div
                      key={mKey}
                      onMouseEnter={() => setActiveBarKey(mKey)}
                      className="flex flex-col items-center flex-1 h-full justify-end group cursor-pointer relative px-1"
                    >
                      {/* Tooltip */}
                      {isHovered && (
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#2b2118] text-white dark:bg-[#170f2b] dark:text-[#b9a3f5] border border-[#f5b83d] dark:border-[#b9a3f5] px-2.5 py-1 rounded font-mono-data text-xs font-bold z-20 shadow-xl whitespace-nowrap">
                          {mKey}: ₹{val.toFixed(2)}
                        </div>
                      )}

                      <div
                        className={`w-full max-w-[36px] rounded-t transition-all duration-300 ${
                          metricMode === 'debit'
                            ? isHovered
                              ? 'bg-rose-600 dark:bg-[#ffb4ab] shadow-md'
                              : 'bg-rose-400/60 dark:bg-[#ffb4ab]/40 hover:bg-rose-500'
                            : metricMode === 'credit'
                            ? isHovered
                              ? 'bg-emerald-600 dark:bg-[#4edea3] shadow-md'
                              : 'bg-emerald-400/60 dark:bg-[#4edea3]/40 hover:bg-emerald-500'
                            : isHovered
                            ? 'bg-[#e08e0b] dark:bg-[#b9a3f5] shadow-md'
                            : 'bg-[#f5b83d]/60 dark:bg-[#b9a3f5]/40 hover:bg-[#f2a91a]'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      ></div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between font-mono-data text-[11px] text-[#8a7460] dark:text-[#a897c9] mt-3 px-2">
                {pastMonths.map((mKey) => (
                  <span key={mKey} className="text-center truncate px-0.5">
                    {mKey}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
};
