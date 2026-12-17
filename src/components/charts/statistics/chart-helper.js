
import Chart from 'chart.js/auto';

export function createChart(canvas, config) {
  if (!canvas || !config) {
    throw new Error('A canvas and chart configuration are required.');
  }

  return new Chart(canvas, {
    responsive: true,
    maintainAspectRatio: false,
    ...config,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      ...config.options
    }
  });
}

export function destroyChart(chart) {
  if (chart && typeof chart.destroy === 'function') {
    chart.destroy();
  }
}
