
import Papa from 'papaparse';

export function exportToCSV(data, filename = 'repqora-export.csv') {
  if (!Array.isArray(data)) {
    throw new Error('CSV export requires an array.');
  }

  const csv = Papa.unparse(data);

  const blob = new Blob(
    [csv],
    { type: 'text/csv;charset=utf-8;' }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}
