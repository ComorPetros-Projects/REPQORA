
export function getExerciseProgressHistory(workouts = [], exerciseId) {
  const history = [];

  for (const workout of workouts) {
    for (const exercise of workout.exercises || []) {
      if (
        exercise.exerciseId !== exerciseId &&
        exercise.id !== exerciseId
      ) {
        continue;
      }

      const completedSets = (exercise.sets || []).filter(
        set => set.completed
      );

      if (!completedSets.length) continue;

      history.push({
        workoutId: workout.id,
        workoutName: workout.name,
        date: workout.completedAt || workout.updatedAt || workout.createdAt,
        bestWeight: Math.max(
          ...completedSets.map(set => Number(set.weight) || 0)
        ),
        totalSets: completedSets.length
      });
    }
  }

  return history.sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
}
