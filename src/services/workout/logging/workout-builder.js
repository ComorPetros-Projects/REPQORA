
import { generateId } from '../../../utils/helpers/id.js';

export function createWorkoutDraft(name = 'New Workout') {
  return {
    id: generateId('workout'),
    name,
    exercises: [],
    createdAt: new Date().toISOString(),
    status: 'draft'
  };
}

export function addExerciseToWorkout(workout, exercise) {
  if (!workout || !exercise?.id) {
    throw new Error('A workout and valid exercise are required.');
  }

  return {
    ...workout,
    exercises: [
      ...workout.exercises,
      {
        id: generateId('workout-exercise'),
        exerciseId: exercise.id,
        name: exercise.name,
        sets: []
      }
    ]
  };
}

export function addSetToExercise(workout, workoutExerciseId, set = {}) {
  if (!workout) {
    throw new Error('A workout is required.');
  }

  return {
    ...workout,
    exercises: workout.exercises.map(exercise => {
      if (exercise.id !== workoutExerciseId) return exercise;

      return {
        ...exercise,
        sets: [
          ...exercise.sets,
          {
            id: generateId('set'),
            weight: Number(set.weight) || 0,
            reps: Number(set.reps) || 0,
            completed: Boolean(set.completed),
            createdAt: new Date().toISOString()
          }
        ]
      };
    })
  };
}

export function removeExerciseFromWorkout(workout, workoutExerciseId) {
  if (!workout) return workout;

  return {
    ...workout,
    exercises: workout.exercises.filter(
      exercise => exercise.id !== workoutExerciseId
    )
  };
}
