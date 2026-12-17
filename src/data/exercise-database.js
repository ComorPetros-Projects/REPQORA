import enExercises from "@kinetic-place/exercises-db/en/exercises.json";
import enGuides from "@kinetic-place/exercises-db/en/guides.json";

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

export function getDatabaseExercises() {
  return DATABASE_EXERCISES;
}
