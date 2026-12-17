
export function calculateTotalVolume(workouts = []) {
  return workouts.reduce((total, workout) => {
    const workoutVolume = (workout.exercises || []).reduce(
      (exerciseTotal, exercise) => {
        const setsVolume = (exercise.sets || []).reduce(
          (setTotal, set) => {
            if (!set.completed) return setTotal;

            return setTotal +
              (Number(set.weight) || 0) *
              (Number(set.reps) || 0);
          },
          0
        );

        return exerciseTotal + setsVolume;
      },
      0
    );

    return total + workoutVolume;
  }, 0);
}

export function calculateTotalSets(workouts = []) {
  return workouts.reduce((total, workout) => {
    return total + (workout.exercises || []).reduce(
      (exerciseTotal, exercise) => {
        return exerciseTotal + (exercise.sets || []).filter(
          set => set.completed
        ).length;
      },
      0
    );
  }, 0);
}

export function calculateTotalReps(workouts = []) {
  return workouts.reduce((total, workout) => {
    return total + (workout.exercises || []).reduce(
      (exerciseTotal, exercise) => {
        return exerciseTotal + (exercise.sets || []).reduce(
          (setTotal, set) => {
            return setTotal + (
              set.completed ? Number(set.reps) || 0 : 0
            );
          },
          0
        );
      },
      0
    );
  }, 0);
}
