
export const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
  { id: 'workouts', label: 'Workouts', icon: 'dumbbell' },
  { id: 'exercises', label: 'Exercises', icon: 'library' },
  { id: 'planner', label: 'Planner', icon: 'calendar-days' },
  { id: 'records', label: 'Records', icon: 'trophy' },
  { id: 'analytics', label: 'Analytics', icon: 'chart-no-axes-combined' },
  { id: 'achievements', label: 'Achievements', icon: 'medal' },
  { id: 'settings', label: 'Settings', icon: 'settings' }
];

export function getNavigationItem(id) {
  return navigationItems.find(item => item.id === id) || null;
}

export function setActiveNavigation(container, pageId) {
  if (!container) return;

  container.querySelectorAll('[data-page]').forEach(button => {
    const isActive = button.dataset.page === pageId;

    button.classList.toggle('active', isActive);

    if (isActive) {
      button.setAttribute('aria-current', 'page');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}
