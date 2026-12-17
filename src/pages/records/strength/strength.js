
import { calculateOneRepMax } from '../../../utils/calculators/one-rep-max/one-rep-max.js';
import { formatWeight } from '../../../utils/helpers/format.js';

export function renderStrengthCalculator(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="page-heading">
      <h2>Strength Calculator</h2>
      <p>Estimate your one-repetition maximum.</p>
    </div>

    <div class="dashboard-panel">
      <label class="form-group">
        <span class="form-label">Weight (kg)</span>
        <input
          class="form-input"
          id="strength-weight"
          type="number"
          min="0"
          step="0.5"
          placeholder="Example: 60"
        >
      </label>

      <label class="form-group">
        <span class="form-label">Repetitions</span>
        <input
          class="form-input"
          id="strength-reps"
          type="number"
          min="1"
          max="10"
          step="1"
          placeholder="Example: 8"
        >
      </label>

      <button class="button button--primary" id="calculate-strength">
        Calculate
      </button>

      <div id="strength-result" aria-live="polite"></div>
    </div>
  `;

  const weightInput = container.querySelector('#strength-weight');
  const repsInput = container.querySelector('#strength-reps');
  const result = container.querySelector('#strength-result');

  container.querySelector('#calculate-strength').addEventListener('click', () => {
    const weight = Number(weightInput.value);
    const reps = Number(repsInput.value);

    const estimatedMax = calculateOneRepMax(weight, reps);

    if (estimatedMax === null) {
      result.textContent = 'Enter a valid weight and 1–10 repetitions.';
      return;
    }

    result.innerHTML = `
      <div class="strength-result">
        <span>ESTIMATED ONE-REP MAX</span>
        <strong>${formatWeight(estimatedMax, 'kg')}</strong>
      </div>
    `;
  });
}
