
import { saveRecord, getAllRecords } from '../../../services/storage/database/database.js';
import { generateId } from '../../../utils/helpers/id.js';

export async function renderCustomExercises(container) {
  if (!container) return;

  const customExercises = await getAllRecords('exercises');

  container.innerHTML = `
    <div class="page-heading">
      <h2>Custom Exercises</h2>
      <p>Create and manage your own exercises.</p>
    </div>

    <form id="custom-exercise-form">
      <div class="form-group">
        <label class="form-label" for="custom-name">Exercise name</label>
        <input class="form-input" id="custom-name" required maxlength="80">
      </div>

      <div class="form-group">
        <label class="form-label" for="custom-muscle">Muscle group</label>
        <input class="form-input" id="custom-muscle" required maxlength="50">
      </div>

      <div class="form-group">
        <label class="form-label" for="custom-equipment">Equipment</label>
        <input class="form-input" id="custom-equipment" required maxlength="50">
      </div>

      <button class="button button--primary" type="submit">
        Add Exercise
      </button>
    </form>

    <div class="exercise-grid section" id="custom-exercise-list"></div>
  `;

  const form = container.querySelector('#custom-exercise-form');

  async function refreshList() {
    const items = await getAllRecords('exercises');

    container.querySelector('#custom-exercise-list').innerHTML =
      items.map(item => `
        <article class="exercise-card">
          <div class="exercise-card__name">${escapeHTML(item.name)}</div>
          <div class="exercise-card__muscle">${escapeHTML(item.muscle)}</div>
          <span class="exercise-card__equipment">${escapeHTML(item.equipment)}</span>
        </article>
      `).join('') || '<p>No custom exercises yet.</p>';
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();

    const exercise = {
      id: generateId('exercise'),
      name: container.querySelector('#custom-name').value.trim(),
      muscle: container.querySelector('#custom-muscle').value.trim(),
      equipment: container.querySelector('#custom-equipment').value.trim(),
      category: 'Custom',
      createdAt: new Date().toISOString()
    };

    await saveRecord('exercises', exercise);

    form.reset();
    await refreshList();
  });

  await refreshList();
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
