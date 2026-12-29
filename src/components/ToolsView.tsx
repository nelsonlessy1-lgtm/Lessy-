import { AlertTriangle, Check, CheckCircle2, FileSpreadsheet, Info, Mail, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  calculateBudgetBreakdown,
  formatBudgetAmount,
  type BudgetCurrency,
} from '../utils/budget';

import {
  calculateOnlineIncome,
  formatMoney,
  type IncomeCurrency,
} from '../utils/onlineIncome';

type ToolTab = 'revenus' | 'finance' | 'priorites' | 'croissance' | 'beaute' | 'mode' | 'informatique';

const TOOL_TABS: { id: ToolTab; label: string }[] = [
  { id: 'revenus', label: 'Marketing digital : Revenus' },
  { id: 'finance', label: 'Finance : Budget' },
  { id: 'priorites', label: 'Productivité : Priorités' },
  { id: 'croissance', label: 'Croissance : LTV & CAC' },
  { id: 'beaute', label: 'Beauté : Actifs' },
  { id: 'mode', label: 'Mode : Palettes' },
  { id: 'informatique', label: 'Informatique : Stack' },
];

type QuadrantId = 'q1' | 'q2' | 'q3' | 'q4';

interface PriorityTask {
  id: string;
  text: string;
  quadrant: QuadrantId;
  done: boolean;
}

const QUADRANTS: { id: QuadrantId; title: string; subtitle: string; hint: string }[] = [
  { id: 'q1', title: 'Q1 · Faire maintenant', subtitle: 'Urgent & important', hint: 'Échéances critiques, imprévus' },
  { id: 'q2', title: 'Q2 · Planifier', subtitle: 'Important, non urgent', hint: 'Formation, santé, projets de fond' },
  { id: 'q3', title: 'Q3 · Réduire / déléguer', subtitle: 'Urgent, peu important', hint: 'Messages mineurs, interruptions' },
  { id: 'q4', title: 'Q4 · Éliminer', subtitle: 'Ni urgent ni important', hint: 'Distractions, tâches inutiles' },
];

const INITIAL_TASKS: PriorityTask[] = [
  { id: 't1', text: 'Mettre de côté la part épargne du mois', quadrant: 'q2', done: false },
  { id: 't2', text: 'Couper les notifications non essentielles', quadrant: 'q1', done: false },
  { id: 't3', text: 'Mettre à jour son CV ou son offre de service', quadrant: 'q2', done: false },
];

/* ------------------ 2. Skincare compatibility matrix ------------------ */
const ACTIVES = [
  'Rétinol',
  'Vitamine C',
  'Niacinamide',
  'Acide hyaluronique',
  'AHA (glycolique)',
  'BHA (salicylique)',
  'Céramides',
  'SPF',
] as const;

type ActiveName = (typeof ACTIVES)[number];

interface CompatibilityResult {
  status: 'compatible' | 'caution' | 'avoid';
  label: string;
  timing: string;
  reason: string;
}

function checkActiveCompatibility(a: ActiveName, b: ActiveName): CompatibilityResult {
  if (a === b) {
    return {
      status: 'caution',
      label: 'Doublon inutile',
      timing: 'Un seul produit suffit',
      reason: `Superposer deux produits à base de ${a} n’apporte pas de bénéfice proportionnel et augmente le risque d’irritation ou de peluchage.`,
    };
  }
  const pair = [a, b].sort().join('|');

  if (pair === 'AHA (glycolique)|Rétinol' || pair === 'BHA (salicylique)|Rétinol') {
    return {
      status: 'avoid',
      label: 'À ne pas cumuler le même soir',
      timing: 'Alterner un soir sur deux',
      reason: 'Le cumul accélère excessivement le renouvellement et l’exfoliation, fragilisant fortement la barrière cutanée (rougeurs, brûlures, desquamation).',
    };
  }
  if (pair === 'AHA (glycolique)|BHA (salicylique)') {
    return {
      status: 'caution',
      label: 'Prudence selon la tolérance',
      timing: 'Espacer ou utiliser une formule déjà combinée',
      reason: 'Cumuler deux acides non formulés ensemble augmente l’irritation. Privilégiez un seul exfoliant doux 1 à 3 soirs par semaine.',
    };
  }
  if (pair === 'Rétinol|Vitamine C') {
    return {
      status: 'caution',
      label: 'À séparer matin et soir',
      timing: 'Vitamine C le matin · Rétinol le soir',
      reason: 'Les deux actifs sont puissants et fonctionnent à leur efficacité optimale à des moments opposés de la journée. Leur association directe irrite les peaux sensibles.',
    };
  }
  if (pair === 'AHA (glycolique)|Vitamine C' || pair === 'BHA (salicylique)|Vitamine C') {
    return {
      status: 'caution',
      label: 'Mieux vaut les séparer',
      timing: 'Vitamine C le matin · Acide le soir',
      reason: 'Cumuler deux actifs acides à pH bas peut provoquer des picotements inutiles sur les peaux réactives.',
    };
  }
  if (pair === 'SPF|Vitamine C') {
    return {
      status: 'compatible',
      label: 'Synergie idéale',
      timing: 'Vitamine C puis SPF chaque matin',
      reason: 'L’antioxydant vitamine C complète la protection solaire en neutralisant une partie des radicaux libres générés par les UV.',
    };
  }
  if (pair === 'Céramides|Rétinol' || pair === 'Acide hyaluronique|Rétinol' || pair === 'Niacinamide|Rétinol') {
    return {
      status: 'compatible',
      label: 'Très bonne complémentarité',
      timing: 'Le soir ensemble (humectant/apaisant + rétinol)',
      reason: 'Les céramides, la niacinamide et l’acide hyaluronique soutiennent la barrière cutanée et améliorent la tolérance au rétinol.',
    };
  }
  if (pair === 'Niacinamide|Vitamine C') {
    return {
      status: 'compatible',
      label: 'Compatible (formules modernes)',
      timing: 'Le matin sous la protection solaire',
      reason: 'Contrairement à un vieux mythe, les formules actuelles à température ambiante s’associent très bien pour travailler l’éclat et les taches.',
    };
  }
  return {
    status: 'compatible',
    label: 'Association compatible',
    timing: 'Du plus fluide au plus riche',
    reason: 'Aucun conflit connu entre ces deux actifs. Appliquez d’abord la texture la plus aqueuse puis scellez avec la plus nourrissante.',
  };
}

