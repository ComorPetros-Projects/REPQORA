import { openDB } from 'idb';

const DATABASE_NAME = 'repqora-database';
const DATABASE_VERSION = 1;

let databasePromise;

export function getDatabase() {
  if (!databasePromise) {
    databasePromise = openDB(DATABASE_NAME, DATABASE_VERSION, {
      upgrade(database) {
        if (!database.objectStoreNames.contains('workouts')) {
          database.createObjectStore('workouts', {
            keyPath: 'id'
          });
        }

        if (!database.objectStoreNames.contains('exercises')) {
          database.createObjectStore('exercises', {
            keyPath: 'id'
          });
        }

        if (!database.objectStoreNames.contains('programs')) {
          database.createObjectStore('programs', {
            keyPath: 'id'
          });
        }

        if (!database.objectStoreNames.contains('records')) {
          database.createObjectStore('records', {
            keyPath: 'id'
          });
        }

        if (!database.objectStoreNames.contains('settings')) {
          database.createObjectStore('settings', {
            keyPath: 'key'
          });
        }
      }
    });
  }

  return databasePromise;
}

export async function saveRecord(storeName, record) {
  const database = await getDatabase();

  return database.put(storeName, record);
}

export async function getRecord(storeName, id) {
  const database = await getDatabase();

  return database.get(storeName, id);
}

export async function getAllRecords(storeName) {
  const database = await getDatabase();

  return database.getAll(storeName);
}

export async function deleteRecord(storeName, id) {
  const database = await getDatabase();

  return database.delete(storeName, id);
}

export async function clearStore(storeName) {
  const database = await getDatabase();

  return database.clear(storeName);
}

export async function getAllStores() {
  const database = await getDatabase();

  const result = {};

  for (const storeName of database.objectStoreNames) {
    result[storeName] = await database.getAll(storeName);
  }

  return result;
}