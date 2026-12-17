
import { createChart } from '../statistics/chart-helper.js';

export function createVolumeChart(canvas, labels = [], values = []) {
  return createChart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Training Volume',
          data: values,
          borderColor: '#a855f7',
          backgroundColor: 'rgba(168, 85, 247, 0.15)',
          fill: true,
          tension: 0.35
        }
      ]
    },
    options: {
      plugins: {
        legend: {
          display: true
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}
