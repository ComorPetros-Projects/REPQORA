
import { createRestTimer } from '../../services/workout/timer/rest-timer.js';
import { formatDuration } from '../../utils/helpers/format.js';

export function createRestTimerUI(container, duration = 90) {
  if (!container) return null;

  let remaining = duration;
  let timer = null;

  container.innerHTML = `
    <section class="rest-timer">
      <h3>Rest Timer</h3>

      <strong class="rest-timer__time" id="rest-time">
        ${formatDuration(remaining)}
      </strong>

      <div class="rest-timer__actions">
        <button class="button button--primary" id="rest-start">
          Start
        </button>

        <button class="button button--secondary" id="rest-pause">
          Pause
        </button>

        <button class="button button--secondary" id="rest-reset">
          Reset
        </button>
      </div>
    </section>
  `;

  const display = container.querySelector('#rest-time');

  function updateDisplay(seconds) {
    remaining = seconds;
    display.textContent = formatDuration(seconds);
  }

  function createTimer() {
    timer?.stop();

    timer = createRestTimer({
      duration: remaining,
      onTick: updateDisplay,
      onComplete() {
        updateDisplay(0);

        container.dispatchEvent(
          new CustomEvent('repqora:rest-complete', {
            bubbles: true
          })
        );
      }
    });
  }

  container.querySelector('#rest-start').addEventListener('click', () => {
    if (!timer) createTimer();
    timer.start();
  });

  container.querySelector('#rest-pause').addEventListener('click', () => {
    timer?.pause();
  });

  container.querySelector('#rest-reset').addEventListener('click', () => {
    timer?.stop();
    remaining = duration;
    updateDisplay(duration);
    timer = null;
  });

  return {
    start() {
      if (!timer) createTimer();
      timer.start();
    },
    stop() {
      timer?.stop();
      timer = null;
    }
  };
}
