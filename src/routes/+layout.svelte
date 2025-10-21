<script lang="ts">
  /// <reference types="svelte" />
  import { darkMode } from '$lib/stores';
  import '../app.css';

  function toggleDarkMode() {
    darkMode.update((mode: boolean) => !mode);
  }

  // Set dark class on document element
  $: if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', $darkMode);
  }
</script>

<main class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
  <div class="fixed top-4 right-4 z-50">
    <button
      on:click={toggleDarkMode}
      class="p-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
      aria-label="Dark Mode umschalten"
    >
      {#if $darkMode}
        ☀️
      {:else}
        🌙
      {/if}
    </button>
  </div>
  <slot />
</main>

<style>
  :global(html) {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
</style>
