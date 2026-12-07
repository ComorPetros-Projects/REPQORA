import { getSettings, saveSettings } from '../storage/settings/settings.js';

const root = document.documentElement;

export async function initializeTheme() {
  const settings = await getSettings();
  applyTheme(settings);
}

export function applyTheme(settings) {
  if (settings.accentColor) {
    root.style.setProperty('--accent', settings.accentColor);
  }

  if (settings.backgroundColor) {
    root.style.setProperty('--bg-primary', settings.backgroundColor);
  }

  root.dataset.theme = settings.theme || 'dark';
}

export async function updateTheme(changes) {
  const updated = await saveSettings(changes);
  applyTheme(updated);

  return updated;
}

export async function resetTheme() {
  const updated = await saveSettings({
    theme: 'dark',
    accentColor: '#a855f7',
    backgroundColor: '#0d0915'
  });

  applyTheme(updated);

  return updated;
}