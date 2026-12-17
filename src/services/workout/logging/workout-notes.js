
export function updateWorkoutNotes(workout, notes) {
  if (!workout) {
    throw new Error('A workout is required.');
  }

  return {
    ...workout,
    notes: String(notes ?? '').slice(0, 5000),
    updatedAt: new Date().toISOString()
  };
}

export function updateExerciseNotes(workout, exerciseId, notes) {
  if (!workout || !Array.isArray(workout.exercises)) {
    return workout;
  }

  return {
    ...workout,
    exercises: workout.exercises.map(exercise =>
      exercise.id === exerciseId
        ? {
            ...exercise,
            notes: String(notes ?? '').slice(0, 2000)
          }
        : exercise
    ),
    updatedAt: new Date().toISOString()
  };
}
