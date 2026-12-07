import { getRecord, saveRecord } from '../database/database.js';

const DEFAULT_SETTINGS = {
  theme: 'dark',
  accentColor: '#a855f7',
  backgroundColor: '#0d0915',
  fontSize: 'medium',
  animations: true,
  sidebarCollapsed: false
};

export async function getSettings() {
  const saved = await getRecord('settings', 'app');

  return {
    ...DEFAULT_SETTINGS,
    ...(saved?.value || {})
  };
}

export async function saveSettings(settings) {
  const current = await getSettings();

  const updated = {
    ...current,
    ...settings
  };

  await saveRecord('settings', {
    key: 'app',
    value: updated
  });

  return updated;
}

export async function resetSettings() {
  await saveRecord('settings', {
    key: 'app',
    value: DEFAULT_SETTINGS
  });

  return { ...DEFAULT_SETTINGS };
}