
export function getProgressionSuggestion({
  previousWeight = 0,
  previousReps = 0,
  targetReps = 10
} = {}) {
  if (
    previousWeight <= 0 ||
    previousReps < 0 ||
    targetReps <= 0
  ) {
    return {
      type: 'insufficient-data',
      message: 'Log a workout to receive a suggestion.'
    };
  }

  if (previousReps >= targetReps) {
    return {
      type: 'maintain',
      suggestedWeight: previousWeight,
      message: 'You reached your target. Consider maintaining your current load.'
    };
  }

  return {
    type: 'practice',
    suggestedWeight: previousWeight,
    message: 'Keep practicing with your current load and focus on consistent technique.'
  };
}
