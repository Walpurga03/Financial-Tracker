// TypeScript types for the app

export interface Entry {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;  // ISO format: YYYY-MM-DD
  description?: string;
}

export interface MonthlySummary {
  month: string;  // YYYY-MM
  income: number;
  expense: number;
  balance: number;
}
