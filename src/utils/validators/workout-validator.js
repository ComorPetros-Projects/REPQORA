
import { z } from 'zod';

export const workoutSetSchema = z.object({
  reps: z.number().int().min(0).max(1000),
  weight: z.number().min(0).max(10000),
  completed: z.boolean().default(false)
});

export const workoutExerciseSchema = z.object({
  exerciseId: z.string().min(1),
  sets: z.array(workoutSetSchema)
});

export const workoutSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(100),
  exercises: z.array(workoutExerciseSchema),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional()
});

export function validateWorkout(workout) {
  return workoutSchema.safeParse(workout);
}
