
export function initializeKeyboardShortcuts(actions = {}) {
  function handleKeyDown(event) {
    const target = event.target;

    if (
      target instanceof HTMLElement &&
      (
        target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      )
    ) {
      return;
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      actions.search?.();
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'd') {
      event.preventDefault();
      actions.dashboard?.();
    }

    if (event.key === 'Escape') {
      actions.escape?.();
    }
  }

  window.addEventListener('keydown', handleKeyDown);

  return function removeKeyboardShortcuts() {
    window.removeEventListener('keydown', handleKeyDown);
  };
}
