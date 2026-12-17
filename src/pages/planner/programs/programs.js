
import { programs } from '../../../data/programs/programs.js';

export function renderPrograms(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="page-heading">
      <h2>Training Programs</h2>
      <p>Explore available training splits.</p>
    </div>

    <div class="exercise-grid">
      ${programs.map(program => `
        <article class="exercise-card">
          <div class="exercise-card__name">${escapeHTML(program.name)}</div>
          <div class="exercise-card__muscle">${escapeHTML(program.description)}</div>
          <span class="exercise-card__equipment">
            ${program.durationWeeks} weeks
          </span>
          <div class="section">
            ${program.days.map(day => `
              <p>
                <strong>Day ${day.day}:</strong>
                ${escapeHTML(day.name)}
              </p>
            `).join('')}
          </div>
        </article>
      `).join('')}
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
