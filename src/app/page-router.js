
import { getPageConfig } from './page-registry.js';

export function createPageRouter(container, onPageChange = null) {
  if (!container) {
    throw new Error('A page container is required.');
  }

  let currentPage = null;

  async function navigate(pageId) {
    const config = getPageConfig(pageId);

    currentPage = pageId;

    container.innerHTML = `
      <div class="page-loading">
        <span class="loading-state__spinner"></span>
        <p>Loading ${config.title}...</p>
      </div>
    `;

    try {
      const module = await config.load();

      if (currentPage !== pageId) return;

      const rendererName = config.exports.find(
        name => typeof module[name] === 'function'
      );

      const renderer = rendererName
        ? module[rendererName]
        : Object.values(module).find(
            value => typeof value === 'function'
          );

      if (!renderer) {
        throw new Error(`No page renderer found for ${pageId}.`);
      }

      container.innerHTML = '';

      await renderer(container);

      if (currentPage !== pageId) return;

      onPageChange?.(pageId, config);
    } catch (error) {
      console.error(`REPQORA page error: ${pageId}`, error);

      if (currentPage !== pageId) return;

      container.innerHTML = `
        <section class="page-error">
          <h2>Unable to load this page</h2>
          <p>${escapeHTML(error.message)}</p>
          <button class="button button--primary" data-retry>
            Try Again
          </button>
        </section>
      `;

      container.querySelector('[data-retry]')
        ?.addEventListener('click', () => navigate(pageId));
    }
  }

  return {
    navigate,
    getCurrentPage: () => currentPage
  };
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
