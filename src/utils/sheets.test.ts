import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildProgressExportRow,
  encodeSheetRange,
  isSafeSpreadsheetId,
  parseSpreadsheetRows,
} from './sheets.ts';

describe('sheets utils', () => {
  it('validates spreadsheet IDs safely', () => {
    assert.equal(isSafeSpreadsheetId('1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms'), true);
    assert.equal(isSafeSpreadsheetId('../bad/id'), false);
    assert.equal(isSafeSpreadsheetId(''), false);
  });

  it('escapes single quotes and encodes sheet tab names cleanly', () => {
    const encoded = encodeSheetRange("Ventes d'avril", 'A1:G50');
    assert.equal(encoded, encodeURIComponent("'Ventes d''avril'!A1:G50"));
  });

  it('normalizes uneven spreadsheet rows to header width', () => {
    const parsed = parseSpreadsheetRows([
      ['Date', 'Produit', 'Prix'],
      ['01/05', 'Guide PDF'],
      ['02/05', 'Service Canva', '25000'],
    ]);
    assert.deepEqual(parsed.headers, ['Date', 'Produit', 'Prix']);
    assert.deepEqual(parsed.rows, [
      ['01/05', 'Guide PDF', ''],
      ['02/05', 'Service Canva', '25000'],
    ]);
  });

  it('returns empty structure for empty sheet payloads', () => {
    assert.deepEqual(parseSpreadsheetRows([]), { headers: [], rows: [] });
    assert.deepEqual(parseSpreadsheetRows(undefined), { headers: [], rows: [] });
  });

  it('builds a readable French export row from user progress', () => {
    const row = buildProgressExportRow(
      {
        bookmarks: ['mkt-reseaux-vente', 'fin-budget-50-30-20'],
        readGuides: ['mkt-reseaux-vente'],
        checkedItems: { 'a:0': true, 'a:1': false, 'b:0': true },
        bestQuizScore: { score: 8, total: 10, date: '15/05/2026' },
      },
      48,
      '15/05/2026',
    );
    assert.deepEqual(row, ['15/05/2026', '1/48', '2', '2', '8/10 (15/05/2026)']);
  });
});
