
import {
  createBackup,
  restoreBackup,
  validateBackup
} from '../../../services/storage/backup/backup.js';

import { showToast } from '../../../components/ui/feedback/toast.js';

export function renderDataManagement(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="page-heading">
      <h2>Data Management</h2>
      <p>Back up and restore your REPQORA data.</p>
    </div>

    <div class="dashboard-panel">
      <h3>Export Backup</h3>
      <p>Download your saved application data.</p>

      <button class="button button--primary" id="create-backup">
        Download Backup
      </button>
    </div>

    <div class="dashboard-panel section">
      <h3>Restore Backup</h3>
      <p>Import a previous REPQORA JSON backup.</p>

      <input
        class="form-input"
        type="file"
        id="backup-file"
        accept=".json,application/json"
      >

      <button class="button button--secondary" id="restore-backup">
        Restore Backup
      </button>
    </div>
  `;

  container.querySelector('#create-backup').addEventListener('click', async () => {
    try {
      await createBackup();
      showToast('Backup downloaded.', 'success');
    } catch (error) {
      console.error(error);
      showToast('Backup failed.', 'error');
    }
  });

  container.querySelector('#restore-backup').addEventListener('click', async () => {
    const file = container.querySelector('#backup-file').files[0];

    if (!file) {
      showToast('Select a backup file first.', 'warning');
      return;
    }

    try {
      const backup = JSON.parse(await file.text());

      if (!validateBackup(backup)) {
        throw new Error('Invalid backup.');
      }

      const confirmed = window.confirm(
        'Restoring this backup will replace your current saved data. Continue?'
      );

      if (!confirmed) return;

      await restoreBackup(backup);

      showToast('Backup restored successfully.', 'success');
    } catch (error) {
      console.error(error);
      showToast('Could not restore this backup.', 'error');
    }
  });
}
