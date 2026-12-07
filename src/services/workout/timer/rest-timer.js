
export function createRestTimer({
  duration = 90,
  onTick = null,
  onComplete = null
} = {}) {
  let remaining = duration;
  let interval = null;

  function stop() {
    if (interval) {
      clearInterval(interval);
      interval = null;
    }
  }

  function start() {
    stop();

    interval = setInterval(() => {
      remaining = Math.max(0, remaining - 1);

      onTick?.(remaining);

      if (remaining === 0) {
        stop();
        onComplete?.();
      }
    }, 1000);
  }

  function pause() {
    stop();
  }

  function reset(newDuration = duration) {
    stop();
    remaining = newDuration;
    onTick?.(remaining);
  }

  return {
    start,
    pause,
    reset,
    stop,
    getRemaining: () => remaining
  };
}
