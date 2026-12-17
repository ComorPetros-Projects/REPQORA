
import { getRecord, saveRecord } from '../database/database.js';

const RECENT_KEY = 'recent-exercises';
const MAX_RECENT = 10;

export async function getRecentExercises() {
  const record = await getRecord('settings', RECENT_KEY);

  return Array.isArray(record?.value) ? record.value : [];
}

export async function addRecentExercise(exerciseId) {
  if (!exerciseId) {
    throw new Error('An exercise ID is required.');
  }

  const recent = await getRecentExercises();

  const updated = [
    exerciseId,
    ...recent.filter(id => id !== exerciseId)
  ].slice(0, MAX_RECENT);

  await saveRecord('settings', {
    key: RECENT_KEY,
    value: updated
  });

  return updated;
}

export async function clearRecentExercises() {
  await saveRecord('settings', {
    key: RECENT_KEY,
    value: []
  });

  return [];
}
