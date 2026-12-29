export type SaleCurrency = 'FCFA' | 'EUR';
export type SaleStatus = 'Payé' | 'En attente' | 'Livré';

export const SALE_CHANNELS = [
  'WhatsApp',
  'TikTok',
  'Instagram',
  'Facebook',
  'Site web',
  'Bouche-à-oreille',
  'Autre',
] as const;

export type SaleChannel = (typeof SALE_CHANNELS)[number];

export interface SaleRecord {
  id: string;
  date: string;
  client: string;
  product: string;
  channel: string;
  quantity: number;
  unitPrice: number;
  unitCost: number;
  currency: SaleCurrency;
  status: SaleStatus;
}

export interface SaleTotals {
  count: number;
  revenue: number;
  costs: number;
  netProfit: number;
  paidCount: number;
  pendingCount: number;
  deliveredCount: number;
}

export const SALES_CSV_HEADERS = [
  'Date',
  'Client',
  'Produit / Service',
  'Canal',
  'Quantité',
  'Prix unitaire',
  'Coût unitaire',
  "Chiffre d'affaires",
  'Bénéfice net',
  'Devise',
  'Statut',
];

function safeNonNegative(value: unknown, fallback = 0): number {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return num;
}

export function sanitizeSaleRecord(raw: unknown): SaleRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const id = typeof obj.id === 'string' && obj.id.trim() ? obj.id.trim() : '';
  const product = typeof obj.product === 'string' ? obj.product.trim() : '';
  if (!id || !product) return null;

  const status: SaleStatus =
    obj.status === 'Payé' || obj.status === 'En attente' || obj.status === 'Livré'
      ? obj.status
      : 'En attente';

  const currency: SaleCurrency = obj.currency === 'EUR' ? 'EUR' : 'FCFA';

  return {
    id,
    date: typeof obj.date === 'string' && obj.date.trim() ? obj.date.trim() : new Date().toISOString().slice(0, 10),
    client: typeof obj.client === 'string' && obj.client.trim() ? obj.client.trim() : 'Client',
    product,
    channel: typeof obj.channel === 'string' && obj.channel.trim() ? obj.channel.trim() : 'WhatsApp',
    quantity: Math.max(1, Math.round(safeNonNegative(obj.quantity, 1))),
    unitPrice: safeNonNegative(obj.unitPrice, 0),
    unitCost: safeNonNegative(obj.unitCost, 0),
    currency,
    status,
  };
}

export function computeSaleRevenue(sale: Pick<SaleRecord, 'quantity' | 'unitPrice'>): number {
  return safeNonNegative(sale.quantity, 0) * safeNonNegative(sale.unitPrice, 0);
}

export function computeSaleCost(sale: Pick<SaleRecord, 'quantity' | 'unitCost'>): number {
  return safeNonNegative(sale.quantity, 0) * safeNonNegative(sale.unitCost, 0);
}

export function computeSaleProfit(sale: Pick<SaleRecord, 'quantity' | 'unitPrice' | 'unitCost'>): number {
  return computeSaleRevenue(sale) - computeSaleCost(sale);
}

export function calculateSaleTotals(sales: readonly SaleRecord[]): SaleTotals {
  let revenue = 0;
  let costs = 0;
  let paidCount = 0;
  let pendingCount = 0;
  let deliveredCount = 0;

  for (const sale of sales) {
    revenue += computeSaleRevenue(sale);
    costs += computeSaleCost(sale);
    if (sale.status === 'Payé') paidCount += 1;
    else if (sale.status === 'En attente') pendingCount += 1;
    else if (sale.status === 'Livré') deliveredCount += 1;
  }

  return {
    count: sales.length,
    revenue,
    costs,
    netProfit: revenue - costs,
    paidCount,
    pendingCount,
    deliveredCount,
  };
}

export function escapeCsvCell(value: string | number): string {
  let text = String(value ?? '');
  // Guard against spreadsheet formula injection when opened in Excel or Google Sheets.
  if (typeof value === 'string' && /^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function buildSalesCsv(sales: readonly SaleRecord[]): string {
  const headerLine = SALES_CSV_HEADERS.map(escapeCsvCell).join(',');
  const dataLines = sales.map((sale) => {
    const revenue = computeSaleRevenue(sale);
    const profit = computeSaleProfit(sale);
    return [
      sale.date,
      sale.client,
      sale.product,
      sale.channel,
      sale.quantity,
      sale.unitPrice,
      sale.unitCost,
      revenue,
      profit,
      sale.currency,
      sale.status,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  // Prefix UTF-8 BOM so Excel opens French accents properly.
  return `\uFEFF${[headerLine, ...dataLines].join('\r\n')}`;
}

export function formatSaleAmount(amount: number, currency: SaleCurrency): string {
  const rounded = Math.round(amount);
  const formatted = rounded.toLocaleString('fr-FR');
  return currency === 'EUR' ? `${formatted} €` : `${formatted} FCFA`;
}

export function nextSaleStatus(current: SaleStatus): SaleStatus {
  if (current === 'En attente') return 'Payé';
  if (current === 'Payé') return 'Livré';
  return 'En attente';
}
