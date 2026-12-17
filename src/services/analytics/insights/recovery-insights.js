
const RECOVERY_GUIDANCE = {
  Chest: 48,
  Back: 48,
  Shoulders: 48,
  Biceps: 48,
  Triceps: 48,
  Quadriceps: 48,
  Hamstrings: 48,
  Glutes: 48,
  Calves: 48,
  Abs: 24
};

export function getMuscleRecoveryGuidance(
  lastTrainedAt,
  muscle
) {
  const recoveryHours = RECOVERY_GUIDANCE[muscle] ?? 48;

  const lastDate = new Date(lastTrainedAt);

  if (!Number.isFinite(lastDate.getTime())) {
    return {
      muscle,
      status: 'unknown',
      recommendedHours: recoveryHours,
      message: 'Training date is unavailable.'
    };
  }

  const elapsedHours = Math.max(
    0,
    (Date.now() - lastDate.getTime()) / 3600000
  );

  const remainingHours = Math.max(
    0,
    recoveryHours - elapsedHours
  );

  return {
    muscle,
    status: remainingHours === 0 ? 'recovery-window-reached' : 'recently-trained',
    recommendedHours: recoveryHours,
    elapsedHours: Math.floor(elapsedHours),
    remainingHours: Math.ceil(remainingHours),
    message: remainingHours === 0
      ? 'The estimated recovery window has passed.'
      : `${Math.ceil(remainingHours)} estimated hours remain in the recovery window.`
  };
}
