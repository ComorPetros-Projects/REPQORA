
import { getWorkoutHistory } from '../../../services/workout/logging/workout-storage.js';
import { exportToCSV } from '../../../services/export/csv/csv-export.js';

export async function renderReports(container) {
  if (!container) return;

  const workouts = await getWorkoutHistory();

  container.innerHTML = `
    <div class="page-heading">
      <h2>Training Reports</h2>
      <p>Export and review your workout data.</p>
    </div>

    <div class="dashboard-panel">
      <p>Total recorded workouts: <strong>${workouts.length}</strong></p>

      <button class="button button--primary" id="export-workouts">
        Export Workout CSV
      </button>
    </div>
  `;

  container.querySelector('#export-workouts').addEventListener('click', () => {
    const rows = workouts.map(workout => ({
      name: workout.name || 'Workout',
      createdAt: workout.createdAt || '',
      updatedAt: workout.updatedAt || '',
      exercises: (workout.exercises || []).length
    }));

    exportToCSV(rows, 'repqora-workout-report.csv');
  });
}
