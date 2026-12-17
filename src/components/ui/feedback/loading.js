
export function createLoading(message = 'Loading...') {
  const container = document.createElement('div');
  container.className = 'loading-state';
  container.setAttribute('role', 'status');
  container.setAttribute('aria-live', 'polite');

  const spinner = document.createElement('span');
  spinner.className = 'loading-state__spinner';
  spinner.setAttribute('aria-hidden', 'true');

  const text = document.createElement('span');
  text.textContent = message;

  container.append(spinner, text);

  return container;
}
