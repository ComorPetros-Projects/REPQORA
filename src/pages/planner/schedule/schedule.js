
const WEEK_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
];

export function renderSchedule(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="page-heading">
      <h2>Weekly Schedule</h2>
      <p>Organize your training week.</p>
    </div>

    <div class="workout-list">
      ${WEEK_DAYS.map(day => `
        <article class="workout-item">
          <div class="workout-item__name">${day}</div>
          <select class="form-select" data-day="${day}">
            <option value="Rest">Rest Day</option>
            <option value="Push">Push</option>
            <option value="Pull">Pull</option>
            <option value="Legs">Legs</option>
            <option value="Upper">Upper Body</option>
            <option value="Lower">Lower Body</option>
            <option value="Full Body">Full Body</option>
          </select>
        </article>
      `).join('')}
    </div>
  `;
}
