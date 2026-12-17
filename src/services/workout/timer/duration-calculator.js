
export function estimateWorkoutDuration({
  exercises = [],
  averageSetSeconds = 45,
  restSeconds = 90,
  transitionSeconds = 30
} = {}) {
  const totalSets = exercises.reduce(
    (total, exercise) => total + (exercise.sets || 0),
    0
  );

  const exerciseCount = exercises.length;

  const totalSeconds =
    totalSets * averageSetSeconds +
    Math.max(0, totalSets - exerciseCount) * restSeconds +
    Math.max(0, exerciseCount - 1) * transitionSeconds;

  return {
    totalSets,
    exerciseCount,
    totalSeconds,
    totalMinutes: Math.ceil(totalSeconds / 60)
  };
}