/* ------------------ 3. Fashion Color Palettes ------------------ */
interface PalettePreset {
  name: string;
  base: string;
  harmony: 'Monochrome' | 'Analogique' | 'Complémentaire' | 'Neutre + Accent';
  swatches: { name: string; hex: string; role: string }[];
  proportionTip: string;
  occasion: string;
}

const FASHION_PALETTES: PalettePreset[] = [
  {
    name: 'Gris architectural',
    base: 'Anthracite',
    harmony: 'Monochrome',
    swatches: [
      { name: 'Anthracite', hex: '#2B2D2F', role: '60 % · Manteau ou pantalon' },
      { name: 'Gris flanelle', hex: '#6C7075', role: '30 % · Maille ou veste' },
      { name: 'Ivoire doux', hex: '#F1EFEA', role: '10 % · Chemise / col' },
    ],
    proportionTip: 'Mélangez trois textures (laine flanelle, coton popeline, cuir mat) pour éviter un rendu plat.',
    occasion: 'Bureau, rendez-vous, quotidien urbain',
  },
  {
    name: 'Marine & Camel',
    base: 'Bleu marine',
    harmony: 'Complémentaire',
    swatches: [
      { name: 'Marine profond', hex: '#1B2A4A', role: '60 % · Costume ou denim brut' },
      { name: 'Camel chaud', hex: '#B58B61', role: '30 % · Manteau ou maille' },
      { name: 'Blanc cassé', hex: '#F4F1EA', role: '10 % · Tee-shirt ou chemise' },
    ],
    proportionTip: 'Le contraste bleu froid et camel chaud flatte presque toutes les carnations. Gardez le haut près du visage clair.',
    occasion: 'Automne/hiver, polyvalent chic-décontracté',
  },
  {
    name: 'Sauge & Sable',
    base: 'Vert sauge',
    harmony: 'Analogique',
    swatches: [
      { name: 'Sable lin', hex: '#CFC6B6', role: '60 % · Pantalon fluide' },
      { name: 'Vert sauge', hex: '#7A8B7A', role: '30 % · Surchemise ou blazer' },
      { name: 'Brun espresso', hex: '#3E322C', role: '10 % · Ceinture & chaussures' },
    ],
    proportionTip: 'Adoptez la règle des tiers (haut court ou rentré + pantalon taille haute fluide).',
    occasion: 'Printemps/été, week-end soigné',
  },
  {
    name: 'Écru & Bordeaux',
    base: 'Écru',
    harmony: 'Neutre + Accent',
    swatches: [
      { name: 'Écru naturel', hex: '#ECE7DC', role: '60 % · Pantalon + maille' },
      { name: 'Noir mat', hex: '#1D1D1C', role: '30 % · Veste structurée' },
      { name: 'Bordeaux encre', hex: '#632630', role: '10 % · Écharpe, sac ou mocassins' },
    ],
    proportionTip: 'Un seul accent bordeaux suffit : la neutralité de la base met la couleur en relief sans bruit.',
    occasion: 'Soirée sobre, mi-saison',
  },
];

/* ------------------ 4. Tech Stack Helper ------------------ */
type ProjectType = 'vitrine' | 'saas' | 'ecommerce' | 'mobile';
type TeamSize = 'solo' | 'equipe';
type DataShape = 'relationnel' | 'temps-reel';

