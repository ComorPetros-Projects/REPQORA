export function createCard({
  title = '',
  value = '',
  description = ''
} = {}) {
  const card = document.createElement('article');

  card.className = 'stat-card';

  card.innerHTML = `
    <div class="stat-card__title"></div>
    <div class="stat-card__value"></div>
    <div class="stat-card__description"></div>
  `;

  card.querySelector('.stat-card__title').textContent = title;
  card.querySelector('.stat-card__value').textContent = value;
  card.querySelector('.stat-card__description').textContent = description;

  return card;
}