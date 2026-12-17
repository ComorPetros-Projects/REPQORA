
import { exercises } from '../../../../data/exercises/exercises.js';

export function calculateMuscleStatistics(
  workouts = [],
  exerciseLibrary = exercises
) {
  const statistics = {};

  for (const workout of workouts) {
    for (const exercise of workout.exercises || []) {
      const exerciseId = exercise.exerciseId || exercise.id;

      const exerciseInfo = exerciseLibrary.find(
        item => item.id === exerciseId
      );

      if (!exerciseInfo) continue;

      const muscle = exerciseInfo.muscle || 'Other';

      if (!statistics[muscle]) {
        statistics[muscle] = {
          muscle,
          totalSets: 0,
          totalReps: 0,
          totalVolume: 0
        };
      }

      for (const set of exercise.sets || []) {
        if (set.completed !== true) continue;

        const weight = Number(set.weight) || 0;
        const reps = Number(set.reps) || 0;

        statistics[muscle].totalSets += 1;
        statistics[muscle].totalReps += reps;
        statistics[muscle].totalVolume += weight * reps;
      }
    }
  }

  return Object.values(statistics).sort(
    (a, b) => b.totalVolume - a.totalVolume
  );
}
