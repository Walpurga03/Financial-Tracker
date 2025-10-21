import { writable } from 'svelte/store';
import type { Entry } from './types';
import { loadEntries, saveEntries } from './utils';

// Store for entries
export const entries = writable<Entry[]>(loadEntries());

// Subscribe to save changes automatically
entries.subscribe(saveEntries);

// Dark mode store with LocalStorage persistence
const DARK_MODE_KEY = 'financial-tracker-dark-mode';

function loadDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  const stored = localStorage.getItem(DARK_MODE_KEY);
  return stored ? JSON.parse(stored) : false;
}

export const darkMode = writable<boolean>(loadDarkMode());

// Save dark mode changes automatically
darkMode.subscribe(value => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(DARK_MODE_KEY, JSON.stringify(value));
  }
});
