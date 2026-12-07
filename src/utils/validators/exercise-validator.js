
import { z } from 'zod';

export const exerciseSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(2).max(100),
  muscle: z.string().min(1),
  secondaryMuscles: z.array(z.string()).default([]),
  equipment: z.string().min(1),
  category: z.string().min(1),
  difficulty: z.enum([
    'Beginner',
    'Intermediate',
    'Advanced'
  ]),
  type: z.string().min(1)
});

export function validateExercise(exercise) {
  return exerciseSchema.safeParse(exercise);
}
