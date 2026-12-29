import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildSalesCsv,
  calculateSaleTotals,
  escapeCsvCell,
  formatSaleAmount,
  nextSaleStatus,
  sanitizeSaleRecord,
  type SaleRecord,
} from './salesTracker';

describe('salesTracker utils', () => {
  it('sanitizes valid and malformed sale records safely', () => {
    assert.equal(sanitizeSaleRecord(null), null);
    assert.equal(sanitizeSaleRecord({ id: 's1' }), null);

    const clean = sanitizeSaleRecord({
      id: ' s1 ',
      date: '2026-12-29',
      client: 'Aminata',
      product: 'Guide TikTok PDF',
      channel: 'WhatsApp',
      quantity: 2.4,
      unitPrice: 5000,
      unitCost: -100,
      currency: 'FCFA',
      status: 'Payé',
    });

    assert.ok(clean);
    assert.equal(clean.id, 's1');
    assert.equal(clean.quantity, 2);
    assert.equal(clean.unitCost, 0);
    assert.equal(clean.status, 'Payé');
  });

  it('computes revenue, cost, net profit and status counts accurately', () => {
    const sales: SaleRecord[] = [
      {
        id: '1',
        date: '2026-12-20',
        client: 'Awa',
        product: 'Pack PDF',
        channel: 'TikTok',
        quantity: 3,
        unitPrice: 5000,
        unitCost: 0,
        currency: 'FCFA',
        status: 'Payé',
      },
      {
        id: '2',
        date: '2026-12-22',
        client: 'Moussa',
        product: 'Sac cuir',
        channel: 'WhatsApp',
        quantity: 2,
        unitPrice: 15000,
        unitCost: 8000,
        currency: 'FCFA',
        status: 'En attente',
      },
      {
        id: '3',
        date: '2026-12-25',
        client: 'Fatou',
        product: 'Coaching',
        channel: 'Instagram',
        quantity: 1,
        unitPrice: 20000,
        unitCost: 2000,
        currency: 'FCFA',
        status: 'Livré',
      },
    ];

    const totals = calculateSaleTotals(sales);
    assert.equal(totals.count, 3);
    assert.equal(totals.revenue, 65000);
    assert.equal(totals.costs, 18000);
    assert.equal(totals.netProfit, 47000);
    assert.equal(totals.paidCount, 1);
    assert.equal(totals.pendingCount, 1);
    assert.equal(totals.deliveredCount, 1);
  });

  it('guards CSV cells against formula injection and quotes commas properly', () => {
    assert.equal(escapeCsvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)");
    assert.equal(escapeCsvCell('+221 77 000 00 00'), "'+221 77 000 00 00");
    assert.equal(escapeCsvCell('Dakar, Sénégal'), '"Dakar, Sénégal"');
    assert.equal(escapeCsvCell('Client "VIP"'), '"Client ""VIP"""');
    assert.equal(escapeCsvCell(15000), '15000');
  });

  it('builds a UTF-8 BOM CSV ready for Google Sheets and Excel', () => {
    const csv = buildSalesCsv([
      {
        id: '1',
        date: '2026-12-29',
        client: 'Aminata',
        product: 'Formation marketing',
        channel: 'WhatsApp',
        quantity: 2,
        unitPrice: 10000,
        unitCost: 1000,
        currency: 'FCFA',
        status: 'Payé',
      },
    ]);

    assert.ok(csv.startsWith('\uFEFF'));
    assert.ok(csv.includes('Date,Client,Produit / Service'));
    assert.ok(csv.includes('2026-12-29,Aminata,Formation marketing,WhatsApp,2,10000,1000,20000,18000,FCFA,Payé'));
  });

  it('cycles statuses and formats currencies cleanly', () => {
    assert.equal(nextSaleStatus('En attente'), 'Payé');
    assert.equal(nextSaleStatus('Payé'), 'Livré');
    assert.equal(nextSaleStatus('Livré'), 'En attente');
    assert.ok(formatSaleAmount(15000, 'FCFA').includes('FCFA'));
    assert.ok(formatSaleAmount(45, 'EUR').includes('€'));
  });
});
