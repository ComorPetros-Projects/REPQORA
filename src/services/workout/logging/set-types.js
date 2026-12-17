
export const SET_TYPES = {
  NORMAL: 'normal',
  WARMUP: 'warmup',
  DROPSET: 'dropset',
  FAILURE: 'failure',
  REST_PAUSE: 'rest-pause'
};

export function createWorkoutSet({
  weight = 0,
  reps = 0,
  type = SET_TYPES.NORMAL,
  completed = false,
  rpe = null,
  rir = null
} = {}) {
  const validTypes = Object.values(SET_TYPES);

  if (!validTypes.includes(type)) {
    throw new Error('Invalid workout set type.');
  }

  return {
    weight: Math.max(0, Number(weight) || 0),
    reps: Math.max(0, Math.floor(Number(reps) || 0)),
    type,
    completed: Boolean(completed),
    rpe: rpe === null ? null : Number(rpe),
    rir: rir === null ? null : Number(rir),
    createdAt: new Date().toISOString()
  };
}
