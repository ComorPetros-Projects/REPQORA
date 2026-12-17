export function createModal({
  title = 'Information',
  content = '',
  onClose = null
} = {}) {
  const overlay = document.createElement('div');

  overlay.className = 'modal-overlay';

  const modal = document.createElement('section');

  modal.className = 'modal';

  const heading = document.createElement('h2');
  heading.textContent = title;

  const body = document.createElement('div');
  body.className = 'modal__content';
  body.textContent = content;

  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.textContent = 'Close';

  closeButton.addEventListener('click', () => {
    overlay.remove();
    onClose?.();
  });

  modal.append(heading, body, closeButton);
  overlay.appendChild(modal);

  overlay.addEventListener('click', event => {
    if (event.target === overlay) {
      overlay.remove();
      onClose?.();
    }
  });

  document.body.appendChild(overlay);

  return {
    element: overlay,
    close() {
      overlay.remove();
      onClose?.();
    }
  };
}