
import {
  getAllStores,
  clearStore,
  saveRecord
} from '../database/database.js';

export async function createBackup() {
  const data = await getAllStores();

  const backup = {
    application: 'REPQORA',
    version: 1,
    createdAt: new Date().toISOString(),
    data
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: 'application/json' }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = `repqora-backup-${Date.now()}.json`;
  link.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return backup;
}

export function validateBackup(backup) {
  if (
    !backup ||
    backup.application !== 'REPQORA' ||
    backup.version !== 1 ||
    !backup.data ||
    typeof backup.data !== 'object'
  ) {
    return false;
  }

  const allowedStores = [
    'workouts',
    'exercises',
    'programs',
    'records',
    'settings'
  ];

  return Object.entries(backup.data).every(([name, records]) =>
    allowedStores.includes(name) && Array.isArray(records)
  );
}

export async function restoreBackup(backup) {
  if (!validateBackup(backup)) {
    throw new Error('Invalid REPQORA backup file.');
  }

  const currentStores = await getAllStores();

  for (const storeName of Object.keys(currentStores)) {
    await clearStore(storeName);
  }

  for (const [storeName, records] of Object.entries(backup.data)) {
    for (const record of records) {
      await saveRecord(storeName, record);
    }
  }

  return true;
}
