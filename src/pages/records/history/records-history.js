
import { getWorkoutHistory } from '../../../services/workout/logging/workout-storage.js';

export async function renderRecordsHistory(container) {
  if (!container) return;

  const workouts = await getWorkoutHistory();

  const entries = workouts.flatMap(workout =>
    (workout.exercises || []).flatMap(exercise =>
      (exercise.sets || [])
        .filter(set => set.completed)
        .map(set => ({
          workoutName: workout.name || 'Workout',
          exerciseId: exercise.exerciseId,
          reps: set.reps,
          weight: set.weight,
          date: workout.updatedAt || workout.createdAt || null
        }))
    )
  );

  container.innerHTML = `
    <div class="page-heading">
      <h2>Records History</h2>
      <p>Review your completed workout sets.</p>
    </div>

    <div class="workout-list">
      ${
        entries.map(entry => `
          <article class="workout-item">
            <div>
              <div class="workout-item__name">${escapeHTML(entry.exerciseId)}</div>
              <div class="workout-item__meta">
                ${escapeHTML(entry.workoutName)} ·
                ${escapeHTML(entry.date || 'Date unavailable')}
              </div>
            </div>
            <strong>${Number(entry.weight) || 0} kg × ${Number(entry.reps) || 0}</strong>
          </article>
        `).join('') || '<p>No completed sets recorded yet.</p>'
      }
    </div>
  `;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}
