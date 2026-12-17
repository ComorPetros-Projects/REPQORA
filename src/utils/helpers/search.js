
export function filterItems(items = [], searchTerm = '', fields = []) {
  const term = searchTerm.trim().toLowerCase();

  if (!term) return [...items];

  return items.filter(item =>
    fields.some(field => {
      const value = item[field];

      return value != null &&
        String(value).toLowerCase().includes(term);
    })
  );
}

export function getUniqueValues(items = [], field) {
  return [
    ...new Set(
      items
        .map(item => item[field])
        .filter(value => value != null && value !== '')
    )
  ].sort();
}
