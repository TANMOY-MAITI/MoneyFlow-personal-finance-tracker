# PROJECT_BUILD_PLAN.md — MoneyFlow

## Executive Summary
**MoneyFlow** is a high-precision personal finance tracking app engineered with React 18, TypeScript, and Tailwind CSS. The system provides real-time income/expense logging, daily budget limit monitoring, non-essential spending analysis, and monthly trends visualization.

---

## Technical Stack Architecture

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 18 with Vite |
| **Language** | TypeScript (Strict Type Safety) |
| **Styling** | Tailwind CSS with custom CSS glassmorphic utility classes |
| **Typography** | Inter & Geist Display / Mono |
| **Iconography** | Google Material Symbols Outlined |
| **Persistence** | Browser `localStorage` with initial zero-state fallback |

---

## Architectural Breakdown & Core Views

### 1. Key-pad Entry View (`EntryView.tsx`)
- **Key-pad Input Matrix**: Custom numeric keypad (0-9, `.`, `⌫`) with direct keyboard support.
- **Transaction Types**: Toggle between **Debit** (`DEBIT`) and **Credit** (`CREDIT`).
- **Category Selector**: Quick category selector chips (Coffee, Subscriptions, Food, Commute, Office, Software, Shopping, Utilities).
- **Interactive Recent Activity**: Lists recent transactions logged in current session with quick-delete support.

### 2. Daily Pulse & Summary View (`SummaryView.tsx`)
- **Spend Vs Limit Progress Bar**: Visual radial/linear meter displaying total daily spend against custom daily limit (default `₹2,000`).
- **Editable Daily Limit**: In-place editing of daily spend threshold with instant persistence.
- **Non-Essential Spend Advisor**: Identifies non-essential transactions (e.g., coffee, streaming) with potential monthly savings calculators.
- **Actionable Optimization Cards**: Interactive subscription and spend review modal dialogs.

### 3. Analytics & Trends Dashboard (`TrendsView.tsx`)
- **Bento-Grid Analytics**: Financial telemetry metrics showcasing total ledger volume, net intake, balance, and investment potential.
- **Visual Category Breakdown**: Interactive category spend bars with percentage distribution.
- **System Activity Feed**: Real-time event log tracking system intake and logging events.
- **CSV Data Export**: Instant export of transaction history to standard `.csv` file.

### 4. Transaction History Modal (`TransactionHistoryModal.tsx`)
- **Search & Filtering**: Search transactions by category or note; filter by Type (`ALL`, `DEBIT`, `CREDIT`).
- **Surgical Item Removal**: Single-click transaction deletion with live balance recalculation.

---

## Localization & Formatting Standards
- **Currency Symbol**: `₹` (Indian Rupee) across all views, keypads, modals, and charts.
- **Number Formatting**: `en-IN` locale formatting for monetary amounts (`₹1,24,592.00`).

---

## Development Milestones

- [x] **Milestone 1**: Initial setup with React, Tailwind CSS, and Material Symbols.
- [x] **Milestone 2**: Core keypad entry interface and category picker implementation.
- [x] **Milestone 3**: Daily Summary view with dynamic budget meter and editable limit.
- [x] **Milestone 4**: Currency conversion to INR (`₹`) across all components, modals, and export utilities.
- [x] **Milestone 5**: Full transaction history log inspector with filter and deletion capabilities.
- [x] **Milestone 6**: Local storage persistence engine ensuring transaction data is preserved across page refreshes.
- [x] **Milestone 7**: Complete documentation (`AGENTS.md` and `PROJECT_BUILD_PLAN.md`).
