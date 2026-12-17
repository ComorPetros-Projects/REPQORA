
export function calculateWarmupSets(targetWeight) {
  if (
    !Number.isFinite(targetWeight) ||
    targetWeight <= 0
  ) {
    return [];
  }

  const percentages = [
    { percentage: 40, reps: 10 },
    { percentage: 55, reps: 6 },
    { percentage: 70, reps: 4 },
    { percentage: 80, reps: 2 }
  ];

  return percentages.map(set => ({
    percentage: set.percentage,
    weight: Number(
      (targetWeight * set.percentage / 100).toFixed(1)
    ),
    reps: set.reps
  }));
}
