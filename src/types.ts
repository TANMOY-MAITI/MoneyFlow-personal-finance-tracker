export type TransactionType = 'DEBIT' | 'CREDIT';

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  categoryIcon: string;
  note: string;
  timestamp: string; // ISO string
  isNonEssential?: boolean;
}

export interface DailySavingsItem {
  id: string;
  name: string;
  time: string;
  amount: number;
  icon: string;
  category: string;
  flaggedReason?: string;
}

export type ActiveTab = 'entry' | 'summary' | 'trends';

