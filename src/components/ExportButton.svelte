<script lang="ts">
  import { entries } from '$lib/stores';
  import { exportToCSV, exportToPDF, exportBackup, importBackup } from '$lib/utils';

  let fileInput: HTMLInputElement;
  let importing = false;
  let importError: string | null = null;
  let importSuccess = false;

  async function handleImport(event: Event) {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];
    if (!file) return;

    importing = true;
    importError = null;
    importSuccess = false;

    try {
      const importedEntries = await importBackup(file);
      if (confirm(`${importedEntries.length} Einträge gefunden. Möchtest du diese importieren? (Bestehende Daten werden überschrieben)`)) {
        entries.set(importedEntries);
        importSuccess = true;
        setTimeout(() => importSuccess = false, 3000);
      }
    } catch (error) {
      importError = (error as Error).message;
      setTimeout(() => importError = null, 5000);
    } finally {
      importing = false;
      target.value = ''; // Reset file input
    }
  }
</script>

<div class="space-y-4">
  <div class="flex flex-wrap gap-4">
    <button
      on:click={() => exportToCSV($entries)}
      class="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-green-500 flex items-center gap-2"
      disabled={$entries.length === 0}
    >
      <span>📊</span> CSV Export
    </button>
    
    <button
      on:click={() => exportToPDF($entries)}
      class="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-red-500 flex items-center gap-2"
      disabled={$entries.length === 0}
    >
      <span>📄</span> PDF Export
    </button>
    
    <button
      on:click={() => exportBackup($entries)}
      class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center gap-2"
      disabled={$entries.length === 0}
    >
      <span>💾</span> Backup erstellen
    </button>
    
    <button
      on:click={() => fileInput.click()}
      disabled={importing}
      class="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-purple-500 flex items-center gap-2"
    >
      <span>📥</span> {importing ? 'Importiere...' : 'Backup importieren'}
    </button>
  </div>

  <input
    bind:this={fileInput}
    type="file"
    accept=".json"
    on:change={handleImport}
    class="hidden"
  />

  {#if $entries.length === 0}
    <p class="text-sm text-gray-500 dark:text-gray-400">
      Keine Daten zum Exportieren vorhanden.
    </p>
  {/if}

  {#if importError}
    <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-xl">
      <p class="text-red-700 dark:text-red-400 font-medium">❌ {importError}</p>
    </div>
  {/if}

  {#if importSuccess}
    <div class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-xl">
      <p class="text-green-700 dark:text-green-400 font-medium">✅ Backup erfolgreich importiert!</p>
    </div>
  {/if}
</div>
