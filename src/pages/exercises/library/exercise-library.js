
import { DATABASE_EXERCISES as exercises } from '../../../data/exercise-database.js';

export function renderExerciseLibrary(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="page-heading">
      <h2>Exercise Library</h2>
      <p>Explore exercises by muscle group and equipment.</p>
    </div>

    <div class="form-group">
      <input
        class="form-input"
        id="exercise-search"
        placeholder="Search exercises..."
      >
    </div>

    <div class="form-group">
      <select class="form-select" id="muscle-filter">
        <option value="All">All muscle groups</option>
        ${[...new Set(exercises.map(item => item.muscle))]
          .sort()
          .map(muscle => `<option value="${muscle}">${muscle}</option>`)
          .join('')}
      </select>
    </div>

    <div class="exercise-grid" id="exercise-results"></div>
  `;

  const search = container.querySelector('#exercise-search');
  const filter = container.querySelector('#muscle-filter');
  const results = container.querySelector('#exercise-results');

  function updateResults() {
    const term = search.value.trim().toLowerCase();
    const muscle = filter.value;

    const filtered = exercises.filter(exercise => {
      const matchesSearch =
        exercise.name.toLowerCase().includes(term) ||
        exercise.equipment.toLowerCase().includes(term);

      const matchesMuscle =
        muscle === 'All' || exercise.muscle === muscle;

      return matchesSearch && matchesMuscle;
    });

    results.innerHTML = filtered.map(exercise => `
      <article class="exercise-card">
        <div class="exercise-card__name">${escapeHTML(exercise.name)}</div>
        <div class="exercise-card__muscle">${escapeHTML(exercise.muscle)}</div>
        <span class="exercise-card__equipment">${escapeHTML(exercise.equipment)}</span>
      </article>
    `).join('') || '<p>No exercises found.</p>';
  }

  search.addEventListener('input', updateResults);
  filter.addEventListener('change', updateResults);

  updateResults();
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
