import { personalFiveDayProgram } from '../../../../data/workouts/personal-five-day.js';
import { generateId } from '../../../utils/helpers/id.js';

export function createPersonalProgram() {
  const now = new Date().toISOString();

  return {
    id: personalFiveDayProgram.id,
    name: personalFiveDayProgram.name,
    description: personalFiveDayProgram.description,
    durationWeeks: personalFiveDayProgram.durationWeeks,
    createdAt: now,
    updatedAt: now,

    days: personalFiveDayProgram.days.map(day => ({
      id: day.id,
      day: day.day,
      name: day.name,
      status: 'pending',

      exercises: day.exercises.map(name => ({
        id: generateId('planned-exercise'),
        name,
        status: 'pending',

        sets: personalFiveDayProgram.defaults.reps.map((reps, index) => ({
          id: generateId('planned-set'),
          setNumber: index + 1,
          targetReps: reps,
          actualReps: null,
          weight: null,
          completed: false
        })),

        restSeconds: personalFiveDayProgram.defaults.restSeconds
      }))
    }))
  };
}

export function getPersonalProgramDefaults() {
  return structuredClone(personalFiveDayProgram.defaults);
}
