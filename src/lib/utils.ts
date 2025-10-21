import { z } from 'zod';
import type { Entry, MonthlySummary } from './types';
import jsPDF from 'jspdf';

// Persistence using LocalStorage
const STORAGE_KEY = 'financial-entries';

export function loadEntries(): Entry[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveEntries(entries: Entry[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }
}

// Validation schema with Zod
const entrySchema = z.object({
  type: z.enum(['income', 'expense']),
  amount: z.number().positive(),
  category: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  description: z.string().optional()
});

// Simple ID generator (alternative to uuid)
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function validateEntry(data: Partial<Entry>): Entry {
  try {
    const validated = entrySchema.parse(data);
    return { ...validated, id: generateId() } as Entry;
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstError = error.errors[0];
      const fieldName = firstError.path.join('.');
      const message = firstError.message;
      throw new Error(`Ungültige Eingabe bei ${fieldName}: ${message}`);
    }
    throw new Error('Ungültige Eingabedaten');
  }
}

// Calculate monthly summary
export function getMonthlySummaries(entries: Entry[]): MonthlySummary[] {
  const summaries = new Map<string, { income: number; expense: number }>();

  entries.forEach(entry => {
    const month = entry.date.slice(0, 7);  // YYYY-MM
    if (!summaries.has(month)) {
      summaries.set(month, { income: 0, expense: 0 });
    }
    const sum = summaries.get(month)!;
    if (entry.type === 'income') sum.income += entry.amount;
    else sum.expense += entry.amount;
  });

  return Array.from(summaries.entries()).map(([month, { income, expense }]) => ({
    month,
    income,
    expense,
    balance: income - expense
  })).sort((a, b) => b.month.localeCompare(a.month));
}

// Get categories for charts
export function getCategoryData(entries: Entry[], type: 'income' | 'expense', month?: string): Record<string, number> {
  const filtered = entries.filter(e => e.type === type && (!month || e.date.startsWith(month)));
  const categories = filtered.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>);
  return categories;
}

// CSV escape function for security
function escapeCSV(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

// Export to CSV with proper escaping
export function exportToCSV(entries: Entry[]) {
  const headers = 'ID,Typ,Betrag,Kategorie,Datum,Beschreibung\n';
  const rows = entries.map(e =>
    [
      e.id,
      e.type === 'income' ? 'Einnahme' : 'Ausgabe',
      e.amount.toFixed(2),
      escapeCSV(e.category),
      e.date,
      escapeCSV(e.description || '')
    ].join(',')
  ).join('\n');
  
  const csv = headers + rows;
  // Add BOM for Excel compatibility
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `finanz-daten-${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// Export to PDF (using jsPDF)
export function exportToPDF(entries: Entry[]) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('Financial Entries', 10, 10);
  doc.setFontSize(10);
  let y = 20;
  entries.forEach(e => {
    if (y > 280) {
      doc.addPage();
      y = 20;
    }
    doc.text(`${e.date} - ${e.type}: €${e.amount} (${e.category})`, 10, y);
    if (e.description) {
      y += 5;
      doc.text(`  ${e.description}`, 10, y);
    }
    y += 10;
  });
  doc.save(`finanz-daten-${new Date().toISOString().slice(0,10)}.pdf`);
}

// Export backup as JSON
export function exportBackup(entries: Entry[]) {
  const backup = {
    version: '1.0',
    exportDate: new Date().toISOString(),
    entries
  };
  const json = JSON.stringify(backup, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `finanz-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// Import backup from JSON file
export function importBackup(file: File): Promise<Entry[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const backup = JSON.parse(e.target?.result as string);
        if (backup.version && Array.isArray(backup.entries)) {
          // Validate each entry
          const validatedEntries = backup.entries.map((entry: any) => {
            if (!entry.id || !entry.type || !entry.amount || !entry.category || !entry.date) {
              throw new Error('Ungültiges Backup-Format');
            }
            return entry as Entry;
          });
          resolve(validatedEntries);
        } else {
          reject(new Error('Ungültiges Backup-Format'));
        }
      } catch (error) {
        reject(new Error('Fehler beim Lesen der Backup-Datei'));
      }
    };
    reader.onerror = () => reject(new Error('Fehler beim Lesen der Datei'));
    reader.readAsText(file);
  });
}
