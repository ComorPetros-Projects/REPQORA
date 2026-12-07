
import { generateId } from '../../../utils/helpers/id.js';

export function duplicateWorkout(workout) {
  if (!workout) {
    throw new Error('A workout is required.');
  }

  const now = new Date().toISOString();

  return {
    ...structuredClone(workout),
    id: generateId('workout'),
    name: `${workout.name || 'Workout'} Copy`,
    status: 'draft',
    createdAt: now,
    updatedAt: now,
    completedAt: null
  };
}
