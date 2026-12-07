
import { workoutTemplates } from '../../../data/workouts/workout-templates.js';

export function renderWorkoutTemplates(container, onSelectTemplate = null) {
  if (!container) return;

  container.innerHTML = `
    <div class="page-heading">
      <h2>Workout Templates</h2>
      <p>Choose a workout template to start planning your session.</p>
    </div>

    <div class="template-grid">
      ${workoutTemplates.map((template, index) => `
        <article class="dashboard-panel template-card">
          <div class="template-card__content">
            <span class="text-muted">WORKOUT TEMPLATE ${index + 1}</span>
            <h3>${escapeHTML(template.name)}</h3>
            <p>${template.exercises.length} exercises</p>
          </div>

          <button
            class="button button--primary"
            type="button"
            data-template="${escapeHTML(template.id)}"
          >
            Use Template
          </button>
        </article>
      `).join('')}
    </div>
  `;

  container.querySelectorAll('[data-template]').forEach(button => {
    button.addEventListener('click', () => {
      const template = workoutTemplates.find(
        item => item.id === button.dataset.template
      );

      if (template) {
        onSelectTemplate?.(structuredClone(template));
      }
    });
  });
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[character]);
}
