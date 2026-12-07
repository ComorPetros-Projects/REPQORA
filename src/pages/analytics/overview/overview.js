
import { getWorkoutHistory } from '../../../services/workout/logging/workout-storage.js';
import {
  calculateTotalSets,
  calculateTotalReps,
  calculateTotalVolume
} from '../../../services/analytics/calculations/workout-calculations.js';

export async function renderAnalyticsOverview(container) {
  if (!container) return;

  const workouts = await getWorkoutHistory();

  const stats = {
    workouts: workouts.length,
    sets: calculateTotalSets(workouts),
    reps: calculateTotalReps(workouts),
    volume: calculateTotalVolume(workouts)
  };

  container.innerHTML = `
    <div class="page-heading">
      <h2>Analytics Overview</h2>
      <p>Your overall training statistics.</p>
    </div>

    <div class="stats-grid">
      ${createStat('Workouts', stats.workouts)}
      ${createStat('Completed Sets', stats.sets)}
      ${createStat('Total Reps', stats.reps)}
      ${createStat('Total Volume', Math.round(stats.volume).toLocaleString())}
    </div>
  `;
}

function createStat(label, value) {
  return `
    <article class="stat-card">
      <div class="stat-card__title">${label}</div>
      <div class="stat-card__value">${value}</div>
    </article>
  `;
}
