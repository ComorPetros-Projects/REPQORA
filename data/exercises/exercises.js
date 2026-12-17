
export const exercises = [
  // CHEST
  {
    id: 'barbell-bench-press',
    name: 'Barbell Bench Press',
    muscle: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Barbell',
    category: 'Strength',
    difficulty: 'Intermediate',
    type: 'Compound'
  },
  {
    id: 'incline-dumbbell-press',
    name: 'Incline Dumbbell Press',
    muscle: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Dumbbells',
    category: 'Strength',
    difficulty: 'Intermediate',
    type: 'Compound'
  },
  {
    id: 'chest-press-machine',
    name: 'Chest Press Machine',
    muscle: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Machine',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Compound'
  },
  {
    id: 'cable-fly',
    name: 'Cable Fly',
    muscle: 'Chest',
    secondaryMuscles: ['Shoulders'],
    equipment: 'Cable',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },

  // BACK
  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown',
    muscle: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Cable',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Compound'
  },
  {
    id: 'seated-cable-row',
    name: 'Seated Cable Row',
    muscle: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Cable',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Compound'
  },
  {
    id: 'barbell-row',
    name: 'Barbell Row',
    muscle: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    equipment: 'Barbell',
    category: 'Strength',
    difficulty: 'Intermediate',
    type: 'Compound'
  },
  {
    id: 'pull-ups',
    name: 'Pull-Ups',
    muscle: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Bodyweight',
    category: 'Strength',
    difficulty: 'Advanced',
    type: 'Compound'
  },

  // SHOULDERS
  {
    id: 'shoulder-press-machine',
    name: 'Shoulder Press Machine',
    muscle: 'Shoulders',
    secondaryMuscles: ['Triceps'],
    equipment: 'Machine',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Compound'
  },
  {
    id: 'lateral-raises',
    name: 'Lateral Raises',
    muscle: 'Shoulders',
    secondaryMuscles: [],
    equipment: 'Dumbbells',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },
  {
    id: 'reverse-pec-deck',
    name: 'Reverse Pec Deck',
    muscle: 'Shoulders',
    secondaryMuscles: ['Back'],
    equipment: 'Machine',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },

  // BICEPS
  {
    id: 'dumbbell-bicep-curl',
    name: 'Dumbbell Bicep Curl',
    muscle: 'Biceps',
    secondaryMuscles: ['Forearms'],
    equipment: 'Dumbbells',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },
  {
    id: 'hammer-curl',
    name: 'Hammer Curl',
    muscle: 'Biceps',
    secondaryMuscles: ['Forearms'],
    equipment: 'Dumbbells',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },
  {
    id: 'cable-bicep-curl',
    name: 'Cable Bicep Curl',
    muscle: 'Biceps',
    secondaryMuscles: ['Forearms'],
    equipment: 'Cable',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },

  // TRICEPS
  {
    id: 'triceps-pushdown',
    name: 'Triceps Pushdown',
    muscle: 'Triceps',
    secondaryMuscles: [],
    equipment: 'Cable',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },
  {
    id: 'overhead-triceps-extension',
    name: 'Overhead Triceps Extension',
    muscle: 'Triceps',
    secondaryMuscles: [],
    equipment: 'Cable',
    category: 'Strength',
    difficulty: 'Intermediate',
    type: 'Isolation'
  },

  // LEGS
  {
    id: 'leg-press',
    name: 'Leg Press',
    muscle: 'Quadriceps',
    secondaryMuscles: ['Glutes'],
    equipment: 'Machine',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Compound'
  },
  {
    id: 'leg-extension',
    name: 'Leg Extension',
    muscle: 'Quadriceps',
    secondaryMuscles: [],
    equipment: 'Machine',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },
  {
    id: 'seated-leg-curl',
    name: 'Seated Leg Curl',
    muscle: 'Hamstrings',
    secondaryMuscles: [],
    equipment: 'Machine',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },
  {
    id: 'romanian-deadlift',
    name: 'Romanian Deadlift',
    muscle: 'Hamstrings',
    secondaryMuscles: ['Glutes', 'Back'],
    equipment: 'Barbell',
    category: 'Strength',
    difficulty: 'Intermediate',
    type: 'Compound'
  },
  {
    id: 'standing-calf-raise',
    name: 'Standing Calf Raise',
    muscle: 'Calves',
    secondaryMuscles: [],
    equipment: 'Machine',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },

  // GLUTES
  {
    id: 'hip-thrust',
    name: 'Hip Thrust',
    muscle: 'Glutes',
    secondaryMuscles: ['Hamstrings'],
    equipment: 'Barbell',
    category: 'Strength',
    difficulty: 'Intermediate',
    type: 'Compound'
  },

  // ABS
  {
    id: 'cable-crunch',
    name: 'Cable Crunch',
    muscle: 'Abs',
    secondaryMuscles: [],
    equipment: 'Cable',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Isolation'
  },
  {
    id: 'plank',
    name: 'Plank',
    muscle: 'Abs',
    secondaryMuscles: ['Shoulders'],
    equipment: 'Bodyweight',
    category: 'Strength',
    difficulty: 'Beginner',
    type: 'Core'
  }
];

export function getExerciseById(id) {
  return exercises.find(exercise => exercise.id === id) || null;
}

export function getExercisesByMuscle(muscle) {
  if (!muscle || muscle === 'All') {
    return [...exercises];
  }

  return exercises.filter(
    exercise => exercise.muscle === muscle
  );
}

export function searchExercises(searchTerm = '') {
  const term = searchTerm.trim().toLowerCase();

  if (!term) {
    return [...exercises];
  }

  return exercises.filter(exercise =>
    exercise.name.toLowerCase().includes(term) ||
    exercise.muscle.toLowerCase().includes(term) ||
    exercise.equipment.toLowerCase().includes(term)
  );
}
