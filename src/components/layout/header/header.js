
export function createHeader(container, title = 'Dashboard') {
  if (!container) return;

  container.innerHTML = `
    <header class="app-header">
      <div class="app-header__title">
        <span class="app-header__eyebrow">REPQORA WORKSPACE</span>
        <h1 id="current-page-title"></h1>
        <p>Your training workspace.</p>
      </div>

      <div class="app-header__actions">
        <button
          type="button"
          class="header-button"
          id="header-search"
          aria-label="Search"
        >
          Search
        </button>
      </div>
    </header>
  `;

  container.querySelector('#current-page-title').textContent = title;

  container.querySelector('#header-search').addEventListener('click', () => {
    container.dispatchEvent(
      new CustomEvent('repqora:search-requested', {
        bubbles: true
      })
    );
  });
}

export function updateHeaderTitle(container, title) {
  const heading = container?.querySelector('#current-page-title');

  if (heading) {
    heading.textContent = title;
  }
}
