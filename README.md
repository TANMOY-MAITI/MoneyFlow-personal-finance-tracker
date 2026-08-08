# MoneyFlow — Personal Finance Tracker

A fast, minimal personal finance tracker for logging daily transactions, watching your spend against a daily limit, and understanding your spending patterns over time — all stored locally in your browser, no account or backend required.

## Features

- **Quick Entry** — A dedicated keypad-style entry screen for logging debit/credit transactions with category tags and notes.
- **Daily Pulse Summary** — See today's total spend against an editable daily limit, plus a breakdown of non-essential purchases and potential monthly savings.
- **Analytics Dashboard** — Real spending analytics computed entirely from your own transaction history: total volume, net balance, average transaction size, largest expense, category breakdown, and a 6-month trend chart.
- **Transaction History** — Full searchable, filterable log of every transaction, with one-click deletion.
- **JSON Export** — Export your full financial summary and transaction history as a JSON report.
- **Light & Dark Mode** — A warm, sunset-inspired light theme and a deep purple night theme, toggle in the header.
- **Fully Local** — All data is stored in your browser's `localStorage`. Nothing is sent to a server. Clearing your browser data will clear your transactions.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | React 19 + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | Google Material Symbols Outlined |
| Fonts | Inter, Geist |
| Persistence | Browser `localStorage` |

## Run Locally

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:3000)
npm run dev

# Type-check the project
npm run lint

# Build for production
npm run build
```

The production build outputs to `dist/`.

## Deploy to Vercel

This project deploys as a static Vite build with no environment variables or backend required.

**Option A — Vercel Dashboard**
1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com), sign in, and click **Add New → Project**.
3. Import this repo. Vercel auto-detects the Vite framework, build command (`npm run build`), and output directory (`dist`).
4. Click **Deploy**.

**Option B — Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel --prod
```

A `vercel.json` is included with an SPA rewrite rule so client-side routing doesn't break on page refresh.

## Project Structure

```
/src
  ├── App.tsx                          # Root component: top-level state + localStorage sync
  ├── types.ts                         # Shared TypeScript types
  ├── data/
  │   └── initialData.ts               # Category definitions, empty initial state
  └── components/
      ├── Header.tsx                   # Desktop top nav + theme toggle
      ├── BottomNavBar.tsx             # Mobile bottom nav
      ├── EntryView.tsx                # Transaction entry keypad
      ├── SummaryView.tsx              # Daily spend summary
      ├── TrendsView.tsx               # Analytics dashboard
      └── TransactionHistoryModal.tsx  # Full transaction log inspector
```

## Data & Privacy

MoneyFlow stores two keys in `localStorage`:
- `fintech_transactions` — your logged transactions
- `fintech_nonessentials` — flagged non-essential spend items

No data ever leaves your browser. There is no account system, no analytics tracking, and no external API calls made by the app itself.

## License

This project has no license file yet — add one (MIT, for example) before making the repo public if you want to define reuse terms.
