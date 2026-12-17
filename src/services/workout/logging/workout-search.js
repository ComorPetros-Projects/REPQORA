
export function searchWorkouts(workouts = [], searchTerm = '') {
  const term = searchTerm.trim().toLowerCase();

  if (!term) return [...workouts];

  return workouts.filter(workout => {
    const name = String(workout.name || '').toLowerCase();

    const exerciseNames = (workout.exercises || [])
      .map(exercise => String(exercise.name || '').toLowerCase());

    return (
      name.includes(term) ||
      exerciseNames.some(name => name.includes(term))
    );
  });
}

export function filterWorkoutsByStatus(workouts = [], status = 'all') {
  if (status === 'all') return [...workouts];

  return workouts.filter(
    workout => workout.status === status
  );
}
