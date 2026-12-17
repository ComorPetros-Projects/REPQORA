
import { Calendar } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

export function renderCalendar(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="page-heading">
      <h2>Training Calendar</h2>
      <p>View and organize your training schedule.</p>
    </div>

    <div class="dashboard-panel" id="training-calendar"></div>
  `;

  const calendarElement = container.querySelector('#training-calendar');

  const calendar = new Calendar(calendarElement, {
    plugins: [dayGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    height: 'auto',
    selectable: true,
    editable: false,
    events: [],
    dateClick(info) {
      container.dispatchEvent(
        new CustomEvent('repqora:calendar-date-selected', {
          bubbles: true,
          detail: { date: info.dateStr }
        })
      );
    }
  });

  calendar.render();

  return calendar;
}
