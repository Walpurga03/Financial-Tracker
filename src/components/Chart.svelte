<script lang="ts">
  import { onMount } from 'svelte';
  import { Chart, registerables } from 'chart.js';

  Chart.register(...registerables);

  export let type: 'bar' | 'pie' = 'bar';
  export let data: Record<string, number>;
  export let title: string;

  let canvas: HTMLCanvasElement;
  let chartInstance: Chart | null = null;

  onMount(() => {
    if (canvas) {
      chartInstance = new Chart(canvas, {
        type,
        data: {
          labels: Object.keys(data),
          datasets: [{
            label: title,
            data: Object.values(data),
            backgroundColor: [
              'rgba(255, 99, 132, 0.7)',
              'rgba(54, 162, 235, 0.7)',
              'rgba(255, 206, 86, 0.7)',
              'rgba(75, 192, 192, 0.7)',
              'rgba(153, 102, 255, 0.7)',
              'rgba(255, 159, 64, 0.7)',
              'rgba(199, 199, 199, 0.7)',
              'rgba(83, 102, 255, 0.7)',
              'rgba(255, 99, 255, 0.7)',
              'rgba(99, 255, 132, 0.7)'
            ],
            borderColor: [
              'rgba(255, 99, 132, 1)',
              'rgba(54, 162, 235, 1)',
              'rgba(255, 206, 86, 1)',
              'rgba(75, 192, 192, 1)',
              'rgba(153, 102, 255, 1)',
              'rgba(255, 159, 64, 1)',
              'rgba(199, 199, 199, 1)',
              'rgba(83, 102, 255, 1)',
              'rgba(255, 99, 255, 1)',
              'rgba(99, 255, 132, 1)'
            ],
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              display: type === 'pie',
              position: 'bottom'
            },
            title: {
              display: true,
              text: title,
              font: {
                size: 16
              }
            }
          },
          scales: type === 'bar' ? {
            y: {
              beginAtZero: true
            }
          } : undefined
        }
      });
    }

    return () => {
      if (chartInstance) {
        chartInstance.destroy();
      }
    };
  });

  // Update chart when data changes (optimized)
  $: if (chartInstance && data) {
    const labels = Object.keys(data);
    const values = Object.values(data);
    
    // Only update if data actually changed
    const labelsChanged = JSON.stringify(chartInstance.data.labels) !== JSON.stringify(labels);
    const valuesChanged = JSON.stringify(chartInstance.data.datasets[0].data) !== JSON.stringify(values);
    
    if (labelsChanged || valuesChanged) {
      chartInstance.data.labels = labels;
      chartInstance.data.datasets[0].data = values;
      chartInstance.update('none'); // 'none' mode for better performance
    }
  }
</script>

<div class="relative" style="height: 300px;">
  <canvas bind:this={canvas} aria-label={title}></canvas>
</div>
