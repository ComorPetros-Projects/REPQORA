
import { getRecord, saveRecord } from '../database/database.js';

const PROFILE_KEY = 'user-profile';

const DEFAULT_PROFILE = {
  displayName: '',
  experience: 'Beginner',
  goal: 'General Fitness',
  weightUnit: 'kg',
  preferredEquipment: [],
  createdAt: null
};

export async function getUserProfile() {
  const record = await getRecord('settings', PROFILE_KEY);

  return {
    ...DEFAULT_PROFILE,
    ...(record?.value || {})
  };
}

export async function saveUserProfile(profile) {
  if (!profile || typeof profile !== 'object' || Array.isArray(profile)) {
    throw new Error('A valid profile is required.');
  }

  const current = await getUserProfile();

  const updated = {
    ...current,
    ...profile,
    updatedAt: new Date().toISOString()
  };

  await saveRecord('settings', {
    key: PROFILE_KEY,
    value: updated
  });

  return updated;
}

export async function resetUserProfile() {
  await saveRecord('settings', {
    key: PROFILE_KEY,
    value: { ...DEFAULT_PROFILE }
  });

  return { ...DEFAULT_PROFILE };
}
