
import { generateId } from '../../../utils/helpers/id.js';

export function createSuperset(exerciseIds = []) {
  if (!Array.isArray(exerciseIds) || exerciseIds.length < 2) {
    throw new Error('A superset requires at least two exercises.');
  }

  return {
    id: generateId('superset'),
    exerciseIds: [...new Set(exerciseIds)],
    createdAt: new Date().toISOString()
  };
}

export function groupExercisesIntoSuperset(workout, exerciseIds) {
  if (!workout || !Array.isArray(workout.exercises)) {
    throw new Error('A valid workout is required.');
  }

  const availableIds = new Set(
    workout.exercises.map(exercise => exercise.id)
  );

  if (
    exerciseIds.length < 2 ||
    exerciseIds.some(id => !availableIds.has(id))
  ) {
    throw new Error('Select at least two valid exercises.');
  }

  const superset = createSuperset(exerciseIds);

  return {
    ...workout,
    supersets: [
      ...(workout.supersets || []),
      superset
    ],
    updatedAt: new Date().toISOString()
  };
}

export function removeSuperset(workout, supersetId) {
  return {
    ...workout,
    supersets: (workout.supersets || []).filter(
      superset => superset.id !== supersetId
    )
  };
}
