<script lang="ts">
  import { entries } from '$lib/stores';
  import { getMonthlySummaries, getCategoryData } from '$lib/utils';
  import type { MonthlySummary } from '$lib/types';
  import EntryList from '../components/EntryList.svelte';
  import Chart from '../components/Chart.svelte';
  import ExportButton from '../components/ExportButton.svelte';
  import { onMount } from 'svelte';

  let summaries: MonthlySummary[] = [];
  let selectedMonth: string | undefined;

  $: summaries = getMonthlySummaries($entries);
  $: if (summaries.length > 0 && !selectedMonth) {
    selectedMonth = summaries[0].month;
  }

  $: selectedSummary = summaries.find(s => s.month === selectedMonth);
  $: expenseData = getCategoryData($entries, 'expense', selectedMonth);
  $: incomeData = getCategoryData($entries, 'income', selectedMonth);
</script>

<svelte:head>
  <title>Dashboard - Financial Tracker</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
  <div class="container mx-auto px-4 py-8 max-w-7xl">
    <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
      <div class="animate-fade-in">
        <h2 class="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-4">
          📊 Finanz-Übersicht
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
          Verfolge deine Finanzen mit Stil und Übersicht.
        </p>
      </div>
      <a 
        href="/add" 
        class="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800"
      >
        <span class="mr-3 text-2xl">➕</span>
        Neuer Eintrag
        <span class="ml-3 group-hover:translate-x-1 transition-transform">→</span>
      </a>
    </div>

  {#if summaries.length === 0}
    <div class="bg-gradient-to-r from-amber-100 to-yellow-100 dark:from-amber-900/30 dark:to-yellow-900/30 border-l-8 border-amber-500 p-8 rounded-3xl shadow-xl">
      <div class="flex items-center">
        <span class="text-6xl mr-6">🚀</span>
        <div>
          <h3 class="text-2xl font-bold text-amber-800 dark:text-amber-200 mb-2">Willkommen bei deinem Finanz-Tracker!</h3>
          <p class="text-amber-700 dark:text-amber-300 text-lg">
            Noch keine Einträge vorhanden. Füge deinen ersten Eintrag hinzu und starte deine finanzielle Reise!
          </p>
        </div>
      </div>
    </div>
  {:else}
    <!-- Monthly Tabs -->
    <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50 mb-12">
      <h3 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
        <span class="mr-3">📅</span> Monat auswählen
      </h3>
      <div role="tablist" aria-label="Monate" class="flex flex-wrap gap-4">
        {#each summaries as sum}
          <button 
            role="tab" 
            aria-selected={selectedMonth === sum.month}
            on:click={() => selectedMonth = sum.month}
            on:keydown={(e) => e.key === 'Enter' && (selectedMonth = sum.month)}
            class="px-6 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 {selectedMonth === sum.month 
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-2xl scale-105' 
              : 'bg-white/70 dark:bg-gray-700/70 hover:bg-white dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-600'}"
          >
            {sum.month}
          </button>
        {/each}
      </div>
    </div>

    <!-- Overview Cards -->
    {#if selectedSummary}
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div class="group bg-gradient-to-br from-emerald-400 to-emerald-600 dark:from-emerald-500 dark:to-emerald-700 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-emerald-300 dark:border-emerald-600">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-white">💰 Einnahmen</h3>
            <span class="text-4xl">📈</span>
          </div>
          <p class="text-4xl font-extrabold text-white">
            €{selectedSummary.income.toFixed(2)}
          </p>
          <div class="mt-4 h-1 bg-white/30 rounded-full"></div>
        </div>
        <div class="group bg-gradient-to-br from-rose-400 to-rose-600 dark:from-rose-500 dark:to-rose-700 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-rose-300 dark:border-rose-600">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-white">💸 Ausgaben</h3>
            <span class="text-4xl">📉</span>
          </div>
          <p class="text-4xl font-extrabold text-white">
            €{selectedSummary.expense.toFixed(2)}
          </p>
          <div class="mt-4 h-1 bg-white/30 rounded-full"></div>
        </div>
        <div class="group bg-gradient-to-br from-indigo-400 to-indigo-600 dark:from-indigo-500 dark:to-indigo-700 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-indigo-300 dark:border-indigo-600">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-white">� Saldo</h3>
            <span class="text-4xl">{selectedSummary.balance >= 0 ? '✅' : '⚠️'}</span>
          </div>
          <p class="text-4xl font-extrabold text-white">
            €{selectedSummary.balance.toFixed(2)}
          </p>
          <div class="mt-4 h-1 bg-white/30 rounded-full"></div>
        </div>
      </div>
    {/if}

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
      {#if Object.keys(expenseData).length > 0}
        <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 hover:shadow-3xl transition-all duration-300">
          <h3 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
            <span class="mr-3">📊</span> Ausgaben nach Kategorie
          </h3>
          <Chart type="bar" data={expenseData} title="Ausgaben nach Kategorie" />
        </div>
      {/if}
      {#if Object.keys(incomeData).length > 0}
        <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 hover:shadow-3xl transition-all duration-300">
          <h3 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
            <span class="mr-3">🥧</span> Einnahmen nach Kategorie
          </h3>
          <Chart type="pie" data={incomeData} title="Einnahmen nach Kategorie" />
        </div>
      {/if}
    </div>

    <!-- Entry List -->
    <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 mb-8">
      <h3 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
        <span class="mr-3">📝</span> Einträge
      </h3>
      <EntryList {selectedMonth} />
    </div>

    <!-- Export -->
    <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50">
      <h3 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
        <span class="mr-3">📥</span> Export
      </h3>
      <ExportButton />
    </div>
  {/if}
  </div>
</div>
