/**
 * AdMind CSV Utilities
 * Handles JSON to CSV conversion and CSV parsing.
 */

/**
 * Convert an array of objects to a CSV Blob.
 * This is used to pipe cleaned data back into ML models that expect files.
 */
export function jsonToCSV(data: any[]): Blob {
  if (!data || !data.length) {
    return new Blob([''], { type: 'text/csv' });
  }

  // Handle case where data might be an object with a 'data' property
  const rows = Array.isArray(data) ? data : (data as any).data || [];
  if (!Array.isArray(rows) || rows.length === 0) {
    return new Blob([''], { type: 'text/csv' });
  }

  const headers = Object.keys(rows[0]);
  const csvLines = [
    headers.join(','),
    ...rows.map(row => 
      headers.map(h => {
        let val = row[h];
        if (val === null || val === undefined) val = '';
        const strVal = String(val);
        // Escape commas and quotes
        if (strVal.includes(',') || strVal.includes('"') || strVal.includes('\n')) {
          return `"${strVal.replace(/"/g, '""')}"`;
        }
        return strVal;
      }).join(',')
    )
  ];

  return new Blob([csvLines.join('\n')], { type: 'text/csv' });
}

/**
 * Basic CSV Parser (client-side or server-side)
 */
export function parseCSV(text: string): { headers: string[], rows: Record<string, string>[] } {
  const lines = text.trim().split('\n');
  if (lines.length === 0) return { headers: [], rows: [] };

  const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Basic regex to handle quoted fields with commas
    const vals = line.match(/(".*?"|[^,]+|(?<=,)(?=,)|(?<=,)$|^(?=,))/g) || line.split(',');
    const row: Record<string, string> = {};
    
    headers.forEach((h, idx) => {
      let v = (vals[idx] || '').toString().trim().replace(/^"|"$/g, '');
      row[h] = v;
    });
    rows.push(row);
  }

  return { headers, rows };
}

/**
 * Fuzzy column finder to handle case/underscore differences
 */
export function findCol(headers: string[], candidates: string[]): string | null {
  for (const c of candidates) {
    const normalizedCandidate = c.toLowerCase().replace(/[_ ]/g, '');
    const found = headers.find(h => h.toLowerCase().replace(/[_ ]/g, '') === normalizedCandidate);
    if (found) return found;
  }
  return null;
}
