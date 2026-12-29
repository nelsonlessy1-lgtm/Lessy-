import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  mergeUserProgress,
  sanitizeCheckedItems,
  sanitizeQuizScore,
  sanitizeStringList,
  sanitizeUserProgress,
} from './progressSync.ts';

describe('progressSync', () => {
  it('deduplicates and filters invalid string list entries', () => {
    const out = sanitizeStringList(['a', ' b ', 'a', '', 42, null, 'c']);
    assert.deepEqual(out, ['a', 'b', 'c']);
  });

  it('retains only true boolean checked items', () => {
    const out = sanitizeCheckedItems({
      'g1:0': true,
      'g1:1': false,
      'g1:2': 'yes',
      '': true,
    });
    assert.deepEqual(out, { 'g1:0': true });
  });

  it('validates quiz score bounds', () => {
    assert.equal(sanitizeQuizScore({ score: 12, total: 10, date: '01/01/2026' }), null);
    assert.equal(sanitizeQuizScore({ score: -1, total: 10, date: '01/01/2026' }), null);
    assert.equal(sanitizeQuizScore({ score: 0, total: 0, date: '01/01/2026' }), null);
    assert.deepEqual(sanitizeQuizScore({ score: 8.9, total: 10, date: '28/12/2026' }), {
      score: 8,
      total: 10,
      date: '28/12/2026',
    });
  });

  it('sanitizes malformed progress payloads safely', () => {
    assert.deepEqual(sanitizeUserProgress(null), {
      bookmarks: [],
      readGuides: [],
      checkedItems: {},
      bestQuizScore: null,
    });
  });

  it('merges local and remote progress keeping highest quiz ratio', () => {
    const merged = mergeUserProgress(
      {
        bookmarks: ['g2', 'g1'],
        readGuides: ['g3'],
        checkedItems: { 'g3:0': true },
        bestQuizScore: { score: 9, total: 10, date: '28/12/2026' },
      },
      {
        bookmarks: ['g1'],
        readGuides: ['g1', 'g2'],
        checkedItems: { 'g1:0': true },
        bestQuizScore: { score: 7, total: 10, date: '20/12/2026' },
      },
    );

    assert.deepEqual(merged.bookmarks, ['g1', 'g2']);
    assert.deepEqual(merged.readGuides, ['g1', 'g2', 'g3']);
    assert.deepEqual(merged.checkedItems, { 'g1:0': true, 'g3:0': true });
    assert.deepEqual(merged.bestQuizScore, { score: 9, total: 10, date: '28/12/2026' });
  });
});
