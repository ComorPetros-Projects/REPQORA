export function normalizeExerciseName(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function searchExerciseList(exercises = [], query = '') {
  const normalizedQuery = normalizeExerciseName(query);

  if (!normalizedQuery) return exercises;

  const terms = normalizedQuery.split(/\s+/);

  return exercises
    .map(exercise => {
      const searchableText = normalizeExerciseName([
        exercise.name,
        exercise.muscle,
        exercise.equipment,
        exercise.category,
        ...(exercise.aliases || [])
      ].join(' '));

      const matched = terms.filter(term =>
        searchableText.includes(term)
      ).length;

      return { exercise, matched };
    })
    .filter(item => item.matched === terms.length)
    .sort((a, b) => b.matched - a.matched)
    .map(item => item.exercise);
}

export function findExerciseByName(exercises = [], name = '') {
  const target = normalizeExerciseName(name);

  return exercises.find(exercise =>
    normalizeExerciseName(exercise.name) === target ||
    (exercise.aliases || []).some(alias =>
      normalizeExerciseName(alias) === target
    )
  ) || null;
}