function recommendStack(type: ProjectType, team: TeamSize, data: DataShape) {
  if (type === 'vitrine') {
    return {
      title: 'Site éditorial ou vitrine rapide',
      frontend: 'Astro ou Next.js (génération statique SSG)',
      backend: 'Routes légères sans serveur (formulaire / email)',
      database: 'Aucune base complexe ou CMS headless léger',
      hosting: 'CDN global (Cloudflare Pages, Vercel)',
      security: 'En-têtes CSP, protection anti-spam, zéro secret côté client',
    };
  }
  if (type === 'mobile') {
    return {
      title: 'Application mobile multi-plateforme',
      frontend: team === 'solo' ? 'React Native (Expo) ou Flutter' : 'Kotlin / Swift natif (ou Expo)',
      backend: 'API REST/JSON légère (Node.js ou Go)',
      database: data === 'temps-reel' ? 'Firestore / Supabase Realtime' : 'PostgreSQL managé',
      hosting: 'Conteneur managé + boutiques App Store / Play Store',
      security: 'Jetons courts sécurisés (Keychain/Keystore), règles serveur strictes',
    };
  }
  if (type === 'ecommerce') {
    return {
      title: 'Boutique en ligne fiable',
      frontend: 'Shopify ou Next.js (rendu serveur SSR pour le SEO)',
      backend: 'Paiements via API hébergée (Stripe Checkout)',
      database: 'PostgreSQL pour commandes, stocks et factures (ACID)',
      hosting: 'Plateforme managée avec CDN images automatique',
      security: 'Recalcul des prix 100 % serveur, webhooks signés, zéro donnée carte stockée',
    };
  }
  return {
    title: data === 'temps-reel' ? 'SaaS collaboratif / temps réel' : 'SaaS métier robuste',
    frontend: 'React + TypeScript + Tailwind CSS',
    backend: team === 'solo' ? 'Node.js / Express ou Next.js Full-Stack' : 'API typée modulaire (Node/TS ou Go)',
    database: data === 'temps-reel' ? 'Firestore ou PostgreSQL + WebSockets' : 'PostgreSQL (Drizzle ou Prisma)',
    hosting: 'Cloud Run / Fly.io avec CI/CD automatisé',
    security: 'Contrôle d’accès par rôle côté serveur, requêtes paramétrées, sauvegardes quotidiennes',
  };
}

interface ToolsViewProps {
  onOpenSheets?: () => void;
  onOpenWorkspace?: () => void;
}

