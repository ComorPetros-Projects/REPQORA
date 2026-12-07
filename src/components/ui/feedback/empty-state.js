
export function createEmptyState({
  title = 'Nothing here yet',
  description = 'Your content will appear here.',
  actionLabel = '',
  onAction = null
} = {}) {
  const container = document.createElement('div');
  container.className = 'empty-state';

  const heading = document.createElement('h3');
  heading.textContent = title;

  const paragraph = document.createElement('p');
  paragraph.textContent = description;

  container.append(heading, paragraph);

  if (actionLabel && onAction) {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'button button--primary';
    button.textContent = actionLabel;
    button.addEventListener('click', onAction);

    container.appendChild(button);
  }

  return container;
}
