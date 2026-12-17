
export function calculateWorkoutStatistics(workouts = []) {
  const completed = workouts.filter(
    workout => workout.status === 'completed'
  );

  let totalSets = 0;
  let totalReps = 0;
  let totalVolume = 0;
  let totalDuration = 0;

  for (const workout of completed) {
    totalDuration += Number(workout.durationSeconds) || 0;

    for (const exercise of workout.exercises || []) {
      for (const set of exercise.sets || []) {
        if (!set.completed) continue;

        const weight = Number(set.weight) || 0;
        const reps = Number(set.reps) || 0;

        totalSets += 1;
        totalReps += reps;
        totalVolume += weight * reps;
      }
    }
  }

  return {
    totalWorkouts: completed.length,
    totalSets,
    totalReps,
    totalVolume,
    totalDuration,
    averageDuration: completed.length
      ? Math.round(totalDuration / completed.length)
      : 0
  };
}
