import { generateId } from '../../../utils/helpers/id.js';
import { saveWorkout } from '../../../services/workout/logging/workout-storage.js';
import { DATABASE_EXERCISES } from '../../../data/exercise-database.js';

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

export function createActiveWorkout(container) {
  if (!container) return;

  const workout = {
    id: generateId('workout'),
    name: 'New Workout',
    exercises: [],
    createdAt: new Date().toISOString()
  };

  container.innerHTML = `
    <div class="page-heading">
      <h2>Workout Editor</h2>
      <p>Build your workout, add exercises and track every set.</p>
    </div>

    <div class="dashboard-panel">
      <label class="form-group">
        <span class="form-label">Workout name</span>
        <input class="form-input" id="workout-name"
          value="New Workout" maxlength="80">
      </label>

      <div class="form-group">
        <span class="form-label">Search exercises</span>
        <input class="form-input" id="exercise-search"
          placeholder="Search by exercise or muscle...">
      </div>

      <div id="exercise-search-results" class="active-exercise-results"></div>

      <h3>Your exercises</h3>
      <div id="active-exercise-list">
        <p>No exercises added yet. Search and add an exercise above.</p>
      </div>

      <button class="button button--primary" id="save-workout" type="button">
        Save Workout
      </button>

      <p id="workout-status" role="status" aria-live="polite"></p>
    </div>
  `;

  const searchInput = container.querySelector('#exercise-search');
  const results = container.querySelector('#exercise-search-results');
  const exerciseList = container.querySelector('#active-exercise-list');
  const status = container.querySelector('#workout-status');

  function renderResults() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
      results.innerHTML = '<p>Start typing to find exercises.</p>';
      return;
    }

    const matches = DATABASE_EXERCISES
      .filter(exercise =>
        exercise.name.toLowerCase().includes(query) ||
        exercise.muscle.toLowerCase().includes(query) ||
        exercise.equipment.toLowerCase().includes(query)
      )
      .slice(0, 15);

    results.innerHTML = matches.length
      ? matches.map(exercise => `
          <div class="active-exercise-result">
            <span>
              <strong>${escapeHTML(exercise.name)}</strong>
              <small>${escapeHTML(exercise.muscle)} · ${escapeHTML(exercise.equipment)}</small>
            </span>
            <button type="button" class="button button--secondary"
              data-add-exercise="${escapeHTML(exercise.id)}">
              Add
            </button>
          </div>
        `).join('')
      : '<p>No matching exercises found.</p>';
  }

  function renderExercises() {
    if (!workout.exercises.length) {
      exerciseList.innerHTML = '<p>No exercises added yet.</p>';
      return;
    }

    exerciseList.innerHTML = workout.exercises.map((exercise, exerciseIndex) => `
      <section class="active-workout-exercise">
        <div class="active-workout-exercise-heading">
          <div>
            <h4>${escapeHTML(exercise.name)}</h4>
            <small>${escapeHTML(exercise.muscle)}</small>
          </div>
          <button type="button" class="button button--secondary"
            data-remove-exercise="${exerciseIndex}">
            Remove
          </button>
        </div>

        <div class="active-workout-sets">
          ${exercise.sets.map((set, setIndex) => `
            <div class="active-workout-set">
              <strong>Set ${setIndex + 1}</strong>
              <label>
                Reps
                <input class="form-input" type="number" min="1" max="999"
                  value="${set.reps}" data-set-reps="${exerciseIndex}:${setIndex}">
              </label>
              <label>
                Weight (kg)
                <input class="form-input" type="number" min="0" max="9999"
                  step="0.5" value="${set.weight}"
                  data-set-weight="${exerciseIndex}:${setIndex}">
              </label>
              <button type="button" class="button button--secondary"
                data-remove-set="${exerciseIndex}:${setIndex}">
                ×
              </button>
            </div>
          `).join('')}
        </div>

        <button type="button" class="button button--secondary"
          data-add-set="${exerciseIndex}">
          + Add Set
        </button>
      </section>
    `).join('');
  }

  searchInput.addEventListener('input', renderResults);

  results.addEventListener('click', event => {
    const button = event.target.closest('[data-add-exercise]');
    if (!button) return;

    const exercise = DATABASE_EXERCISES.find(
      item => String(item.id) === button.dataset.addExercise
    );

    if (!exercise) return;

    if (workout.exercises.some(item => String(item.exerciseId) === String(exercise.id))) {
      status.textContent = 'This exercise is already in your workout.';
      return;
    }

    workout.exercises.push({
      exerciseId: exercise.id,
      name: exercise.name,
      muscle: exercise.muscle,
      equipment: exercise.equipment,
      sets: [{ id: generateId('set'), reps: 10, weight: 0 }]
    });

    status.textContent = `${exercise.name} added.`;
    renderExercises();
  });

  exerciseList.addEventListener('click', event => {
    const removeExercise = event.target.closest('[data-remove-exercise]');
    const addSet = event.target.closest('[data-add-set]');
    const removeSet = event.target.closest('[data-remove-set]');

    if (removeExercise) {
      workout.exercises.splice(Number(removeExercise.dataset.removeExercise), 1);
      renderExercises();
      return;
    }

    if (addSet) {
      const exercise = workout.exercises[Number(addSet.dataset.addSet)];
      if (!exercise) return;

      exercise.sets.push({
        id: generateId('set'),
        reps: 10,
        weight: 0
      });

      renderExercises();
      return;
    }

    if (removeSet) {
      const [exerciseIndex, setIndex] = removeSet.dataset.removeSet.split(':').map(Number);
      const exercise = workout.exercises[exerciseIndex];

      if (exercise && exercise.sets.length > 1) {
        exercise.sets.splice(setIndex, 1);
        renderExercises();
      }
    }
  });

  exerciseList.addEventListener('change', event => {
    const input = event.target;
    const repsKey = input.dataset.setReps;
    const weightKey = input.dataset.setWeight;
    const key = repsKey || weightKey;

    if (!key) return;

    const [exerciseIndex, setIndex] = key.split(':').map(Number);
    const set = workout.exercises[exerciseIndex]?.sets[setIndex];

    if (!set) return;

    const value = Number(input.value);

    if (!Number.isFinite(value) || value < 0) {
      input.value = repsKey ? set.reps : set.weight;
      return;
    }

    if (repsKey) {
      set.reps = Math.max(1, Math.floor(value));
      input.value = set.reps;
    } else {
      set.weight = value;
    }
  });

  container.querySelector('#save-workout').addEventListener('click', async event => {
    const button = event.currentTarget;

    if (!workout.exercises.length) {
      status.textContent = 'Add at least one exercise before saving.';
      return;
    }

    workout.name =
      container.querySelector('#workout-name').value.trim() || 'Workout';

    button.disabled = true;
    button.textContent = 'Saving...';
    status.textContent = '';

    try {
      await saveWorkout(workout);

      status.textContent = 'Workout saved successfully.';
      button.textContent = 'Saved';

      container.dispatchEvent(
        new CustomEvent('repqora:workout-saved', { bubbles: true })
      );
    } catch (error) {
      console.error('Workout save failed:', error);
      status.textContent = 'Could not save workout. Please try again.';
      button.disabled = false;
      button.textContent = 'Save Workout';
    }
  });

  renderResults();
  renderExercises();

  return workout;
}