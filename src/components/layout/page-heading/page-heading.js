
export function createPageHeading({
  title = 'Page',
  description = ''
} = {}) {
  const heading = document.createElement('section');
  heading.className = 'page-heading';

  const titleElement = document.createElement('h2');
  titleElement.textContent = title;

  const descriptionElement = document.createElement('p');
  descriptionElement.textContent = description;

  heading.append(titleElement);

  if (description) {
    heading.append(descriptionElement);
  }

  return heading;
}
