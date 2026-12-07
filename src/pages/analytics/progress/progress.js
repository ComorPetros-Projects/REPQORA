
import { getWorkoutHistory } from '../../../services/workout/logging/workout-storage.js';

export async function renderProgress(container) {
  if (!container) return;

  const workouts = await getWorkoutHistory();

  const weeklyData = {};

  workouts.forEach(workout => {
    const date = new Date(workout.createdAt || workout.updatedAt);

    if (Number.isNaN(date.getTime())) return;

    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

    weeklyData[key] = (weeklyData[key] || 0) + 1;
  });

  const entries = Object.entries(weeklyData);

  container.innerHTML = `
    <div class="page-heading">
      <h2>Training Progress</h2>
      <p>Your recorded workouts over time.</p>
    </div>

    <div class="analytics-panel">
      <h3 class="analytics-panel__title">Monthly Workout Activity</h3>

      ${
        entries.map(([month, count]) => `
          <div class="workout-item">
            <span>${month}</span>
            <strong>${count} workouts</strong>
          </div>
        `).join('') || '<p>No progress data available yet.</p>'
      }
    </div>
  `;
}
