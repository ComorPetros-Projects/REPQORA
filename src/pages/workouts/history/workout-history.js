
import { getWorkoutHistory } from '../../../services/workout/logging/workout-storage.js';

export async function renderWorkoutHistory(container) {
  if (!container) return;

  const workouts = await getWorkoutHistory();

  container.innerHTML = `
    <div class="page-heading">
      <h2>Workout History</h2>
      <p>Review your previous training sessions.</p>
    </div>

    <div class="workout-list">
      ${
        workouts.map(workout => `
          <article class="workout-item">
            <div>
              <div class="workout-item__name">${escapeHTML(workout.name || 'Workout')}</div>
              <div class="workout-item__meta">
                ${escapeHTML(workout.updatedAt || workout.createdAt || 'Date unavailable')}
              </div>
            </div>
            <span>${(workout.exercises || []).length} exercises</span>
          </article>
        `).join('') || '<p>No workout history yet.</p>'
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
