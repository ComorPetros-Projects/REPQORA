import { getExerciseInstructions } from '../../../services/exercises/exercise-instruction-service.js';
import { createYouTubeSearchUrl } from '../../../utils/helpers/youtube.js';

export function renderExerciseDetails(container, exercise) {
  if (!container || !exercise) return;

  const instructions = getExerciseInstructions(exercise.name);
  const youtubeUrl = createYouTubeSearchUrl(exercise.name);

  const primary = instructions.primaryMuscles.length
    ? instructions.primaryMuscles.join(', ')
    : exercise.muscle || 'Not specified';

  const secondary = instructions.secondaryMuscles.length
    ? instructions.secondaryMuscles.join(', ')
    : (exercise.secondaryMuscles || []).join(', ') || 'Not specified';

  container.innerHTML = `
    <section class="exercise-detail-page">
      <div class="page-heading">
        <h2>${escapeHTML(exercise.name)}</h2>
        <p>Exercise guide and technique</p>
      </div>

      <article class="dashboard-panel">
        <h3>Description</h3>
        <p>${escapeHTML(instructions.description)}</p>
      </article>

      <article class="dashboard-panel section">
        <h3>Muscles Worked</h3>
        <p><strong>Primary:</strong> ${escapeHTML(primary)}</p>
        <p><strong>Secondary:</strong> ${escapeHTML(secondary)}</p>
      </article>

      <article class="dashboard-panel section">
        <h3>How to Perform</h3>
        ${
          instructions.steps.length
            ? `<ol>${instructions.steps.map(step =>
                `<li>${escapeHTML(step)}</li>`
              ).join('')}</ol>`
            : '<p>Instructions are not available yet.</p>'
        }
      </article>

      <article class="dashboard-panel section">
        <h3>Technique Tips</h3>
        ${
          instructions.tips.length
            ? `<ul>${instructions.tips.map(tip =>
                `<li>${escapeHTML(tip)}</li>`
              ).join('')}</ul>`
            : '<p>Tips are not available yet.</p>'
        }
      </article>

      <article class="dashboard-panel section">
        <h3>Equipment</h3>
        <p>${escapeHTML(instructions.equipment || exercise.equipment || 'Not specified')}</p>
      </article>

      <article class="dashboard-panel section">
        <h3>Video Tutorial</h3>
        <p>Search for exercise demonstrations on YouTube.</p>
        <a
          class="button button--primary"
          href="${escapeHTML(youtubeUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch YouTube Videos
        </a>
      </article>
    </section>
  `;
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}
