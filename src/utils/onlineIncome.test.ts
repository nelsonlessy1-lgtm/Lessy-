import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateOnlineIncome, formatMoney } from './onlineIncome.ts';

describe('calculateOnlineIncome', () => {
  it('computes net profit, margin, daily sales and break-even accurately', () => {
    const result = calculateOnlineIncome({
      pricePerSale: 10000,
      monthlySales: 40,
      monthlyAdBudget: 50000,
      monthlyToolsCost: 15000,
      unitCost: 0,
    });

    assert.equal(result.grossRevenue, 400000);
    assert.equal(result.totalCosts, 65000);
    assert.equal(result.netProfit, 335000);
    assert.equal(result.profitMarginPct, 84);
    assert.equal(result.salesPerDay, 1.3);
    assert.equal(result.breakEvenSales, 7);
    assert.equal(result.isProfitable, true);
  });

  it('handles product unit costs and unprofitable scenarios', () => {
    const result = calculateOnlineIncome({
      pricePerSale: 20,
      monthlySales: 10,
      monthlyAdBudget: 200,
      monthlyToolsCost: 30,
      unitCost: 8,
    });

    assert.equal(result.grossRevenue, 200);
    assert.equal(result.totalCosts, 310);
    assert.equal(result.netProfit, -110);
    assert.equal(result.breakEvenSales, 20);
    assert.equal(result.isProfitable, false);
  });

  it('clamps negative or invalid values safely', () => {
    const result = calculateOnlineIncome({
      pricePerSale: -50,
      monthlySales: -5,
      monthlyAdBudget: -10,
      monthlyToolsCost: Number.NaN,
      unitCost: 10,
    });

    assert.equal(result.grossRevenue, 0);
    assert.equal(result.totalCosts, 0);
    assert.equal(result.netProfit, 0);
    assert.equal(result.breakEvenSales, 0);
    assert.equal(result.isProfitable, false);
  });

  it('formats FCFA and EUR values clearly in French', () => {
    const fcfa = formatMoney(150000, 'FCFA').replace(/\s/g, ' ');
    const eur = formatMoney(1250, 'EUR').replace(/\s/g, ' ');
    assert.equal(fcfa, '150 000 FCFA');
    assert.equal(eur, '1 250 €');
  });
});
