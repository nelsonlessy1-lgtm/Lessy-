export type BudgetCurrency = 'FCFA' | '€';

export interface BudgetBreakdown {
  needs: number;
  wants: number;
  savings: number;
  emergency3Months: number;
  emergency6Months: number;
  projectedTotal: number;
  projectedContributions: number;
  projectedInterest: number;
}

export function calculateBudgetBreakdown(
  monthlyIncome: number,
  annualRatePct: number,
  years: number,
  needsPct = 50,
  wantsPct = 30,
  savingsPct = 20,
): BudgetBreakdown {
  const safeIncome = Number.isFinite(monthlyIncome) && monthlyIncome > 0 ? monthlyIncome : 0;
  const safeYears = Number.isFinite(years) && years > 0 ? Math.min(40, Math.floor(years)) : 1;
  const safeRate = Number.isFinite(annualRatePct) && annualRatePct >= 0 ? Math.min(30, annualRatePct) : 0;

  const totalPct = needsPct + wantsPct + savingsPct;
  const factor = totalPct > 0 ? 1 / totalPct : 0;

  const needs = safeIncome * needsPct * factor;
  const wants = safeIncome * wantsPct * factor;
  const savings = safeIncome * savingsPct * factor;

  const months = safeYears * 12;
  const monthlyRate = safeRate / 100 / 12;

  let projectedTotal = 0;
  if (monthlyRate === 0) {
    projectedTotal = savings * months;
  } else {
    projectedTotal = savings * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  }

  const projectedContributions = savings * months;
  const projectedInterest = Math.max(0, projectedTotal - projectedContributions);

  return {
    needs,
    wants,
    savings,
    emergency3Months: needs * 3,
    emergency6Months: needs * 6,
    projectedTotal,
    projectedContributions,
    projectedInterest,
  };
}

export function formatBudgetAmount(value: number, currency: BudgetCurrency): string {
  const rounded = Math.round(value).toLocaleString('fr-FR');
  return currency === 'FCFA' ? `${rounded} FCFA` : `${rounded} €`;
}
