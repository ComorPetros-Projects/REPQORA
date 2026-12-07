
export function calculatePersonalRecords(workouts = []) {
  const records = {};

  for (const workout of workouts) {
    for (const exercise of workout.exercises || []) {
      const exerciseId = exercise.exerciseId;

      if (!exerciseId) continue;

      for (const set of exercise.sets || []) {
        if (!set.completed) continue;

        const weight = Number(set.weight) || 0;

        if (
          !records[exerciseId] ||
          weight > records[exerciseId].weight
        ) {
          records[exerciseId] = {
            exerciseId,
            weight,
            reps: Number(set.reps) || 0,
            date: workout.updatedAt || workout.createdAt || null
          };
        }
      }
    }
  }

  return Object.values(records);
}
