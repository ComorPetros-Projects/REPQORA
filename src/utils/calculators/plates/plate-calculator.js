
const AVAILABLE_PLATES = [
  25,
  20,
  15,
  10,
  5,
  2.5,
  1.25
];

export function calculatePlates(
  targetWeight,
  barWeight = 20
) {
  if (
    !Number.isFinite(targetWeight) ||
    !Number.isFinite(barWeight) ||
    targetWeight <= 0 ||
    barWeight <= 0 ||
    targetWeight < barWeight
  ) {
    return null;
  }

  let remaining = (targetWeight - barWeight) / 2;
  const plates = [];

  for (const plate of AVAILABLE_PLATES) {
    let count = 0;

    while (remaining >= plate) {
      remaining = Number((remaining - plate).toFixed(2));
      count++;
    }

    if (count > 0) {
      plates.push({
        weight: plate,
        countPerSide: count
      });
    }
  }

  return {
    targetWeight,
    barWeight,
    plates,
    achievable: remaining === 0,
    remainingPerSide: remaining
  };
}
