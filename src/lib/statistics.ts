import type { Entry } from './types';

// Calculate average expense for a given period
export function getAverageExpense(entries: Entry[], month?: string): number {
  const filtered = entries.filter(e => 
    e.type === 'expense' && (!month || e.date.startsWith(month))
  );
  if (filtered.length === 0) return 0;
  const total = filtered.reduce((sum, e) => sum + e.amount, 0);
  return total / filtered.length;
}

// Calculate average income for a given period
export function getAverageIncome(entries: Entry[], month?: string): number {
  const filtered = entries.filter(e => 
    e.type === 'income' && (!month || e.date.startsWith(month))
  );
  if (filtered.length === 0) return 0;
  const total = filtered.reduce((sum, e) => sum + e.amount, 0);
  return total / filtered.length;
}

// Get top categories by amount
export function getTopCategories(
  entries: Entry[], 
  type: 'income' | 'expense', 
  limit = 5
): Array<[string, number]> {
  const categoryTotals = entries
    .filter(e => e.type === type)
    .reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {} as Record<string, number>);
  
  return Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit);
}

// Calculate savings rate (percentage)
export function getSavingsRate(income: number, expense: number): number {
  if (income === 0) return 0;
  return ((income - expense) / income) * 100;
}

// Get spending trend (comparing current month to previous)
export function getSpendingTrend(entries: Entry[], currentMonth: string): {
  current: number;
  previous: number;
  change: number;
  changePercent: number;
} {
  const currentExpenses = entries
    .filter(e => e.type === 'expense' && e.date.startsWith(currentMonth))
    .reduce((sum, e) => sum + e.amount, 0);
  
  // Calculate previous month
  const [year, month] = currentMonth.split('-').map(Number);
  const prevDate = new Date(year, month - 2, 1); // month - 2 because months are 0-indexed
  const previousMonth = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;
  
  const previousExpenses = entries
    .filter(e => e.type === 'expense' && e.date.startsWith(previousMonth))
    .reduce((sum, e) => sum + e.amount, 0);
  
  const change = currentExpenses - previousExpenses;
  const changePercent = previousExpenses === 0 ? 0 : (change / previousExpenses) * 100;
  
  return {
    current: currentExpenses,
    previous: previousExpenses,
    change,
    changePercent
  };
}

// Get total count of entries
export function getEntryCount(entries: Entry[], type?: 'income' | 'expense'): number {
  if (!type) return entries.length;
  return entries.filter(e => e.type === type).length;
}