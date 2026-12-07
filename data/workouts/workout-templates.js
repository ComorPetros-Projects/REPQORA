
export const workoutTemplates = [
  {
    id: 'push-template',
    name: 'Push Day',
    description: 'Chest, shoulders and triceps.',
    exercises: [
      { exerciseId: 'barbell-bench-press', sets: 3, targetReps: 10 },
      { exerciseId: 'incline-dumbbell-press', sets: 3, targetReps: 10 },
      { exerciseId: 'cable-fly', sets: 3, targetReps: 12 },
      { exerciseId: 'shoulder-press-machine', sets: 3, targetReps: 10 },
      { exerciseId: 'lateral-raises', sets: 3, targetReps: 12 },
      { exerciseId: 'triceps-pushdown', sets: 3, targetReps: 12 }
    ]
  },
  {
    id: 'pull-template',
    name: 'Pull Day',
    description: 'Back and biceps.',
    exercises: [
      { exerciseId: 'lat-pulldown', sets: 3, targetReps: 10 },
      { exerciseId: 'seated-cable-row', sets: 3, targetReps: 10 },
      { exerciseId: 'barbell-row', sets: 3, targetReps: 10 },
      { exerciseId: 'reverse-pec-deck', sets: 3, targetReps: 12 },
      { exerciseId: 'dumbbell-bicep-curl', sets: 3, targetReps: 12 },
      { exerciseId: 'hammer-curl', sets: 3, targetReps: 12 }
    ]
  },
  {
    id: 'legs-template',
    name: 'Leg Day',
    description: 'Quadriceps, hamstrings, glutes and calves.',
    exercises: [
      { exerciseId: 'leg-press', sets: 3, targetReps: 10 },
      { exerciseId: 'leg-extension', sets: 3, targetReps: 12 },
      { exerciseId: 'seated-leg-curl', sets: 3, targetReps: 12 },
      { exerciseId: 'romanian-deadlift', sets: 3, targetReps: 10 },
      { exerciseId: 'hip-thrust', sets: 3, targetReps: 10 },
      { exerciseId: 'standing-calf-raise', sets: 3, targetReps: 15 }
    ]
  }
];

export function getWorkoutTemplate(id) {
  return workoutTemplates.find(template => template.id === id) || null;
}
