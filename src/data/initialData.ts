import { Category, Transaction, DailySavingsItem } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'coffee', name: 'Coffee', icon: 'coffee' },
  { id: 'software', name: 'Software', icon: 'terminal' },
  { id: 'commute', name: 'Commute', icon: 'directions_subway' },
  { id: 'food', name: 'Food', icon: 'restaurant' },
  { id: 'rent', name: 'Rent', icon: 'home' },
  { id: 'server', name: 'Server', icon: 'dns' },
  { id: 'hardware', name: 'Hardware', icon: 'memory' },
  { id: 'office', name: 'Office', icon: 'work' },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [];

export const INITIAL_NON_ESSENTIALS: DailySavingsItem[] = [];

