import type { UserProgress } from '../types';

export function isSafeSpreadsheetId(id: string): boolean {
  return /^[a-zA-Z0-9-_]{10,120}$/.test(id.trim());
}

export function encodeSheetRange(sheetTitle: string, cellRange = 'A1:Z200'): string {
  const escaped = sheetTitle.replace(/'/g, "''");
  const fullRange = `'${escaped}'!${cellRange}`;
  return encodeURIComponent(fullRange);
}

export function parseSpreadsheetRows(rawValues?: unknown): {
  headers: string[];
  rows: string[][];
} {
  if (!Array.isArray(rawValues) || rawValues.length === 0) {
    return { headers: [], rows: [] };
  }

  const normalized = rawValues
    .filter((row): row is unknown[] => Array.isArray(row))
    .map((row) => row.map((cell) => (cell === null || cell === undefined ? '' : String(cell))));

  if (normalized.length === 0) {
    return { headers: [], rows: [] };
  }

  const maxCols = Math.max(...normalized.map((r) => r.length), 1);
  const pad = (row: string[]) =>
    row.length >= maxCols ? row : [...row, ...Array.from({ length: maxCols - row.length }, () => '')];

  const [first, ...rest] = normalized;
  return {
    headers: pad(first),
    rows: rest.map(pad),
  };
}

export function buildProgressExportRow(
  progress: UserProgress,
  totalGuides: number,
  dateLabel = new Date().toLocaleDateString('fr-FR'),
): string[] {
  const checklistDone = Object.values(progress.checkedItems).filter(Boolean).length;
  const quizText = progress.bestQuizScore
    ? `${progress.bestQuizScore.score}/${progress.bestQuizScore.total} (${progress.bestQuizScore.date})`
    : 'Pas encore fait';

  return [
    dateLabel,
    `${progress.readGuides.length}/${totalGuides}`,
    String(progress.bookmarks.length),
    String(checklistDone),
    quizText,
  ];
}

export const PROGRESS_SHEET_HEADERS: string[] = [
  'Date',
  'Guides lus',
  'Favoris',
  'Actions cochées',
  'Meilleur score Quiz',
];

export const SALES_TRACKER_HEADERS: string[] = [
  'Date',
  'Produit / Service',
  'Canal (TikTok, IG, WhatsApp…)',
  'Prix de vente',
  'Frais',
  'Bénéfice net',
  'Statut',
];
