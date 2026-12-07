
import {
  getUserProfile,
  saveUserProfile
} from '../../../services/storage/settings/profile-storage.js';

import { showToast } from '../../../components/ui/feedback/toast.js';

export async function renderProfile(container) {
  if (!container) return;

  const profile = await getUserProfile();

  container.innerHTML = `
    <div class="page-heading">
      <h2>Training Profile</h2>
      <p>Personalize your REPQORA experience.</p>
    </div>

    <div class="dashboard-panel">
      <label class="form-group">
        <span class="form-label">Display Name</span>
        <input
          class="form-input"
          id="profile-name"
          maxlength="40"
          value="${escapeHTML(profile.displayName)}"
        >
      </label>

      <label class="form-group">
        <span class="form-label">Experience Level</span>
        <select class="form-input" id="profile-experience">
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </label>

      <label class="form-group">
        <span class="form-label">Training Goal</span>
        <select class="form-input" id="profile-goal">
          <option>General Fitness</option>
          <option>Strength</option>
          <option>Muscle Development</option>
          <option>Endurance</option>
          <option>Mobility</option>
        </select>
      </label>

      <label class="form-group">
        <span class="form-label">Weight Unit</span>
        <select class="form-input" id="profile-unit">
          <option value="kg">Kilograms (kg)</option>
          <option value="lb">Pounds (lb)</option>
        </select>
      </label>

      <button class="button button--primary" id="save-profile">
        Save Profile
      </button>
    </div>
  `;

  container.querySelector('#profile-experience').value = profile.experience;
  container.querySelector('#profile-goal').value = profile.goal;
  container.querySelector('#profile-unit').value = profile.weightUnit;

  container.querySelector('#save-profile').addEventListener('click', async () => {
    try {
      await saveUserProfile({
        displayName: container.querySelector('#profile-name').value.trim(),
        experience: container.querySelector('#profile-experience').value,
        goal: container.querySelector('#profile-goal').value,
        weightUnit: container.querySelector('#profile-unit').value
      });

      showToast('Profile saved successfully.', 'success');
    } catch (error) {
      console.error(error);
      showToast('Could not save profile.', 'error');
    }
  });
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[character]);
}
