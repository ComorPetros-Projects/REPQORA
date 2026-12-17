
import { exercises } from '../../../../data/exercises/exercises.js';

export function getExerciseAlternatives(exerciseId, options = {}) {
  const {
    limit = 5,
    equipment = null,
    sameMuscleOnly = true
  } = options;

  const selected = exercises.find(
    exercise => exercise.id === exerciseId
  );

  if (!selected) return [];

  return exercises
    .filter(exercise => {
      if (exercise.id === selected.id) return false;

      if (
        sameMuscleOnly &&
        exercise.muscle !== selected.muscle
      ) {
        return false;
      }

      if (
        equipment &&
        exercise.equipment !== equipment
      ) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      const aEquipment = a.equipment === selected.equipment ? 1 : 0;
      const bEquipment = b.equipment === selected.equipment ? 1 : 0;

      return bEquipment - aEquipment;
    })
    .slice(0, Math.max(0, limit));
}

export function getExercisesByEquipment(equipment) {
  return exercises.filter(
    exercise => exercise.equipment === equipment
  );
}