export function ToolsView({ onOpenSheets, onOpenWorkspace }: ToolsViewProps = {}) {
  const [activeTab, setActiveTab] = useState<ToolTab>('revenus');

  // Online Income Simulator state (Marketing digital)
  const [incomeCurrency, setIncomeCurrency] = useState<IncomeCurrency>('FCFA');
  const [pricePerSale, setPricePerSale] = useState(10000);
  const [monthlySales, setMonthlySales] = useState(30);
  const [monthlyAdBudget, setMonthlyAdBudget] = useState(40000);
  const [monthlyToolsCost, setMonthlyToolsCost] = useState(10000);
  const [unitCost, setUnitCost] = useState(0);

  const onlineIncome = useMemo(
    () =>
      calculateOnlineIncome({
        pricePerSale,
        monthlySales,
        monthlyAdBudget,
        monthlyToolsCost,
        unitCost,
      }),
    [pricePerSale, monthlySales, monthlyAdBudget, monthlyToolsCost, unitCost],
  );

  const handleIncomeCurrencyChange = (next: IncomeCurrency) => {
    if (next === incomeCurrency) return;
    setIncomeCurrency(next);
    if (next === 'FCFA') {
      setPricePerSale(10000);
      setMonthlySales(30);
      setMonthlyAdBudget(40000);
      setMonthlyToolsCost(10000);
      setUnitCost(0);
    } else {
      setPricePerSale(19);
      setMonthlySales(30);
      setMonthlyAdBudget(60);
      setMonthlyToolsCost(15);
      setUnitCost(0);
    }
  };

  const applyIncomePreset = (preset: 'digital' | 'freelance' | 'boutique') => {
    if (incomeCurrency === 'FCFA') {
      if (preset === 'digital') {
        setPricePerSale(5000);
        setMonthlySales(60);
        setMonthlyAdBudget(30000);
        setMonthlyToolsCost(10000);
        setUnitCost(0);
      } else if (preset === 'freelance') {
        setPricePerSale(50000);
        setMonthlySales(6);
        setMonthlyAdBudget(0);
        setMonthlyToolsCost(15000);
        setUnitCost(0);
      } else {
        setPricePerSale(15000);
        setMonthlySales(40);
        setMonthlyAdBudget(50000);
        setMonthlyToolsCost(10000);
        setUnitCost(7000);
      }
    } else if (preset === 'digital') {
      setPricePerSale(15);
      setMonthlySales(50);
      setMonthlyAdBudget(60);
      setMonthlyToolsCost(15);
      setUnitCost(0);
    } else if (preset === 'freelance') {
      setPricePerSale(250);
      setMonthlySales(6);
      setMonthlyAdBudget(0);
      setMonthlyToolsCost(25);
      setUnitCost(0);
    } else {
      setPricePerSale(35);
      setMonthlySales(40);
      setMonthlyAdBudget(120);
      setMonthlyToolsCost(20);
      setUnitCost(14);
    }
  };

  // Finance Budget 50/30/20 state
  const [currency, setCurrency] = useState<BudgetCurrency>('FCFA');
  const [monthlyIncome, setMonthlyIncome] = useState(250000);
  const [needsPct, setNeedsPct] = useState(50);
  const [wantsPct, setWantsPct] = useState(30);
  const [savingsPct, setSavingsPct] = useState(20);
  const [annualRate, setAnnualRate] = useState(6);
  const [years, setYears] = useState(5);

  const budget = useMemo(
    () => calculateBudgetBreakdown(monthlyIncome, annualRate, years, needsPct, wantsPct, savingsPct),
    [monthlyIncome, annualRate, years, needsPct, wantsPct, savingsPct],
  );

  // Eisenhower Matrix state
  const [tasks, setTasks] = useState<PriorityTask[]>(INITIAL_TASKS);
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskQuadrant, setNewTaskQuadrant] = useState<QuadrantId>('q2');

  const handleCurrencyChange = (next: BudgetCurrency) => {
    if (next === currency) return;
    setCurrency(next);
    setMonthlyIncome(next === 'FCFA' ? 250000 : 1800);
  };

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = newTaskText.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      { id: `${Date.now()}`, text: trimmed, quadrant: newTaskQuadrant, done: false },
      ...prev,
    ]);
    setNewTaskText('');
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Growth Calculator state
  const [visitors, setVisitors] = useState(12000);
  const [convRate, setConvRate] = useState(2.2);
  const [aov, setAov] = useState(65);
  const [ordersPerYear, setOrdersPerYear] = useState(2.4);
  const [grossMargin, setGrossMargin] = useState(65);
  const [adBudget, setAdBudget] = useState(4500);

  const metrics = useMemo(() => {
    const customers = Math.max(1, Math.round(visitors * (convRate / 100)));
    const revenue = customers * aov;
    const cac = adBudget / customers;
    const ltv = aov * ordersPerYear * (grossMargin / 100);
    const ratio = cac > 0 ? ltv / cac : 0;
    const roas = adBudget > 0 ? revenue / adBudget : 0;
    const firstOrderMargin = aov * (grossMargin / 100);
    const paybackMonths = firstOrderMargin > 0 ? (cac / ((ltv / 12) || 1)) : 0;
    return { customers, revenue, cac, ltv, ratio, roas, paybackMonths };
  }, [visitors, convRate, aov, ordersPerYear, grossMargin, adBudget]);

  // Beauty active checker state
  const [activeA, setActiveA] = useState<ActiveName>('Rétinol');
  const [activeB, setActiveB] = useState<ActiveName>('AHA (glycolique)');
  const beautyResult = useMemo(() => checkActiveCompatibility(activeA, activeB), [activeA, activeB]);

  // Fashion palette state
  const [selectedPaletteIdx, setSelectedPaletteIdx] = useState(0);
  const selectedPalette = FASHION_PALETTES[selectedPaletteIdx];

  // Tech stack state
  const [projectType, setProjectType] = useState<ProjectType>('saas');
  const [teamSize, setTeamSize] = useState<TeamSize>('solo');
  const [dataShape, setDataShape] = useState<DataShape>('relationnel');
  const stack = useMemo(() => recommendStack(projectType, teamSize, dataShape), [projectType, teamSize, dataShape]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
      <div className="max-w-2xl space-y-3 mb-10">
        <p className="text-xs tracking-[0.14em] uppercase text-ink-subtle">
          Atelier pratique
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
          Outils de calcul et de diagnostic
        </h1>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          Sept utilitaires simples pour simuler vos revenus en ligne, organiser votre budget, classer vos priorités et lancer vos projets.
        </p>
        {(onOpenSheets || onOpenWorkspace) && (
          <div className="pt-2 flex flex-wrap gap-2.5">
            {onOpenSheets && (
              <button
                type="button"
                onClick={onOpenSheets}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md border border-hairline-strong bg-surface text-ink hover:border-lapis hover:text-lapis transition-colors cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-lapis" aria-hidden="true" />
                Suivi des ventes &amp; Sheets (CSV)
              </button>
            )}
            {onOpenWorkspace && (
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md border border-hairline-strong bg-surface text-ink hover:border-lapis hover:text-lapis transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-lapis" aria-hidden="true" />
                Gmail, Forms, Contacts &amp; Meet
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tool selector tabs */}
      <div
        role="tablist"
        aria-label="Choisir un outil"
        className="flex flex-wrap items-center gap-1 p-1 bg-hairline/60 rounded-lg mb-10 w-fit max-w-full"
      >
        {TOOL_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-surface text-ink shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tool -1: Marketing digital Online Income Simulator */}
      {activeTab === 'revenus' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl font-medium text-ink">
                  Simuler vos revenus en ligne
                </h2>
                <p className="text-xs text-ink-subtle mt-0.5">
                  Calculez combien vous pouvez gagner chaque mois, frais déduits.
                </p>
              </div>
              <div className="inline-flex rounded-md border border-hairline p-0.5 bg-paper">
                {(['FCFA', 'EUR'] as IncomeCurrency[]).map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => handleIncomeCurrencyChange(unit)}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      incomeCurrency === unit
                        ? 'bg-ink text-white'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {unit === 'EUR' ? '€' : 'FCFA'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyIncomePreset('digital')}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-hairline bg-paper text-ink hover:border-lapis hover:text-lapis transition-colors cursor-pointer"
              >
                Produit digital (PDF)
              </button>
              <button
                type="button"
                onClick={() => applyIncomePreset('freelance')}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-hairline bg-paper text-ink hover:border-lapis hover:text-lapis transition-colors cursor-pointer"
              >
                Service freelance
              </button>
              <button
                type="button"
                onClick={() => applyIncomePreset('boutique')}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-hairline bg-paper text-ink hover:border-lapis hover:text-lapis transition-colors cursor-pointer"
              >
                Boutique WhatsApp / IG
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-ink-muted">
                  Prix de vente ({incomeCurrency === 'EUR' ? '€' : 'FCFA'})
                </span>
                <input
                  type="number"
                  min={0}
                  value={pricePerSale}
                  onChange={(e) => setPricePerSale(Number(e.target.value))}
                  className="w-full h-10 px-3 text-sm font-mono bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-ink-muted">
                  Nombre de ventes / mois
                </span>
                <input
                  type="number"
                  min={0}
                  value={monthlySales}
                  onChange={(e) => setMonthlySales(Number(e.target.value))}
                  className="w-full h-10 px-3 text-sm font-mono bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-ink-muted">
                  Budget publicité / mois
                </span>
                <input
                  type="number"
                  min={0}
                  value={monthlyAdBudget}
                  onChange={(e) => setMonthlyAdBudget(Number(e.target.value))}
                  className="w-full h-10 px-3 text-sm font-mono bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-ink-muted">
                  Coût d’un produit (0 si digital)
                </span>
                <input
                  type="number"
                  min={0}
                  value={unitCost}
                  onChange={(e) => setUnitCost(Number(e.target.value))}
                  className="w-full h-10 px-3 text-sm font-mono bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-ink-muted">
                Outils / connexion internet / abonnements par mois
              </span>
              <input
                type="number"
                min={0}
                value={monthlyToolsCost}
                onChange={(e) => setMonthlyToolsCost(Number(e.target.value))}
                className="w-full h-10 px-3 text-sm font-mono bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                  Bénéfice net estimé par mois
                </p>
                <p
                  className={`font-serif text-3xl sm:text-4xl font-medium mt-1 tabular-nums ${
                    onlineIncome.isProfitable ? 'text-[#14532D]' : 'text-[#991B1B]'
                  }`}
                >
                  {formatMoney(onlineIncome.netProfit, incomeCurrency)}
                </p>
                <p className="text-xs text-ink-muted mt-1.5">
                  {onlineIncome.isProfitable
                    ? `Environ ${onlineIncome.profitMarginPct} % de marge réelle conservée après tous vos frais.`
                    : 'Vos dépenses dépassent actuellement vos ventes : augmentez le prix, réduisez la pub ou visez plus de ventes.'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-5 border-t border-hairline">
                <div>
                  <p className="text-xs text-ink-subtle">Ventes totales (CA)</p>
                  <p className="font-mono text-base font-medium text-ink tabular-nums mt-0.5">
                    {formatMoney(onlineIncome.grossRevenue, incomeCurrency)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-subtle">Total des frais</p>
                  <p className="font-mono text-base font-medium text-ink tabular-nums mt-0.5">
                    {formatMoney(onlineIncome.totalCosts, incomeCurrency)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-subtle">Rythme moyen</p>
                  <p className="font-mono text-base font-medium text-ink tabular-nums mt-0.5">
                    {onlineIncome.salesPerDay.toLocaleString('fr-FR')} vente{onlineIncome.salesPerDay > 1 ? 's' : ''} / jour
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-subtle">Minimum pour couvrir les frais</p>
                  <p className="font-mono text-base font-medium text-lapis tabular-nums mt-0.5">
                    {onlineIncome.breakEvenSales} vente{onlineIncome.breakEvenSales > 1 ? 's' : ''} / mois
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-paper border border-hairline rounded-md p-5 flex items-start gap-3">
              <Info className="w-4 h-4 text-lapis shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-ink-muted leading-relaxed">
                Astuce simple : avec un produit digital à faible coût, même <strong className="text-ink font-medium">1 à 2 ventes par jour</strong> suffisent déjà à bâtir un revenu complémentaire sérieux sans stock.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Tool 0: Finance Budget 50/30/20 */}
      {activeTab === 'finance' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-medium text-ink">Votre budget mensuel</h2>
              <div className="inline-flex rounded-md border border-hairline p-0.5 bg-paper">
                {(['FCFA', '€'] as BudgetCurrency[]).map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => handleCurrencyChange(unit)}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      currency === unit
                        ? 'bg-ink text-white'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-baseline text-sm">
                <label className="text-ink-muted font-medium">Revenu net mensuel</label>
                <span className="font-mono text-ink tabular-nums">
                  {formatBudgetAmount(monthlyIncome, currency)}
                </span>
              </div>
              <input
                type="range"
                min={currency === 'FCFA' ? 50000 : 300}
                max={currency === 'FCFA' ? 2000000 : 10000}
                step={currency === 'FCFA' ? 25000 : 100}
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                className="w-full accent-lapis cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-hairline">
              {[
                { label: 'Besoins (%)', value: needsPct, setter: setNeedsPct },
                { label: 'Envies (%)', value: wantsPct, setter: setWantsPct },
                { label: 'Épargne (%)', value: savingsPct, setter: setSavingsPct },
              ].map((item) => (
                <label key={item.label} className="space-y-1.5 block">
                  <span className="text-xs font-medium text-ink-subtle">{item.label}</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={item.value}
                    onChange={(e) => item.setter(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                    className="w-full h-10 px-3 text-sm font-mono bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
                  />
                </label>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-hairline">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <label className="text-ink-muted font-medium">Rendement annuel estimé</label>
                  <span className="font-mono text-ink tabular-nums">{annualRate} %</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={12}
                  step={0.5}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  className="w-full accent-lapis cursor-pointer"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <label className="text-ink-muted font-medium">Horizon d’épargne</label>
                  <span className="font-mono text-ink tabular-nums">{years} an{years > 1 ? 's' : ''}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full accent-lapis cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-6">
            <h2 className="font-serif text-xl font-medium text-ink">Répartition mensuelle</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-hairline">
              <div>
                <p className="text-xs text-ink-subtle">Besoins essentiels</p>
                <p className="font-mono text-xl font-medium text-ink tabular-nums mt-1">
                  {formatBudgetAmount(budget.needs, currency)}
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle">Envies &amp; confort</p>
                <p className="font-mono text-xl font-medium text-ink tabular-nums mt-1">
                  {formatBudgetAmount(budget.wants, currency)}
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle">Épargne / dettes</p>
                <p className="font-mono text-xl font-medium text-lapis tabular-nums mt-1">
                  {formatBudgetAmount(budget.savings, currency)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-hairline">
              <div>
                <p className="text-xs text-ink-subtle">Fonds d’urgence (3 mois)</p>
                <p className="font-mono text-lg font-medium text-ink tabular-nums mt-1">
                  {formatBudgetAmount(budget.emergency3Months, currency)}
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle">Fonds d’urgence (6 mois)</p>
                <p className="font-mono text-lg font-medium text-ink tabular-nums mt-1">
                  {formatBudgetAmount(budget.emergency6Months, currency)}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-ink">
                  Capital projeté sur {years} an{years > 1 ? 's' : ''}
                </span>
                <span className="font-mono text-xl font-semibold text-lapis tabular-nums">
                  {formatBudgetAmount(budget.projectedTotal, currency)}
                </span>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">
                Dont {formatBudgetAmount(budget.projectedContributions, currency)} versés par vous et{' '}
                {formatBudgetAmount(budget.projectedInterest, currency)} d’intérêts composés estimés (à {annualRate} % par an).
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Tool 0b: Eisenhower Priority Matrix */}
      {activeTab === 'priorites' && (
        <section className="space-y-6">
          <form
            onSubmit={handleAddTask}
            className="bg-surface border border-hairline rounded-md p-5 sm:p-6 flex flex-col md:flex-row gap-3"
          >
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="Ajouter une tâche concrète…"
              aria-label="Nouvelle tâche à prioriser"
              className="flex-1 h-11 px-3.5 text-sm bg-paper border border-hairline-strong rounded-md text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none"
            />
            <select
              value={newTaskQuadrant}
              onChange={(e) => setNewTaskQuadrant(e.target.value as QuadrantId)}
              aria-label="Cadran de priorité"
              className="h-11 px-3.5 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none cursor-pointer"
            >
              {QUADRANTS.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.title}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="h-11 px-5 text-sm font-semibold bg-ink text-white rounded-md hover:bg-lapis transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Ajouter
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {QUADRANTS.map((q) => {
              const items = tasks.filter((t) => t.quadrant === q.id);
              return (
                <div
                  key={q.id}
                  className="bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4 min-h-[180px]"
                >
                  <div className="border-b border-hairline pb-3">
                    <h2 className="font-serif text-lg font-medium text-ink">{q.title}</h2>
                    <p className="text-xs text-ink-subtle mt-0.5">
                      {q.subtitle} · {q.hint}
                    </p>
                  </div>

                  {items.length === 0 ? (
                    <p className="text-xs text-ink-subtle py-4">Aucune tâche classée ici.</p>
                  ) : (
                    <ul className="space-y-2.5">
                      {items.map((task) => (
                        <li key={task.id} className="flex items-center justify-between gap-3 text-sm">
                          <button
                            type="button"
                            onClick={() => handleToggleTask(task.id)}
                            className="flex items-center gap-2.5 text-left min-w-0 cursor-pointer"
                          >
                            <span
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                                task.done
                                  ? 'bg-lapis border-lapis text-white'
                                  : 'border-hairline-strong bg-paper'
                              }`}
                            >
                              {task.done && <Check className="w-3 h-3" aria-hidden="true" />}
                            </span>
                            <span className={task.done ? 'line-through text-ink-subtle' : 'text-ink'}>
                              {task.text}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteTask(task.id)}
                            aria-label={`Supprimer "${task.text}"`}
                            className="text-ink-subtle hover:text-[#991B1B] transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Tool 1: Growth Unit Economics */}
      {activeTab === 'croissance' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-6">
            <h2 className="font-serif text-xl font-medium text-ink">Paramètres mensuels</h2>

            {[
              { label: 'Visiteurs mensuels', value: visitors, min: 500, max: 100000, step: 500, unit: '', setter: setVisitors },
              { label: 'Taux de conversion', value: convRate, min: 0.2, max: 10, step: 0.1, unit: ' %', setter: setConvRate },
              { label: 'Panier moyen', value: aov, min: 15, max: 400, step: 5, unit: ' €', setter: setAov },
              { label: 'Commandes / client / an', value: ordersPerYear, min: 1, max: 12, step: 0.2, unit: '×', setter: setOrdersPerYear },
              { label: 'Marge brute', value: grossMargin, min: 15, max: 95, step: 1, unit: ' %', setter: setGrossMargin },
              { label: 'Budget acquisition mensuel', value: adBudget, min: 0, max: 50000, step: 250, unit: ' €', setter: setAdBudget },
            ].map((field) => (
              <div key={field.label} className="space-y-2">
                <div className="flex justify-between items-baseline text-sm">
                  <label className="text-ink-muted font-medium">{field.label}</label>
                  <span className="font-mono text-ink tabular-nums">
                    {field.value.toLocaleString('fr-FR')}
                    {field.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={field.value}
                  onChange={(e) => field.setter(Number(e.target.value))}
                  className="w-full accent-lapis cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-6">
              <h2 className="font-serif text-xl font-medium text-ink">Résultats estimés</h2>

              <div className="grid grid-cols-2 gap-x-6 gap-y-6 pb-6 border-b border-hairline">
                <div>
                  <p className="text-xs text-ink-subtle">Nouveaux clients / mois</p>
                  <p className="font-mono text-2xl font-medium text-ink tabular-nums mt-1">
                    {metrics.customers.toLocaleString('fr-FR')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-subtle">CA mensuel estimé</p>
                  <p className="font-mono text-2xl font-medium text-ink tabular-nums mt-1">
                    {Math.round(metrics.revenue).toLocaleString('fr-FR')} €
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-subtle">CAC (coût d’acquisition)</p>
                  <p className="font-mono text-2xl font-medium text-ink tabular-nums mt-1">
                    {metrics.cac.toFixed(1)} €
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-subtle">LTV brute sur 12 mois</p>
                  <p className="font-mono text-2xl font-medium text-ink tabular-nums mt-1">
                    {metrics.ltv.toFixed(1)} €
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-subtle">ROAS (1re commande)</p>
                  <p className="font-mono text-2xl font-medium text-ink tabular-nums mt-1">
                    {adBudget > 0 ? `${metrics.roas.toFixed(2)}×` : '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-subtle">Délai de récupération</p>
                  <p className="font-mono text-2xl font-medium text-ink tabular-nums mt-1">
                    {adBudget > 0 ? `${metrics.paybackMonths.toFixed(1)} mois` : '—'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-ink">Ratio LTV : CAC</span>
                  <span className="font-mono text-lg font-medium text-lapis tabular-nums">
                    {adBudget > 0 ? `${metrics.ratio.toFixed(2)} : 1` : 'Organique'}
                  </span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {adBudget === 0
                    ? 'Sans dépense publicitaire directe, chaque vente alimente intégralement votre marge brute.'
                    : metrics.ratio < 1.5
                    ? 'Attention — Modèle non rentable : le coût d’acquisition absorbe la quasi-totalité de la marge annuelle. Travaillez d’abord la conversion, le prix ou la fréquence de réachat.'
                    : metrics.ratio < 3
                    ? 'Équilibre fragile : le modèle est viable mais sensible aux hausses de coûts publicitaires. Optimisez la rétention pour sécuriser le ratio 3:1.'
                    : 'Moteur sain : ce ratio supérieur à 3:1 permet de réinvestir durablement tout en préservant la trésorerie.'}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tool 2: Skincare Actives Compatibility */}
      {activeTab === 'beaute' && (
        <section className="max-w-3xl bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-8">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-ink">
              Vérificateur d’association d’actifs
            </h2>
            <p className="text-sm text-ink-muted">
              Sélectionnez deux ingrédients pour connaître leur compatibilité et le moment d’application recommandé.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="space-y-2 block">
              <span className="text-xs font-semibold text-ink-subtle uppercase tracking-wider">
                Premier actif
              </span>
              <select
                value={activeA}
                onChange={(e) => setActiveA(e.target.value as ActiveName)}
                className="w-full h-11 px-3.5 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none cursor-pointer"
              >
                {ACTIVES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-2 block">
              <span className="text-xs font-semibold text-ink-subtle uppercase tracking-wider">
                Second actif
              </span>
              <select
                value={activeB}
                onChange={(e) => setActiveB(e.target.value as ActiveName)}
                className="w-full h-11 px-3.5 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none cursor-pointer"
              >
                {ACTIVES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="pt-6 border-t border-hairline space-y-4">
            <div className="flex items-center gap-2.5">
              {beautyResult.status === 'compatible' && (
                <CheckCircle2 className="w-5 h-5 text-[#14532D] shrink-0" aria-hidden="true" />
              )}
              {beautyResult.status === 'caution' && (
                <Info className="w-5 h-5 text-[#92400E] shrink-0" aria-hidden="true" />
              )}
              {beautyResult.status === 'avoid' && (
                <AlertTriangle className="w-5 h-5 text-[#991B1B] shrink-0" aria-hidden="true" />
              )}
              <span
                className={`text-base font-semibold ${
                  beautyResult.status === 'compatible'
                    ? 'text-[#14532D]'
                    : beautyResult.status === 'caution'
                    ? 'text-[#92400E]'
                    : 'text-[#991B1B]'
                }`}
              >
                {beautyResult.label}
              </span>
            </div>

            <p className="text-sm font-medium text-ink">
              Rythme conseillé : <span className="text-ink-muted font-normal">{beautyResult.timing}</span>
            </p>
            <p className="text-sm text-ink-muted leading-relaxed">{beautyResult.reason}</p>
          </div>
        </section>
      )}

      {/* Tool 3: Fashion Color Harmonies */}
      {activeTab === 'mode' && (
        <section className="space-y-8">
          <div className="flex flex-wrap gap-2">
            {FASHION_PALETTES.map((palette, idx) => (
              <button
                key={palette.name}
                type="button"
                onClick={() => setSelectedPaletteIdx(idx)}
                className={`px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedPaletteIdx === idx
                    ? 'bg-ink text-white border-ink'
                    : 'bg-surface text-ink-muted border-hairline hover:border-ink hover:text-ink'
                }`}
              >
                {palette.name}
              </button>
            ))}
          </div>

          <div className="bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline pb-5">
              <div>
                <p className="text-xs text-ink-subtle">
                  {selectedPalette.harmony} · Base {selectedPalette.base}
                </p>
                <h2 className="font-serif text-2xl font-medium text-ink mt-1">
                  {selectedPalette.name}
                </h2>
              </div>
              <p className="text-xs text-ink-muted">{selectedPalette.occasion}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {selectedPalette.swatches.map((swatch) => (
                <div key={swatch.name} className="space-y-3">
                  <div
                    className="h-28 w-full rounded-md border border-black/10"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-ink">{swatch.name}</p>
                      <span className="font-mono text-xs text-ink-subtle">{swatch.hex}</span>
                    </div>
                    <p className="text-xs text-ink-muted mt-1">{swatch.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-sm text-ink-muted leading-relaxed pt-5 border-t border-hairline">
              <strong className="font-semibold text-ink">Conseil proportion & texture :</strong>{' '}
              {selectedPalette.proportionTip}
            </p>
          </div>
        </section>
      )}

      {/* Tool 4: Tech Stack Advisor */}
      {activeTab === 'informatique' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-surface border border-hairline rounded-md p-6 sm:p-7 space-y-6">
            <h2 className="font-serif text-xl font-medium text-ink">Vos contraintes projet</h2>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Type d’application
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['vitrine', 'Site vitrine'],
                    ['saas', 'Application SaaS'],
                    ['ecommerce', 'E-commerce'],
                    ['mobile', 'App mobile'],
                  ] as [ProjectType, string][]
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setProjectType(value)}
                    className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      projectType === value
                        ? 'bg-lapis text-white border-lapis'
                        : 'bg-paper text-ink-muted border-hairline hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Taille d’équipe
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['solo', 'Solo / Petite'],
                    ['equipe', 'Équipe structurée'],
                  ] as [TeamSize, string][]
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setTeamSize(value)}
                    className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      teamSize === value
                        ? 'bg-lapis text-white border-lapis'
                        : 'bg-paper text-ink-muted border-hairline hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Nature des données
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['relationnel', 'Relationnelles (SQL)'],
                    ['temps-reel', 'Temps réel / Sync'],
                  ] as [DataShape, string][]
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setDataShape(value)}
                    className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      dataShape === value
                        ? 'bg-lapis text-white border-lapis'
                        : 'bg-paper text-ink-muted border-hairline hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs text-ink-subtle">Architecture recommandée</p>
              <h2 className="font-serif text-2xl font-medium text-ink mt-1">{stack.title}</h2>
            </div>

            <dl className="divide-y divide-hairline border-t border-b border-hairline text-sm">
              {[
                ['Interface (Frontend)', stack.frontend],
                ['Serveur & API', stack.backend],
                ['Stockage de données', stack.database],
                ['Hébergement & livraison', stack.hosting],
                ['Priorité sécurité', stack.security],
              ].map(([label, value]) => (
                <div key={label} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-medium text-ink">{label}</dt>
                  <dd className="sm:col-span-8 text-ink-muted leading-relaxed">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}
    </div>
  );
}
