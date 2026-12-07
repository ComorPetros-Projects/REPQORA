
import { getWorkoutHistory } from '../../services/workout/logging/workout-storage.js';
import {
  calculateTotalSets,
  calculateTotalVolume
} from '../../services/analytics/calculations/workout-calculations.js';

export async function renderDashboard(container) {
  if (!container) return;

  const workouts = await getWorkoutHistory();

  const totalWorkouts = workouts.length;
  const totalSets = calculateTotalSets(workouts);
  const totalVolume = calculateTotalVolume(workouts);

  container.innerHTML = `
    <div class="page-heading">
      <h2>Dashboard</h2>
      <p>Your training overview and activity.</p>
    </div>

    <div class="stats-grid">
      <article class="stat-card">
        <div class="stat-card__title">Total Workouts</div>
        <div class="stat-card__value">${totalWorkouts}</div>
        <div class="stat-card__description">Recorded sessions</div>
      </article>

      <article class="stat-card">
        <div class="stat-card__title">Completed Sets</div>
        <div class="stat-card__value">${totalSets}</div>
        <div class="stat-card__description">Across your workouts</div>
      </article>

      <article class="stat-card">
        <div class="stat-card__title">Total Volume</div>
        <div class="stat-card__value">${Math.round(totalVolume).toLocaleString()}</div>
        <div class="stat-card__description">Weight × reps</div>
      </article>

      <article class="stat-card">
        <div class="stat-card__title">Recent Activity</div>
        <div class="stat-card__value">${workouts.length ? 'Active' : '—'}</div>
        <div class="stat-card__description">Workout history status</div>
      </article>
    </div>

    <section class="section">
      <h3 class="section-heading">Recent Workouts</h3>
      <div class="workout-list">
        ${
          workouts.slice(0, 5).map(workout => `
            <article class="workout-item">
              <div>
                <div class="workout-item__name">${escapeHTML(workout.name || 'Workout')}</div>
                <div class="workout-item__meta">
                  ${escapeHTML(workout.updatedAt || workout.createdAt || 'Date unavailable')}
                </div>
              </div>
            </article>
          `).join('') || '<p>No workouts recorded yet.</p>'
        }
      </div>
    </section>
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
