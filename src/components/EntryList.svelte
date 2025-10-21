<script lang="ts">
  import { entries } from '$lib/stores';
  import type { Entry } from '$lib/types';
  import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '$lib/categories';
  import { validateEntry } from '$lib/utils';

  export let selectedMonth: string | undefined;

  let editingId: string | null = null;
  let editData: Partial<Entry> = {};
  let editError: string | null = null;

  function deleteEntry(id: string) {
    if (confirm('Möchtest du diesen Eintrag wirklich löschen?')) {
      entries.update((e: Entry[]) => e.filter((entry: Entry) => entry.id !== id));
    }
  }

  function startEdit(entry: Entry) {
    editingId = entry.id;
    editData = { ...entry };
    editError = null;
  }

  function cancelEdit() {
    editingId = null;
    editData = {};
    editError = null;
  }

  function saveEdit() {
    if (!editingId || !editData) return;
    
    editError = null;
    try {
      // Validate the edited data (without creating new ID)
      const validated = validateEntry(editData);
      
      entries.update(e => e.map(entry =>
        entry.id === editingId ? { ...validated, id: editingId } : entry
      ));
      
      editingId = null;
      editData = {};
    } catch (error) {
      editError = (error as Error).message;
    }
  }

  $: filteredEntries = $entries
    .filter((e: Entry) => !selectedMonth || e.date.startsWith(selectedMonth))
    .sort((a: Entry, b: Entry) => b.date.localeCompare(a.date));

  $: categories = editData.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
</script>

{#if filteredEntries.length === 0}
  <p class="text-gray-500 dark:text-gray-400 text-center py-4">
    Keine Einträge für diesen Monat vorhanden.
  </p>
{:else}
  <div class="space-y-4">
    {#each filteredEntries as entry}
      <div class="border border-gray-200 dark:border-gray-600 rounded-xl p-5 hover:shadow-md dark:hover:shadow-lg transition-all duration-200 bg-gray-50 dark:bg-gray-700">
        {#if editingId === entry.id}
          <!-- Edit Mode -->
          <div class="space-y-4">
            <div class="flex items-center gap-2 mb-4">
              <span class="text-2xl">✏️</span>
              <h3 class="text-lg font-bold text-gray-900 dark:text-white">Eintrag bearbeiten</h3>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label for="edit-type-{entry.id}" class="block text-sm font-medium mb-2">Typ:</label>
                <select
                  id="edit-type-{entry.id}"
                  bind:value={editData.type}
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
                >
                  <option value="income">💰 Einnahme</option>
                  <option value="expense">💸 Ausgabe</option>
                </select>
              </div>

              <div>
                <label for="edit-amount-{entry.id}" class="block text-sm font-medium mb-2">Betrag (€):</label>
                <input
                  id="edit-amount-{entry.id}"
                  type="number"
                  bind:value={editData.amount}
                  min="0"
                  step="0.01"
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label for="edit-category-{entry.id}" class="block text-sm font-medium mb-2">Kategorie:</label>
                <input
                  id="edit-category-{entry.id}"
                  type="text"
                  bind:value={editData.category}
                  list="edit-category-suggestions-{entry.id}"
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
                />
                <datalist id="edit-category-suggestions-{entry.id}">
                  {#each categories as cat}
                    <option value={cat}></option>
                  {/each}
                </datalist>
              </div>

              <div>
                <label for="edit-date-{entry.id}" class="block text-sm font-medium mb-2">Datum:</label>
                <input
                  id="edit-date-{entry.id}"
                  type="date"
                  bind:value={editData.date}
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div class="md:col-span-2">
                <label for="edit-description-{entry.id}" class="block text-sm font-medium mb-2">Beschreibung:</label>
                <textarea
                  id="edit-description-{entry.id}"
                  bind:value={editData.description}
                  rows="3"
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 resize-none"
                ></textarea>
              </div>
            </div>

            {#if editError}
              <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3 rounded-lg">
                <p class="text-red-700 dark:text-red-400 text-sm">❌ {editError}</p>
              </div>
            {/if}

            <div class="flex gap-3">
              <button
                on:click={saveEdit}
                class="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                ✅ Speichern
              </button>
              <button
                on:click={cancelEdit}
                class="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                ❌ Abbrechen
              </button>
            </div>
          </div>
        {:else}
          <!-- View Mode -->
          <div class="flex justify-between items-start">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-3">
                <span class="text-3xl">
                  {entry.type === 'income' ? '💰' : '💸'}
                </span>
                <span class="font-bold text-lg text-gray-900 dark:text-white">
                  {entry.category}
                </span>
                <span class="text-sm text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded-full">
                  {entry.date}
                </span>
              </div>
              <div class="flex items-center gap-4 mb-2">
                <span class="text-2xl font-bold {entry.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}">
                  {entry.type === 'income' ? '+' : '-'}€{entry.amount.toFixed(2)}
                </span>
              </div>
              {#if entry.description}
                <p class="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {entry.description}
                </p>
              {/if}
            </div>
            <div class="flex gap-2">
              <button
                on:click={() => startEdit(entry)}
                aria-label="Eintrag bearbeiten"
                class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                ✏️ Bearbeiten
              </button>
              <button
                on:click={() => deleteEntry(entry.id)}
                aria-label="Eintrag löschen"
                class="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                🗑️ Löschen
              </button>
            </div>
          </div>
        {/if}
      </div>
    {/each}
  </div>
{/if}
