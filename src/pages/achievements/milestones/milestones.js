
import { getWorkoutHistory } from '../../../services/workout/logging/workout-storage.js';
import { calculateTotalSets } from '../../../services/analytics/calculations/workout-calculations.js';

export async function renderMilestones(container) {
  if (!container) return;

  const workouts = await getWorkoutHistory();
  const totalSets = calculateTotalSets(workouts);

  const milestones = [
    { name: 'First Workout', achieved: workouts.length >= 1 },
    { name: '10 Workouts', achieved: workouts.length >= 10 },
    { name: '25 Workouts', achieved: workouts.length >= 25 },
    { name: '50 Completed Sets', achieved: totalSets >= 50 },
    { name: '100 Completed Sets', achieved: totalSets >= 100 }
  ];

  container.innerHTML = `
    <div class="page-heading">
      <h2>Milestones</h2>
      <p>Your training achievements.</p>
    </div>

    <div class="workout-list">
      ${milestones.map(item => `
        <article class="workout-item">
          <span>${item.name}</span>
          <strong>${item.achieved ? 'Achieved' : 'In Progress'}</strong>
        </article>
      `).join('')}
    </div>
  `;
}
