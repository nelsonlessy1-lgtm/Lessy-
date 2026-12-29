import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBudgetBreakdown, formatBudgetAmount } from './budget.ts';

describe('calculateBudgetBreakdown', () => {
  it('splits income using 50/30/20 and computes emergency targets', () => {
    const out = calculateBudgetBreakdown(300000, 0, 1);
    assert.equal(out.needs, 150000);
    assert.equal(out.wants, 90000);
    assert.equal(out.savings, 60000);
    assert.equal(out.emergency3Months, 450000);
    assert.equal(out.emergency6Months, 900000);
    assert.equal(out.projectedContributions, 720000);
    assert.equal(out.projectedInterest, 0);
  });

  it('computes positive compound interest over multiple years', () => {
    const out = calculateBudgetBreakdown(1000, 6, 10);
    assert.equal(out.projectedContributions, 24000);
    assert.ok(out.projectedTotal > out.projectedContributions);
    assert.ok(out.projectedInterest > 8000);
  });

  it('handles zero or negative income gracefully', () => {
    const out = calculateBudgetBreakdown(-500, 5, 5);
    assert.equal(out.needs, 0);
    assert.equal(out.projectedTotal, 0);
  });

  it('formats FCFA and euro amounts cleanly', () => {
    assert.ok(formatBudgetAmount(150000, 'FCFA').endsWith('FCFA'));
    assert.ok(formatBudgetAmount(1200, '€').endsWith('€'));
  });
});
