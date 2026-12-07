
import {
  getSettings,
  saveSettings
} from '../../../services/storage/settings/settings.js';

export async function renderPreferences(container) {
  if (!container) return;

  const settings = await getSettings();

  container.innerHTML = `
    <div class="page-heading">
      <h2>Preferences</h2>
      <p>Manage your application preferences.</p>
    </div>

    <div class="dashboard-panel">
      <label class="form-group">
        <span class="form-label">Font Size</span>
        <select class="form-select" id="font-size">
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>
      </label>

      <label class="form-group">
        <span class="form-label">Animations</span>
        <select class="form-select" id="animations">
          <option value="true">Enabled</option>
          <option value="false">Disabled</option>
        </select>
      </label>

      <button class="button button--primary" id="save-preferences">
        Save Preferences
      </button>
    </div>
  `;

  const fontSize = container.querySelector('#font-size');
  const animations = container.querySelector('#animations');

  fontSize.value = settings.fontSize || 'medium';
  animations.value = String(settings.animations !== false);

  container.querySelector('#save-preferences').addEventListener('click', async () => {
    await saveSettings({
      fontSize: fontSize.value,
      animations: animations.value === 'true'
    });
  });
}
