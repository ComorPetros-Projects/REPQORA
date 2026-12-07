
import { themes } from '../../../../data/themes/themes.js';
import { updateTheme } from '../../../services/themes/theme-manager.js';

export function renderAppearanceSettings(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="page-heading">
      <h2>Appearance</h2>
      <p>Customize your REPQORA workspace.</p>
    </div>

    <div class="dashboard-panel">
      <div class="form-group">
        <label class="form-label" for="theme-preset">Theme Preset</label>
        <select class="form-select" id="theme-preset">
          ${themes.map(theme => `
            <option value="${theme.id}">${theme.name}</option>
          `).join('')}
        </select>
      </div>

      <div class="form-group">
        <label class="form-label" for="accent-color">Custom Accent Color</label>
        <input class="form-input" type="color" id="accent-color" value="#a855f7">
      </div>

      <div class="form-group">
        <label class="form-label" for="background-color">Background Color</label>
        <input class="form-input" type="color" id="background-color" value="#0d0915">
      </div>

      <button class="button button--primary" id="save-theme">
        Apply Theme
      </button>
    </div>
  `;

  const preset = container.querySelector('#theme-preset');
  const accent = container.querySelector('#accent-color');
  const background = container.querySelector('#background-color');

  preset.addEventListener('change', () => {
    const selected = themes.find(theme => theme.id === preset.value);

    if (!selected) return;

    accent.value = selected.accentColor;
    background.value = selected.backgroundColor;
  });

  container.querySelector('#save-theme').addEventListener('click', async () => {
    await updateTheme({
      theme: preset.value,
      accentColor: accent.value,
      backgroundColor: background.value
    });
  });
}
