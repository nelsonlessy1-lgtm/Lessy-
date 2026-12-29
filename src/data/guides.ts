import type { DomainId, Guide } from '../types';
import { BEAUTE_GUIDES, BEAUTE_PARFUM_NOTE } from './guides/beaute';
import { CARRIERE_GUIDES } from './guides/carriere';
import { CROISSANCE_GUIDES } from './guides/croissance';
import { FINANCE_GUIDES } from './guides/finance';
import { INFORMATIQUE_GUIDES } from './guides/informatique';
import { MARKETING_GUIDES } from './guides/marketing';
import { MODE_GUIDES } from './guides/mode';
import { PRODUCTIVITE_GUIDES } from './guides/productivite';
import { SANTE_GUIDES } from './guides/sante';

export const ALL_GUIDES: Guide[] = [
  ...MARKETING_GUIDES,
  ...CROISSANCE_GUIDES,
  ...INFORMATIQUE_GUIDES,
  ...MODE_GUIDES,
  ...BEAUTE_GUIDES,
  BEAUTE_PARFUM_NOTE,
  ...FINANCE_GUIDES,
  ...PRODUCTIVITE_GUIDES,
  ...CARRIERE_GUIDES,
  ...SANTE_GUIDES,
];

export const GUIDE_MAP: Record<string, Guide> = ALL_GUIDES.reduce(
  (acc, guide) => {
    acc[guide.id] = guide;
    return acc;
  },
  {} as Record<string, Guide>
);

export function getGuidesByDomain(domain: DomainId): Guide[] {
  return ALL_GUIDES.filter((g) => g.domain === domain);
}

export const FEATURED_GUIDE_IDS: string[] = [
  'mkt-reseaux-vente',
  'mkt-produits-digitaux',
  'mkt-freelance-affiliation',
  'mkt-pub-en-ligne',
  'mkt-tunnel-vente',
  'fin-budget-50-30-20',
  'pro-ia-quotidien',
  'car-cv-entretien',
  'san-sommeil',
];
