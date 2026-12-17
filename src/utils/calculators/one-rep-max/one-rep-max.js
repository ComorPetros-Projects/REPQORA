
export function calculateOneRepMax(weight, reps) {
  if (
    !Number.isFinite(weight) ||
    !Number.isInteger(reps) ||
    weight <= 0 ||
    reps < 1 ||
    reps > 10
  ) {
    return null;
  }

  if (reps === 1) {
    return weight;
  }

  const epley = weight * (1 + reps / 30);
  const brzycki = weight * (36 / (37 - reps));

  return {
    epley: Number(epley.toFixed(1)),
    brzycki: Number(brzycki.toFixed(1)),
    average: Number(((epley + brzycki) / 2).toFixed(1))
  };
}
