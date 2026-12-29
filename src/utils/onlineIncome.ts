export type IncomeCurrency = 'FCFA' | 'EUR';

export interface OnlineIncomeInput {
  pricePerSale: number;
  monthlySales: number;
  monthlyAdBudget: number;
  monthlyToolsCost: number;
  unitCost: number;
}

export interface OnlineIncomeResult {
  grossRevenue: number;
  totalCosts: number;
  netProfit: number;
  profitMarginPct: number;
  salesPerDay: number;
  breakEvenSales: number;
  isProfitable: boolean;
}

export function calculateOnlineIncome(input: OnlineIncomeInput): OnlineIncomeResult {
  const price = Math.max(0, Number.isFinite(input.pricePerSale) ? input.pricePerSale : 0);
  const sales = Math.max(0, Math.round(Number.isFinite(input.monthlySales) ? input.monthlySales : 0));
  const adBudget = Math.max(0, Number.isFinite(input.monthlyAdBudget) ? input.monthlyAdBudget : 0);
  const toolsCost = Math.max(0, Number.isFinite(input.monthlyToolsCost) ? input.monthlyToolsCost : 0);
  const unitCost = Math.max(0, Number.isFinite(input.unitCost) ? input.unitCost : 0);

  const grossRevenue = price * sales;
  const fixedCosts = adBudget + toolsCost;
  const variableCosts = unitCost * sales;
  const totalCosts = fixedCosts + variableCosts;
  const netProfit = grossRevenue - totalCosts;
  const profitMarginPct = grossRevenue > 0 ? Math.round((netProfit / grossRevenue) * 100) : 0;
  const salesPerDay = Number((sales / 30).toFixed(1));

  const marginPerSale = price - unitCost;
  const breakEvenSales =
    marginPerSale > 0 ? Math.ceil(fixedCosts / marginPerSale) : 0;

  return {
    grossRevenue,
    totalCosts,
    netProfit,
    profitMarginPct,
    salesPerDay,
    breakEvenSales,
    isProfitable: netProfit > 0,
  };
}

export function formatMoney(amount: number, currency: IncomeCurrency): string {
  const safe = Math.round(Number.isFinite(amount) ? amount : 0);
  const formatted = new Intl.NumberFormat('fr-FR').format(safe);
  return currency === 'FCFA' ? `${formatted} FCFA` : `${formatted} €`;
}
