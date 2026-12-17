
import { getWorkoutHistory } from '../../../services/workout/logging/workout-storage.js';
import { calculatePersonalRecords } from '../../../services/analytics/statistics/personal-records.js';

export async function renderPersonalRecords(container) {
  if (!container) return;

  const workouts = await getWorkoutHistory();
  const records = calculatePersonalRecords(workouts);

  container.innerHTML = `
    <div class="page-heading">
      <h2>Personal Records</h2>
      <p>Your highest recorded working-set weights.</p>
    </div>

    <div class="workout-list">
      ${
        records.map(record => `
          <article class="workout-item">
            <div>
              <div class="workout-item__name">${escapeHTML(record.exerciseId)}</div>
              <div class="workout-item__meta">
                ${record.reps} reps
              </div>
            </div>
            <strong>${record.weight} kg</strong>
          </article>
        `).join('') || '<p>No personal records available yet.</p>'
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
