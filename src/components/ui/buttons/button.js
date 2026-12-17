export function createButton({
  label = 'Button',
  variant = 'primary',
  type = 'button',
  onClick = null
} = {}) {
  const button = document.createElement('button');

  button.type = type;
  button.className = `button button--${variant}`;
  button.textContent = label;

  if (onClick) {
    button.addEventListener('click', onClick);
  }

  return button;
}