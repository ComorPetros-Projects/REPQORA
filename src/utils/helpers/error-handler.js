
export function handleApplicationError(error, context = 'Application') {
  console.error(`[REPQORA] ${context}:`, error);

  const message = error instanceof Error
    ? error.message
    : String(error);

  window.dispatchEvent(
    new CustomEvent('repqora:error', {
      detail: {
        context,
        message,
        timestamp: new Date().toISOString()
      }
    })
  );

  return {
    context,
    message
  };
}
