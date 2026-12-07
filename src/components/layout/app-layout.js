
export function createAppLayout(root) {
  if (!root) {
    throw new Error('An application root is required.');
  }

  root.innerHTML = `
    <div class="app-shell">
      <div class="app-sidebar-container"></div>

      <div class="app-main">
        <div class="app-header-container"></div>

        <main class="app-content" id="app-page-content">
          <div class="page-loading">
            <p>Preparing REPQORA...</p>
          </div>
        </main>
      </div>

      <div class="app-credit">by comorpetros</div>
    </div>
  `;

  return {
    sidebar: root.querySelector('.app-sidebar-container'),
    header: root.querySelector('.app-header-container'),
    content: root.querySelector('#app-page-content')
  };
}
