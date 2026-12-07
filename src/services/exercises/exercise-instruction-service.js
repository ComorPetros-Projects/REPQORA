import { exerciseInstructions } from '../../../data/exercises/exercise-instructions.js';
import { normalizeExerciseName } from '../../utils/helpers/exercise-search.js';

export function getExerciseInstructions(exerciseName) {
  const target = normalizeExerciseName(exerciseName);

  const match = Object.entries(exerciseInstructions).find(
    ([name]) => normalizeExerciseName(name) === target
  );

  if (!match) {
    return {
      description: 'Detailed instructions are not available yet.',
      steps: [],
      tips: [],
      primaryMuscles: [],
      secondaryMuscles: [],
      equipment: 'Not specified',
      verified: false
    };
  }

  return {
    ...match[1],
    verified: true
  };
}
