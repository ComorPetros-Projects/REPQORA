
import { createChart } from '../statistics/chart-helper.js';

export function createMuscleChart(canvas, labels = [], values = []) {
  return createChart(canvas, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [
        {
          label: 'Completed Sets',
          data: values,
          backgroundColor: [
            '#a855f7',
            '#3b82f6',
            '#10b981',
            '#f97316',
            '#f43f5e',
            '#eab308',
            '#06b6d4'
          ],
          borderWidth: 0
        }
      ]
    },
    options: {
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}
