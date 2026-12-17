
import { getAllStores, clearStore } from './database.js';

export async function getStorageSummary() {
  const stores = await getAllStores();

  return Object.entries(stores).map(([name, records]) => ({
    name,
    count: records.length
  }));
}

export async function clearApplicationData() {
  const stores = await getAllStores();

  for (const storeName of Object.keys(stores)) {
    await clearStore(storeName);
  }

  return true;
}
