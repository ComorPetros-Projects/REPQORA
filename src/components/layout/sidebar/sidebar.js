
import { navigationItems } from '../navigation/navigation.js';

export function createSidebar(container, onNavigate) {
  if (!container) return;

  container.innerHTML = `
    <aside class="sidebar">
      <div class="sidebar-brand">
        <span class="sidebar-brand__name">REPQORA</span>
        <span class="sidebar-brand__subtitle">WORKOUT TRACKER & PLANNER</span>
      </div>

      <nav class="sidebar-navigation" aria-label="Main navigation">
        ${navigationItems.map(item => `
          <button
            class="sidebar-link"
            data-page="${item.id}"
            type="button"
          >
            <span class="sidebar-link__icon" aria-hidden="true">
              ${getNavigationSymbol(item.id)}
            </span>
            <span>${item.label}</span>
          </button>
        `).join('')}
      </nav>

      <div class="sidebar-footer">
        <span>by comorpetros</span>
      </div>
    </aside>
  `;

  container.querySelectorAll('[data-page]').forEach(button => {
    button.addEventListener('click', () => {
      onNavigate?.(button.dataset.page);
    });
  });
}

export function setSidebarActive(container, pageId) {
  if (!container) return;

  container.querySelectorAll('[data-page]').forEach(button => {
    const active = button.dataset.page === pageId;

    button.classList.toggle('active', active);

    if (active) {
      button.setAttribute('aria-current', 'page');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}

function getNavigationSymbol(id) {
  const symbols = {
    dashboard: '◫',
    workouts: '▣',
    exercises: '◇',
    planner: '▦',
    records: '♜',
    analytics: '▥',
    achievements: '✧',
    settings: '⚙'
  };

  return symbols[id] || '•';
}
