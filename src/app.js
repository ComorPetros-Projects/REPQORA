
import { createAppLayout } from './components/layout/app-layout.js';
import { createSidebar, setSidebarActive } from './components/layout/sidebar/sidebar.js';
import { createHeader, updateHeaderTitle } from './components/layout/header/header.js';

import { createPageRouter } from './app/page-router.js';

import { initializeTheme } from './services/themes/theme-manager.js';
import { initializeKeyboardShortcuts } from './utils/helpers/keyboard-shortcuts.js';
import { handleApplicationError } from './utils/helpers/error-handler.js';

export async function initializeApp(root) {
  if (!root) {
    throw new Error('REPQORA: App root element was not found.');
  }

  const layout = createAppLayout(root);

  try {
    await initializeTheme();
  } catch (error) {
    handleApplicationError(error, 'Theme initialization');
  }

  const router = createPageRouter(
    layout.content,
    (pageId, config) => {
      setSidebarActive(layout.sidebar, pageId);
      updateHeaderTitle(layout.header, config.title);
    }
  );

  createHeader(layout.header, 'Dashboard');

  createSidebar(layout.sidebar, async pageId => {
    await router.navigate(pageId);
  });

  initializeKeyboardShortcuts({
    dashboard: () => router.navigate('dashboard'),
    search: () => {
      layout.header.dispatchEvent(
        new CustomEvent('repqora:search-requested', {
          bubbles: true
        })
      );
    }
  });

  window.addEventListener('error', event => {
    handleApplicationError(event.error, 'Global error');
  });

  window.addEventListener('unhandledrejection', event => {
    handleApplicationError(event.reason, 'Unhandled promise');
  });

  await router.navigate('dashboard');

  console.info('REPQORA initialized successfully.');

  return {
    router,
    layout
  };
}
