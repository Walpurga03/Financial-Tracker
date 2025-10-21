<script lang="ts">
  import { entries } from '$lib/stores';
  import { validateEntry } from '$lib/utils';
  import type { Entry } from '$lib/types';
  import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '$lib/categories';

  let formData: Partial<Entry> = {
    type: 'expense',
    amount: 0,
    category: '',
    date: new Date().toISOString().slice(0,10)
  };
  let error: string | null = null;
  let success: boolean = false;

  // Get categories based on entry type
  $: categories = formData.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  function submit() {
    error = null;
    success = false;
    try {
      const validated = validateEntry(formData);
      entries.update(e => [...e, validated]);
      success = true;
      // Reset form
      formData = { 
        type: 'expense', 
        amount: 0, 
        category: '', 
        date: new Date().toISOString().slice(0,10),
        description: ''
      };
    } catch (err) {
      error = (err as Error).message;
    }
  }
</script>

<form on:submit|preventDefault={submit} class="space-y-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 max-w-2xl mx-auto">
  <div class="text-center mb-8">
    <h2 class="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent mb-4">💼 Neuer Eintrag</h2>
    <p class="text-xl text-gray-600 dark:text-gray-300">Füge eine neue Einnahme oder Ausgabe hinzu.</p>
  </div>
  <div>
    <label for="type" class="block text-lg font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center">
      <span class="mr-2">🏷️</span> Typ:
    </label>
    <select 
      id="type"
      bind:value={formData.type} 
      aria-label="Entry Type"
      class="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 focus:border-indigo-500 transition-all duration-300 text-lg shadow-lg"
    >
      <option value="income">💰 Einnahme</option>
      <option value="expense">💸 Ausgabe</option>
    </select>
  </div>

  <div>
    <label for="amount" class="block text-lg font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center">
      <span class="mr-2">💵</span> Betrag (€):
    </label>
    <input 
      id="amount"
      type="number" 
      bind:value={formData.amount} 
      min="0" 
      step="0.01"
      aria-label="Amount"
      required
      class="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 focus:border-indigo-500 transition-all duration-300 text-lg shadow-lg"
    />
  </div>

  <div>
    <label for="category" class="block text-lg font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center">
      <span class="mr-2">📂</span> Kategorie:
    </label>
    <input
      id="category"
      type="text"
      bind:value={formData.category}
      list="category-suggestions"
      aria-label="Category"
      placeholder="z.B. Gehalt, Miete, Essen"
      required
      class="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 focus:border-indigo-500 transition-all duration-300 text-lg shadow-lg"
    />
    <datalist id="category-suggestions">
      {#each categories as cat}
        <option value={cat}></option>
      {/each}
    </datalist>
  </div>

  <div>
    <label for="date" class="block text-lg font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center">
      <span class="mr-2">📅</span> Datum:
    </label>
    <input 
      id="date"
      type="date" 
      bind:value={formData.date} 
      aria-label="Date"
      required
      class="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 focus:border-indigo-500 transition-all duration-300 text-lg shadow-lg"
    />
  </div>

  <div>
    <label for="description" class="block text-lg font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center">
      <span class="mr-2">📝</span> Beschreibung (optional):
    </label>
    <textarea 
      id="description"
      bind:value={formData.description} 
      aria-label="Description"
      rows="5"
      placeholder="Zusätzliche Notizen..."
      class="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 focus:border-indigo-500 transition-all duration-300 text-lg shadow-lg resize-none"
    ></textarea>
  </div>

  <button 
    type="submit"
    class="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
  >
    💾 Speichern
  </button>

  {#if error}
    <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-xl">
      <p class="text-red-700 dark:text-red-400 font-medium">❌ {error}</p>
    </div>
  {/if}

  {#if success}
    <div class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-xl">
      <p class="text-green-700 dark:text-green-400 font-medium">✅ Eintrag erfolgreich gespeichert!</p>
    </div>
  {/if}
</form>
