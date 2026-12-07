
export function moveWorkoutExercise(workout, fromIndex, toIndex) {
  if (!workout || !Array.isArray(workout.exercises)) {
    return workout;
  }

  const exercises = [...workout.exercises];

  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= exercises.length ||
    toIndex >= exercises.length
  ) {
    return workout;
  }

  const [movedExercise] = exercises.splice(fromIndex, 1);
  exercises.splice(toIndex, 0, movedExercise);

  return {
    ...workout,
    exercises
  };
}

export function moveSet(exercise, fromIndex, toIndex) {
  if (!exercise || !Array.isArray(exercise.sets)) {
    return exercise;
  }

  const sets = [...exercise.sets];

  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= sets.length ||
    toIndex >= sets.length
  ) {
    return exercise;
  }

  const [movedSet] = sets.splice(fromIndex, 1);
  sets.splice(toIndex, 0, movedSet);

  return {
    ...exercise,
    sets
  };
}
