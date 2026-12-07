export function createYouTubeSearchUrl(exerciseName = '') {
  const query =
    `${String(exerciseName).trim()} proper exercise form tutorial`;

  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export function createYouTubeEmbedUrl(videoId) {
  if (!/^[a-zA-Z0-9_-]{11}$/.test(String(videoId || ''))) {
    return null;
  }

  return `https://www.youtube-nocookie.com/embed/${videoId}`;
}
