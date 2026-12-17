
export function completeWorkout(workout) {
  if (!workout || !workout.id) {
    throw new Error('A valid workout is required.');
  }

  const completedAt = new Date().toISOString();

  return {
    ...workout,
    status: 'completed',
    completedAt,
    updatedAt: completedAt,
    durationSeconds: Math.max(
      0,
      Math.floor(
        (new Date(completedAt).getTime() -
          new Date(workout.createdAt || completedAt).getTime()) / 1000
      )
    )
  };
}

export function getWorkoutCompletionPercentage(workout) {
  const sets = (workout?.exercises || []).flatMap(
    exercise => exercise.sets || []
  );

  if (!sets.length) return 0;

  const completedSets = sets.filter(set => set.completed).length;

  return Math.round((completedSets / sets.length) * 100);
}
