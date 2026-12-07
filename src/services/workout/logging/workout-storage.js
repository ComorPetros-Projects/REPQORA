
import {
  saveRecord,
  getRecord,
  getAllRecords,
  deleteRecord
} from '../../storage/database/database.js';

export async function saveWorkout(workout) {
  if (!workout || !workout.id) {
    throw new Error('A workout with an ID is required.');
  }

  const record = {
    ...workout,
    updatedAt: new Date().toISOString()
  };

  await saveRecord('workouts', record);

  return record;
}

export async function getWorkout(id) {
  return getRecord('workouts', id);
}

export async function getWorkoutHistory() {
  const workouts = await getAllRecords('workouts');

  return workouts.sort((a, b) =>
    new Date(b.updatedAt || b.createdAt || 0) -
    new Date(a.updatedAt || a.createdAt || 0)
  );
}

export async function deleteWorkout(id) {
  return deleteRecord('workouts', id);
}
