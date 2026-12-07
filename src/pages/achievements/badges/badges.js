
import { getWorkoutHistory } from '../../../services/workout/logging/workout-storage.js';

const BADGES = [
  {
    id: 'first-workout',
    name: 'First Step',
    description: 'Record your first workout.',
    requirement: 1
  },
  {
    id: 'five-workouts',
    name: 'Getting Started',
    description: 'Record five workouts.',
    requirement: 5
  },
  {
    id: 'ten-workouts',
    name: 'Consistent Training',
    description: 'Record ten workouts.',
    requirement: 10
  },
  {
    id: 'twenty-five-workouts',
    name: 'Dedicated',
    description: 'Record twenty-five workouts.',
    requirement: 25
  }
];

export async function renderBadges(container) {
  if (!container) return;

  const workouts = await getWorkoutHistory();

  container.innerHTML = `
    <div class="page-heading">
      <h2>Achievement Badges</h2>
      <p>Milestones earned through your training activity.</p>
    </div>

    <div class="exercise-grid">
      ${BADGES.map(badge => {
        const unlocked = workouts.length >= badge.requirement;

        return `
          <article class="exercise-card">
            <div class="exercise-card__name">${badge.name}</div>
            <p class="exercise-card__muscle">${badge.description}</p>
            <span class="exercise-card__equipment">
              ${unlocked ? 'Unlocked' : 'Locked'}
            </span>
          </article>
        `;
      }).join('')}
    </div>
  `;
}
