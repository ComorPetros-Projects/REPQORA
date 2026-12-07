
export function calculateExerciseVolume(exercise) {
  return (exercise?.sets || []).reduce((total, set) => {
    if (!set.completed) return total;

    const weight = Number(set.weight) || 0;
    const reps = Number(set.reps) || 0;

    return total + weight * reps;
  }, 0);
}

export function calculateWorkoutVolume(workout) {
  return (workout?.exercises || []).reduce(
    (total, exercise) => total + calculateExerciseVolume(exercise),
    0
  );
}

export function calculateAverageSetVolume(exercise) {
  const sets = (exercise?.sets || []).filter(
    set => set.completed
  );

  if (!sets.length) return 0;

  return calculateExerciseVolume(exercise) / sets.length;
}
