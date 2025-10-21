<script lang="ts">
  import EntryForm from '../../components/EntryForm.svelte';
</script>

<svelte:head>
  <title>Neuer Eintrag - Financial Tracker</title>
</svelte:head>

<div class="max-w-2xl mx-auto">
  <div class="mb-6">
    <a href="/" class="text-blue-600 dark:text-blue-400 hover:underline">
      ← Zurück zum Dashboard
    </a>
  </div>
  
  <div class="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
    <h2 class="text-3xl font-bold mb-6">➕ Neuer Eintrag</h2>
    <EntryForm />
  </div>
</div>
