
export function formatNumber(value, decimals = 0) {
  const number = Number(value);

  if (!Number.isFinite(number)) return '0';

  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: decimals
  }).format(number);
}

export function formatWeight(value, unit = 'kg') {
  return `${formatNumber(value, 1)} ${unit}`;
}

export function formatDuration(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));

  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const remainingSeconds = total % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  }

  return `${remainingSeconds}s`;
}
