import enExercises from "@kinetic-place/exercises-db/en/exercises.json";
import enGuides from "@kinetic-place/exercises-db/en/guides.json";
import esExercises from "@kinetic-place/exercises-db/es/exercises.json";
import esGuides from "@kinetic-place/exercises-db/es/guides.json";

function buildExercises(exercises, guides) {
  const guideMap = new Map(
    guides.map(guide => [guide.exerciseId, guide])
  );

  return exercises.map(exercise => {
    const muscles = (exercise.muscleGroups || []).map(group => group.name);
    const primary = (exercise.muscleGroups || []).find(
      group => group.type === "primary"
    );
    const equipmentList = (exercise.equipment || []).map(item => item.name);

    return {
      id: exercise.id,
      name: exercise.name,
      muscle: primary?.name || muscles[0] || "Other",
      muscles,
      equipment: equipmentList.join(", ") || "Not specified",
      equipmentList,
      category: exercise.category || "General",
      difficulty: exercise.difficultyLevel || "Not specified",
      type: exercise.type || "",
      instructions: exercise.instructions || [],
      guide: guideMap.get(exercise.id) || null,
      youtube: exercise.youtube || null
    };
  });
}

export const DATABASE_EXERCISES = buildExercises(enExercises, enGuides);

const SPANISH_EXERCISES = buildExercises(esExercises, esGuides);
const SPANISH_BY_ID = new Map(
  SPANISH_EXERCISES.map(exercise => [exercise.id, exercise])
);

export function getDatabaseExercises(language = "en") {
  if (language !== "es") return DATABASE_EXERCISES;

  const englishIds = new Set(DATABASE_EXERCISES.map(exercise => exercise.id));

  const translated = DATABASE_EXERCISES.map(original => {
    const spanish = SPANISH_BY_ID.get(original.id);

    if (!spanish) return original;

    return {
      ...original,
      name: spanish.name,
      muscle: spanish.muscle,
      muscles: spanish.muscles,
      equipment: spanish.equipment,
      equipmentList: spanish.equipmentList,
      category: spanish.category,
      difficulty: spanish.difficulty,
      instructions: spanish.instructions.length
        ? spanish.instructions
        : original.instructions,
      guide: spanish.guide || original.guide
    };
  });

  const additionalSpanish = SPANISH_EXERCISES.filter(
    exercise => !englishIds.has(exercise.id)
  );

  return [...translated, ...additionalSpanish];
}