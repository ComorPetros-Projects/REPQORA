
import { getWorkoutHistory } from '../../../services/workout/logging/workout-storage.js';

const CHALLENGES = [
  {
    id: 'workout-3',
    name: 'Three Workouts',
    description: 'Record three workouts.',
    target: 3
  },
  {
    id: 'workout-5',
    name: 'Five Workouts',
    description: 'Record five workouts.',
    target: 5
  },
  {
    id: 'workout-10',
    name: 'Ten Workouts',
    description: 'Record ten workouts.',
    target: 10
  }
];

export async function renderChallenges(container) {
  if (!container) return;

  const workouts = await getWorkoutHistory();

  container.innerHTML = `
    <div class="page-heading">
      <h2>Challenges</h2>
      <p>Track your progress toward training milestones.</p>
    </div>

    <div class="workout-list">
      ${CHALLENGES.map(challenge => {
        const progress = Math.min(
          workouts.length,
          challenge.target
        );

        const percentage = Math.round(
          progress / challenge.target * 100
        );

        return `
          <article class="dashboard-panel">
            <h3>${challenge.name}</h3>
            <p>${challenge.description}</p>
            <p>${progress} / ${challenge.target}</p>

            <div class="challenge-progress">
              <div
                class="challenge-progress__bar"
                style="width: ${percentage}%"
              ></div>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}
