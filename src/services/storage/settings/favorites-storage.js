
import { getRecord, saveRecord } from '../database/database.js';

const FAVORITES_KEY = 'favorite-exercises';

export async function getFavoriteExercises() {
  const record = await getRecord('settings', FAVORITES_KEY);

  return Array.isArray(record?.value) ? record.value : [];
}

export async function addFavoriteExercise(exerciseId) {
  if (!exerciseId) {
    throw new Error('An exercise ID is required.');
  }

  const favorites = await getFavoriteExercises();

  if (!favorites.includes(exerciseId)) {
    favorites.push(exerciseId);
  }

  await saveRecord('settings', {
    key: FAVORITES_KEY,
    value: favorites
  });

  return favorites;
}

export async function removeFavoriteExercise(exerciseId) {
  const favorites = (await getFavoriteExercises()).filter(
    id => id !== exerciseId
  );

  await saveRecord('settings', {
    key: FAVORITES_KEY,
    value: favorites
  });

  return favorites;
}

export async function isFavoriteExercise(exerciseId) {
  const favorites = await getFavoriteExercises();

  return favorites.includes(exerciseId);
}
