# AGENTS.md — MoneyFlow Guidelines

This repository hosts **MoneyFlow**, a real-time financial tracking and telemetry web application engineered with React, TypeScript, and Tailwind CSS.

---

## Core System Guidelines

### 1. Currency & Localization Standard
- **Currency Symbol**: Always use Indian Rupee (`₹`).
- **Formatting**: Format currency strings using standard `₹` prefix and `en-IN` number formatting (e.g., `₹1,24,592.00`).
- **No USD/Dollar Defaults**: Do not introduce `$` symbols in any part of the UI or calculation displays.

### 2. User State & Data Discipline
- **Zero Pre-populated Mock Transactions**: The transaction ledger starts empty (`[]`) for new sessions so that all entries originate strictly from user input.
- **Local Persistence**: All user-entered transactions and savings flags are saved to `localStorage` (`fintech_transactions` and `fintech_nonessentials`).
- **State Integrity**: Maintain clean React state updates without mutative side-effects or array push calls.

### 3. Design Language & Aesthetics
- **Theme**: Dark Slate Canvas (`#081425`), high-contrast electric accents (`#adc6ff`, `#4cd7f6`, `#4edea3`, `#ffb4ab`).
- **Typography**:
  - `Inter` for display and body text.
  - `Geist` (`font-mono-data`, `font-label-caps`) for tabular financial numbers, dates, timestamps, and labels.
- **Glassmorphic Cards**: Use `.glass-card` CSS utility class for elevated telemetry containers (`background: rgba(21, 32, 49, 0.6)` with backdrop blur).
- **Icons**: Use Google Material Symbols Outlined (`<span className="material-symbols-outlined">...</span>`). Add `.icon-filled` for filled states.

### 4. Navigation Architecture
- **Desktop**: Top Navigation bar with `Entry`, `Summary`, `Trends`, theme toggle, and live Transaction Log modal launcher.
- **Mobile**: Fixed bottom navigation bar with rounded active indicators.

---

## Code Base Structure

```
/src
  ├── App.tsx                     # Top-level state holder (transactions, local storage)
  ├── types.ts                    # Shared TypeScript interfaces (Transaction, Category, etc.)
  ├── data/
  │   └── initialData.ts          # Default category icons and initial state definitions
  ├── components/
  │   ├── Header.tsx              # Desktop Top App Bar with theme toggle & transaction count
  │   ├── BottomNavBar.tsx        # Mobile fixed navigation bar
  │   ├── EntryView.tsx           # Manual transaction key-pad entry interface
  │   ├── SummaryView.tsx         # Daily Pulse, spend progress bar, non-essential advice
  │   ├── TrendsView.tsx          # Analytics dashboard, bento grid, category chart, trends
  │   └── TransactionHistoryModal.tsx # Full logs inspector with filter, search, and delete
```

---

## Build & Verification Commands

- **Build Application**: `npm run build`
- **TypeScript & Lint Validation**: `npm run lint`
- **Dev Server**: `npm run dev` (Binds to `0.0.0.0:3000`)
