import React, { useState } from 'react';
import { Transaction, DailySavingsItem } from '../types';

interface SummaryViewProps {
  transactions: Transaction[];
  nonEssentials: DailySavingsItem[];
  onRemoveNonEssential?: (id: string) => void;
  dailyLimit: number;
  setDailyLimit: (limit: number) => void;
}

export const SummaryView: React.FC<SummaryViewProps> = ({
  transactions,
  nonEssentials,
  onRemoveNonEssential,
  dailyLimit,
  setDailyLimit,
}) => {
  const [showTakeActionModal, setShowTakeActionModal] = useState(false);
  const [isEditingLimit, setIsEditingLimit] = useState(false);
  const [tempLimit, setTempLimit] = useState(dailyLimit.toString());
  const [actionDone, setActionDone] = useState(false);

  // Compute total debit spend for today
  const todayDebits = transactions.filter((t) => t.type === 'DEBIT');
  const totalTodaySpend = todayDebits.reduce((acc, curr) => acc + curr.amount, 0);
  const spendPercentage = Math.min(Math.round((totalTodaySpend / dailyLimit) * 100), 100);

  // Calculate potential savings from flagged items
  const totalPotentialSavings = nonEssentials.reduce((acc, curr) => acc + curr.amount, 0);

  // Real week-over-week spend comparison (rolling 7-day windows, based on actual transaction timestamps)
  const now = new Date();
  const startOfThisWeek = new Date(now);
  startOfThisWeek.setHours(0, 0, 0, 0);
  startOfThisWeek.setDate(startOfThisWeek.getDate() - 6);

  const startOfLastWeek = new Date(startOfThisWeek);
  startOfLastWeek.setDate(startOfThisWeek.getDate() - 7);

  const thisWeekSpend = transactions
    .filter((t) => t.type === 'DEBIT' && new Date(t.timestamp) >= startOfThisWeek)
    .reduce((acc, t) => acc + t.amount, 0);

  const lastWeekSpend = transactions
    .filter((t) => {
      const d = new Date(t.timestamp);
      return t.type === 'DEBIT' && d >= startOfLastWeek && d < startOfThisWeek;
    })
    .reduce((acc, t) => acc + t.amount, 0);

  let weeklyTrendLabel: string;
  let weeklyTrendSublabel: string;
  let weeklyTrendIcon: string;
  let weeklyTrendColorClass: string;

  if (lastWeekSpend === 0 && thisWeekSpend === 0) {
    weeklyTrendLabel = 'No Data';
    weeklyTrendSublabel = 'Log entries to see trend';
    weeklyTrendIcon = 'show_chart';
    weeklyTrendColorClass = 'text-[#8a7460] dark:text-[#a897c9]';
  } else if (lastWeekSpend === 0) {
    weeklyTrendLabel = 'New';
    weeklyTrendSublabel = 'First week of activity';
    weeklyTrendIcon = 'fiber_new';
    weeklyTrendColorClass = 'text-[#e08e0b] dark:text-[#b9a3f5]';
  } else {
    const pctChange = ((thisWeekSpend - lastWeekSpend) / lastWeekSpend) * 100;
    const isDown = pctChange < 0;
    weeklyTrendLabel = `${isDown ? '-' : '+'}${Math.abs(Math.round(pctChange))}%`;
    weeklyTrendSublabel = isDown ? 'Less than last week' : 'More than last week';
    weeklyTrendIcon = isDown ? 'trending_down' : 'trending_up';
    // Spending less = good (green), spending more = flagged (rose)
    weeklyTrendColorClass = isDown ? 'text-emerald-600 dark:text-[#4edea3]' : 'text-rose-600 dark:text-[#ffb4ab]';
  }

  // Formatted date string
  const dateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const handleSaveLimit = () => {
    const parsed = parseFloat(tempLimit);
    if (!isNaN(parsed) && parsed > 0) {
      setDailyLimit(parsed);
    }
    setIsEditingLimit(false);
  };

  return (
    <main className="px-4 py-6 max-w-3xl mx-auto space-y-6 pb-28 md:pb-10">
      {/* Header Section */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="font-bold text-2xl md:text-3xl text-[#2b2118] dark:text-[#f0eaff]">Daily Pulse</h1>
          <p className="font-mono-data text-xs md:text-sm text-[#8a7460] dark:text-[#cabfe8] mt-0.5">{dateStr}</p>
        </div>
      </section>

      {/* Spend Display Card */}
      <section className="glass-card rounded-xl p-6 relative overflow-hidden flex flex-col items-center justify-center min-h-[160px] shadow-sm">
        <div className="font-label-caps text-xs text-[#8a7460] dark:text-[#cabfe8] mb-2 uppercase tracking-widest font-semibold">
          Today's Total Spend
        </div>
        <div className="font-bold text-4xl md:text-5xl text-[#e08e0b] dark:text-[#b9a3f5] tracking-tighter font-mono-data">
          ₹{totalTodaySpend.toFixed(2)}
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-xs mt-4 bg-[#eaddc4] dark:bg-[#3d2e5c] rounded-full h-2.5 overflow-hidden shadow-inner">
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              spendPercentage > 90
                ? 'bg-rose-500'
                : 'bg-gradient-to-r from-[#f2a91a] to-[#f97316] dark:from-[#b9a3f5] dark:to-[#d9a3f5]'
            }`}
            style={{ width: `${spendPercentage}%` }}
          ></div>
        </div>

        {/* Bar Footer & Daily Limit edit */}
        <div className="w-full max-w-xs mt-2 flex justify-between items-center font-mono-data text-[#6b5842] dark:text-[#cabfe8] text-xs">
          {isEditingLimit ? (
            <div className="flex items-center gap-1">
              <span>Limit: ₹</span>
              <input
                type="number"
                value={tempLimit}
                onChange={(e) => setTempLimit(e.target.value)}
                className="w-20 bg-white border border-[#d9c7a8] dark:bg-[#241a3d] dark:border-[#6b5490] rounded px-1.5 py-0.5 text-xs text-[#2b2118] dark:text-white"
              />
              <button
                onClick={handleSaveLimit}
                className="bg-[#e08e0b] text-white dark:bg-[#8b5cf6] dark:text-[#170f2b] px-2 py-0.5 rounded font-bold text-[10px]"
              >
                Save
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setTempLimit(dailyLimit.toString());
                setIsEditingLimit(true);
              }}
              className="hover:text-[#e08e0b] dark:hover:text-[#b9a3f5] underline underline-offset-2 flex items-center gap-1 text-[11px]"
              title="Click to change daily limit"
            >
              <span>Daily Limit: ₹{dailyLimit}</span>
              <span className="material-symbols-outlined text-xs">edit</span>
            </button>
          )}
          <span className="font-bold">{spendPercentage}% Used</span>
        </div>
      </section>

      {/* Potential Savings Bento */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Highlight Card */}
        <div className="col-span-1 md:col-span-2 glass-card rounded-xl p-5 relative overflow-hidden shadow-sm">
          <div className="flex items-start justify-between mb-4 relative z-10">
            <div>
              <div className="flex items-center gap-1.5 text-emerald-600 dark:text-[#4edea3] mb-1">
                <span className="material-symbols-outlined icon-filled text-lg">lightbulb</span>
                <span className="font-label-caps text-xs uppercase font-bold tracking-wider">
                  Potential Savings
                </span>
              </div>
              <div className="font-bold text-lg md:text-xl text-[#2b2118] dark:text-[#f0eaff]">Unnecessary Expenses</div>
            </div>
            <div className="font-mono-data font-bold text-sm text-emerald-700 bg-emerald-50 dark:text-[#4edea3] dark:bg-[#4edea3]/10 px-3 py-1 rounded border border-emerald-200 dark:border-transparent">
              +₹{totalPotentialSavings.toFixed(2)}
            </div>
          </div>
          <p className="font-body-sm text-xs md:text-sm text-[#6b5842] dark:text-[#cabfe8] mb-4 relative z-10">
            You spent extra on items categorized as 'non-essential' today. Small cuts here can boost your weekly savings goal.
          </p>

          <div className="space-y-2 relative z-10">
            {nonEssentials.length === 0 ? (
              <div className="p-3 bg-[#fdf6ec] dark:bg-[#3d2e5c]/30 rounded-lg text-center text-xs text-emerald-600 dark:text-[#4edea3] font-medium border border-[#eaddc4] dark:border-transparent">
                ✓ No non-essential expenses flagged for today! Excellent discipline.
              </div>
            ) : (
              nonEssentials.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-[#fdf6ec] border border-[#eaddc4] dark:bg-[#3d2e5c]/40 dark:border-[#6b5490]/20 rounded-lg hover:border-[#f7cd7a] dark:hover:border-[#4edea3]/30 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#eaddc4] dark:bg-[#3d2e5c] flex items-center justify-center text-[#4a3826] dark:text-[#cabfe8]">
                      <span className="material-symbols-outlined text-base">{item.icon}</span>
                    </div>
                    <div>
                      <div className="font-medium text-sm text-[#2b2118] dark:text-[#f0eaff]">{item.name}</div>
                      <div className="font-mono-data text-[11px] text-[#8a7460] dark:text-[#cabfe8]">{item.time}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="font-mono-data font-bold text-sm text-rose-600 dark:text-[#ffb4ab]">
                      ₹{item.amount.toFixed(2)}
                    </div>
                    {onRemoveNonEssential && (
                      <button
                        onClick={() => onRemoveNonEssential(item.id)}
                        className="p-1 hover:bg-rose-100 text-rose-600 dark:hover:bg-[#ffb4ab]/20 dark:text-[#ffb4ab] rounded transition-colors"
                        title="Dismiss or mark essential"
                      >
                        <span className="material-symbols-outlined text-base">close</span>
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Actionable Tip Card */}
        <div
          onClick={() => setShowTakeActionModal(true)}
          className="glass-card rounded-xl p-5 flex flex-col justify-between hover:border-[#f7cd7a] dark:hover:border-[#b9a3f5]/40 transition-colors cursor-pointer group shadow-sm"
        >
          <div>
            <span className="material-symbols-outlined text-[#e08e0b] dark:text-[#d9a3f5] mb-3 block text-2xl">
              cancel
            </span>
            <h3 className="font-bold text-base text-[#2b2118] dark:text-[#f0eaff] mb-1">Review Subscriptions</h3>
            <p className="font-body-sm text-xs text-[#6b5842] dark:text-[#cabfe8] leading-relaxed">
              Review and cancel unused recurring subscriptions to save money immediately.
            </p>
          </div>
          <div className="mt-4 text-[#e08e0b] dark:text-[#d9a3f5] font-label-caps text-xs uppercase font-bold group-hover:text-[#a85d08] dark:group-hover:text-[#b9a3f5] transition-colors flex items-center gap-1">
            TAKE ACTION <span className="material-symbols-outlined text-base">arrow_forward</span>
          </div>
        </div>

        {/* Mini Stat Card */}
        <div className="glass-card rounded-xl p-5 flex flex-col justify-between shadow-sm">
          <div>
            <span className={`material-symbols-outlined mb-3 block text-2xl ${weeklyTrendColorClass}`}>
              {weeklyTrendIcon}
            </span>
            <h3 className="font-body-sm text-xs text-[#8a7460] dark:text-[#cabfe8] mb-1">Weekly Trend</h3>
          </div>
          <div>
            <div className="font-bold text-xl md:text-2xl text-[#2b2118] dark:text-[#f0eaff] font-mono-data">{weeklyTrendLabel}</div>
            <div className={`font-mono-data text-[11px] mt-1 ${weeklyTrendColorClass}`}>{weeklyTrendSublabel}</div>
          </div>
        </div>
      </section>

      {/* Action Modal */}
      {showTakeActionModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#eaddc4] dark:bg-[#2b1f47] dark:border-[#6b5490] rounded-xl max-w-md w-full p-6 shadow-2xl relative text-[#2b2118] dark:text-[#f0eaff]">
            <button
              onClick={() => setShowTakeActionModal(false)}
              className="absolute top-4 right-4 text-[#a6906f] hover:text-[#3d2e1f] dark:hover:text-white"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#fef6e7] dark:bg-[#d9a3f5]/20 text-[#e08e0b] dark:text-[#d9a3f5] flex items-center justify-center">
                <span className="material-symbols-outlined">subscriptions</span>
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#2b2118] dark:text-white">Subscription Management</h3>
                <p className="text-xs text-[#8a7460] dark:text-[#cabfe8]">Recurring Subscriptions</p>
              </div>
            </div>

            {actionDone ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 dark:bg-[#4edea3]/20 dark:border-[#4edea3]/40 rounded-lg text-center space-y-2">
                <span className="material-symbols-outlined text-3xl text-emerald-600 dark:text-[#4edea3]">task_alt</span>
                <p className="text-sm font-bold text-[#2b2118] dark:text-white">Action Completed!</p>
                <p className="text-xs text-[#6b5842] dark:text-[#cabfe8]">
                  Subscription flagged as review completed.
                </p>
                <button
                  onClick={() => setShowTakeActionModal(false)}
                  className="mt-2 px-4 py-2 bg-emerald-600 text-white dark:bg-[#4edea3] dark:text-[#002113] rounded font-bold text-xs"
                >
                  Close
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-[#6b5842] dark:text-[#cabfe8] leading-relaxed">
                  Reviewing non-essential recurring charges periodically helps lower monthly fixed expenses.
                </p>
                <div className="flex gap-3 justify-end pt-2">
                  <button
                    onClick={() => setShowTakeActionModal(false)}
                    className="px-4 py-2 border border-[#d9c7a8] text-[#6b5842] dark:border-[#6b5490] dark:text-[#cabfe8] rounded text-xs hover:bg-[#f5ead9] dark:hover:bg-[#3d2e5c]"
                  >
                    Remind Me Later
                  </button>
                  <button
                    onClick={() => {
                      setActionDone(true);
                    }}
                    className="px-4 py-2 bg-rose-600 text-white dark:bg-[#ffb4ab] dark:text-[#690005] rounded text-xs font-bold hover:bg-rose-700"
                  >
                    Mark Reviewed
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
