
export function createWorkoutStopwatch() {
  let startedAt = null;
  let accumulated = 0;
  let running = false;

  function getElapsed() {
    if (!running) return accumulated;

    return accumulated + (Date.now() - startedAt);
  }

  return {
    start() {
      if (running) return;

      startedAt = Date.now();
      running = true;
    },

    pause() {
      if (!running) return;

      accumulated = getElapsed();
      startedAt = null;
      running = false;
    },

    reset() {
      startedAt = null;
      accumulated = 0;
      running = false;
    },

    getElapsedSeconds() {
      return Math.floor(getElapsed() / 1000);
    },

    isRunning() {
      return running;
    }
  };
}
