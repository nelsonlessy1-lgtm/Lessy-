import {
  CheckCircle2,
  Download,
  Plus,
  Search,
  Table2,
  Trash2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  SALE_CHANNELS,
  buildSalesCsv,
  calculateSaleTotals,
  computeSaleProfit,
  computeSaleRevenue,
  formatSaleAmount,
  nextSaleStatus,
  sanitizeSaleRecord,
  type SaleCurrency,
  type SaleRecord,
  type SaleStatus,
} from '../utils/salesTracker';

const SALES_STORAGE_KEY = 'lessy_sales_tracker_v1';

function loadSales(): SaleRecord[] {
  try {
    const raw = window.localStorage.getItem(SALES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(sanitizeSaleRecord)
      .filter((item): item is SaleRecord => item !== null);
  } catch {
    return [];
  }
}

function getStatusClass(status: SaleStatus): string {
  if (status === 'Payé') {
    return 'bg-[#14532D]/10 text-[#14532D] border-[#14532D]/20';
  }
  if (status === 'Livré') {
    return 'bg-lapis-soft text-lapis border-lapis/20';
  }
  return 'bg-[#92400E]/10 text-[#92400E] border-[#92400E]/20';
}

export function SalesTrackerPanel() {
  const [sales, setSales] = useState<SaleRecord[]>(loadSales);
  const [currency, setCurrency] = useState<SaleCurrency>(() => sales[0]?.currency ?? 'FCFA');
  const [filterStatus, setFilterStatus] = useState<'all' | SaleStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Add-sale form fields
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [client, setClient] = useState('');
  const [product, setProduct] = useState('');
  const [channel, setChannel] = useState<string>('WhatsApp');
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(5000);
  const [unitCost, setUnitCost] = useState(0);
  const [status, setStatus] = useState<SaleStatus>('Payé');

  useEffect(() => {
    try {
      window.localStorage.setItem(SALES_STORAGE_KEY, JSON.stringify(sales));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [sales]);

  const currencySales = useMemo(
    () => sales.filter((item) => item.currency === currency),
    [sales, currency],
  );

  const totals = useMemo(() => calculateSaleTotals(currencySales), [currencySales]);

  const visibleSales = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return sales.filter((sale) => {
      if (filterStatus !== 'all' && sale.status !== filterStatus) return false;
      if (!q) return true;
      return (
        sale.client.toLowerCase().includes(q) ||
        sale.product.toLowerCase().includes(q) ||
        sale.channel.toLowerCase().includes(q) ||
        sale.date.includes(q)
      );
    });
  }, [sales, filterStatus, searchTerm]);

  const handleCurrencySwitch = (next: SaleCurrency) => {
    setCurrency(next);
    if (next === 'EUR' && unitPrice >= 500) {
      setUnitPrice(15);
      setUnitCost(0);
    } else if (next === 'FCFA' && unitPrice < 500) {
      setUnitPrice(5000);
      setUnitCost(0);
    }
  };

  const handleAddSale = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFeedback(null);

    const cleanProduct = product.trim();
    if (!cleanProduct) {
      setFormError('Indiquez le nom du produit ou du service vendu.');
      return;
    }

    const record: SaleRecord = {
      id: `sale_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      date: date || new Date().toISOString().slice(0, 10),
      client: client.trim() || 'Client',
      product: cleanProduct,
      channel,
      quantity: Math.max(1, Math.round(Number(quantity) || 1)),
      unitPrice: Math.max(0, Number(unitPrice) || 0),
      unitCost: Math.max(0, Number(unitCost) || 0),
      currency,
      status,
    };

    setSales((prev) => [record, ...prev]);
    setClient('');
    setProduct('');
    setQuantity(1);
    setFeedback(`Vente « ${record.product} » ajoutée et enregistrée sur votre appareil.`);
  };

  const handleCycleStatus = (id: string) => {
    setSales((prev) =>
      prev.map((sale) =>
        sale.id === id ? { ...sale, status: nextSaleStatus(sale.status) } : sale,
      ),
    );
  };

  const handleDeleteSale = (id: string) => {
    setSales((prev) => prev.filter((sale) => sale.id !== id));
    setConfirmDeleteId(null);
    setFeedback('Vente supprimée.');
  };

  const handleExportCsv = () => {
    if (sales.length === 0) {
      setFormError('Ajoutez au moins une vente avant d’exporter le fichier CSV.');
      return;
    }
    setFormError(null);
    const csv = buildSalesCsv(sales);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `lessy-suivi-ventes-${stamp}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback(
      'Fichier CSV téléchargé ! Vous pouvez l’ouvrir directement dans Google Sheets (Fichier → Importer) ou Excel.',
    );
  };

  return (
    <div className="space-y-8">
      {/* Summary bar + export CTA */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-surface border border-hairline rounded-md p-5 sm:p-6">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-lapis">
            Fonctionne sans connexion Google
          </p>
          <p className="text-sm text-ink-muted">
            Vos ventes sont sauvegardées automatiquement sur cet appareil. Exportez-les en 1 clic
            pour les ouvrir dans <strong className="font-medium text-ink">Google Sheets</strong> ou{' '}
            <strong className="font-medium text-ink">Excel</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="inline-flex rounded-md border border-hairline p-0.5 bg-paper">
            {(['FCFA', 'EUR'] as SaleCurrency[]).map((unit) => (
              <button
                key={unit}
                type="button"
                onClick={() => handleCurrencySwitch(unit)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  currency === unit ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {unit === 'EUR' ? '€' : 'FCFA'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 h-10 px-4 text-xs font-semibold rounded-md bg-lapis text-white hover:bg-lapis-hover transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Exporter CSV (Google Sheets / Excel)
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-surface border border-hairline rounded-md p-4 sm:p-5 space-y-1 min-w-0">
          <p className="text-xs text-ink-subtle">Chiffre d’affaires ({currency === 'EUR' ? '€' : 'FCFA'})</p>
          <p className="font-serif text-lg sm:text-2xl lg:text-3xl font-medium text-ink tabular-nums">
            {formatSaleAmount(totals.revenue, currency)}
          </p>
        </div>
        <div className="bg-surface border border-hairline rounded-md p-4 sm:p-5 space-y-1 min-w-0">
          <p className="text-xs text-ink-subtle">Bénéfice net estimé</p>
          <p
            className={`font-serif text-lg sm:text-2xl lg:text-3xl font-medium tabular-nums ${
              totals.netProfit >= 0 ? 'text-[#14532D]' : 'text-[#991B1B]'
            }`}
          >
            {formatSaleAmount(totals.netProfit, currency)}
          </p>
        </div>
        <div className="bg-surface border border-hairline rounded-md p-4 sm:p-5 space-y-1 min-w-0">
          <p className="text-xs text-ink-subtle">Payées / Livrées</p>
          <p className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium text-ink tabular-nums">
            {totals.paidCount + totals.deliveredCount}
          </p>
        </div>
        <div className="bg-surface border border-hairline rounded-md p-4 sm:p-5 space-y-1 min-w-0">
          <p className="text-xs text-ink-subtle">En attente</p>
          <p className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium text-[#92400E] tabular-nums">
            {totals.pendingCount}
          </p>
        </div>
      </div>

      {feedback && (
        <p className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[#14532D] bg-[#14532D]/5 border border-[#14532D]/20 rounded-md px-4 py-3">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{feedback}</span>
        </p>
      )}

      {formError && (
        <p
          role="alert"
          className="text-xs sm:text-sm text-[#991B1B] bg-[#991B1B]/5 border border-[#991B1B]/20 rounded-md px-4 py-3"
        >
          {formError}
        </p>
      )}

      {/* Main grid: form + table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleAddSale}
          className="lg:col-span-4 min-w-0 bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4"
        >
          <h2 className="font-serif text-xl font-medium text-ink">Enregistrer une vente</h2>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-ink-muted">Produit ou service *</span>
            <input
              type="text"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder="Ex : Guide PDF, sac, coaching…"
              className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-ink-muted">Nom du client</span>
            <input
              type="text"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="Ex : Aminata Diallo"
              className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-10 px-2.5 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">Canal</span>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="w-full h-10 px-2.5 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none cursor-pointer"
              >
                {SALE_CHANNELS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">Qté</span>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                className="w-full h-10 px-2.5 text-sm font-mono bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">
                Prix ({currency === 'EUR' ? '€' : 'F'})
              </span>
              <input
                type="number"
                min={0}
                value={unitPrice}
                onChange={(e) => setUnitPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full h-10 px-2.5 text-sm font-mono bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-muted">
                Coût ({currency === 'EUR' ? '€' : 'F'})
              </span>
              <input
                type="number"
                min={0}
                value={unitCost}
                onChange={(e) => setUnitCost(Math.max(0, Number(e.target.value) || 0))}
                className="w-full h-10 px-2.5 text-sm font-mono bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-ink-muted">Statut</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as SaleStatus)}
              className="w-full h-10 px-3 text-sm bg-paper border border-hairline-strong rounded-md text-ink focus:border-lapis focus:outline-none cursor-pointer"
            >
              <option value="Payé">Payé</option>
              <option value="En attente">En attente</option>
              <option value="Livré">Livré</option>
            </select>
          </label>

          <button
            type="submit"
            className="w-full h-10 px-4 rounded-md bg-ink text-white hover:bg-lapis transition-colors text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Ajouter cette vente
          </button>
        </form>

        <section className="lg:col-span-8 min-w-0 bg-surface border border-hairline rounded-md p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-medium text-ink">
              Historique des ventes ({visibleSales.length})
            </h2>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 'Payé', 'En attente', 'Livré'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFilterStatus(st)}
                  className={`px-3 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    filterStatus === st
                      ? 'bg-ink text-white border-ink'
                      : 'bg-paper text-ink-muted border-hairline hover:text-ink'
                  }`}
                >
                  {st === 'all' ? 'Toutes' : st}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <Search
              className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher un client, produit ou canal…"
              className="w-full h-9 pl-9 pr-3 text-sm bg-paper border border-hairline rounded-md text-ink focus:border-lapis focus:outline-none"
            />
          </div>

          {visibleSales.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-2.5">
              <Table2 className="w-8 h-8 text-ink-subtle mx-auto" aria-hidden="true" />
              <p className="font-serif text-lg text-ink">
                {sales.length === 0
                  ? 'Aucune vente enregistrée pour le moment'
                  : 'Aucune vente ne correspond à ce filtre'}
              </p>
              <p className="text-xs text-ink-muted max-w-md mx-auto leading-relaxed">
                Utilisez le formulaire à gauche pour noter votre première commande. Vous pourrez
                ensuite exporter tout votre tableau vers Google Sheets ou Excel en un clic.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto border border-hairline rounded-md">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-paper border-b border-hairline">
                    <th className="py-3 px-3.5 text-xs font-semibold text-ink whitespace-nowrap">
                      Date
                    </th>
                    <th className="py-3 px-3.5 text-xs font-semibold text-ink whitespace-nowrap">
                      Client / Produit
                    </th>
                    <th className="py-3 px-3.5 text-xs font-semibold text-ink whitespace-nowrap">
                      Total
                    </th>
                    <th className="py-3 px-3.5 text-xs font-semibold text-ink whitespace-nowrap">
                      Bénéfice
                    </th>
                    <th className="py-3 px-3.5 text-xs font-semibold text-ink whitespace-nowrap">
                      Statut
                    </th>
                    <th className="py-3 px-3 text-xs font-semibold text-ink whitespace-nowrap text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {visibleSales.map((sale) => {
                    const revenue = computeSaleRevenue(sale);
                    const profit = computeSaleProfit(sale);
                    return (
                      <tr key={sale.id} className="hover:bg-paper/60">
                        <td className="py-3 px-3.5 text-xs text-ink-subtle font-mono whitespace-nowrap">
                          {sale.date}
                        </td>
                        <td className="py-3 px-3.5">
                          <p className="text-sm font-medium text-ink">{sale.product}</p>
                          <p className="text-xs text-ink-subtle">
                            {sale.client} · {sale.channel} · ×{sale.quantity}
                          </p>
                        </td>
                        <td className="py-3 px-3.5 text-xs sm:text-sm font-mono text-ink whitespace-nowrap tabular-nums">
                          {formatSaleAmount(revenue, sale.currency)}
                        </td>
                        <td
                          className={`py-3 px-3.5 text-xs sm:text-sm font-mono whitespace-nowrap tabular-nums ${
                            profit >= 0 ? 'text-[#14532D]' : 'text-[#991B1B]'
                          }`}
                        >
                          {formatSaleAmount(profit, sale.currency)}
                        </td>
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleCycleStatus(sale.id)}
                            title="Cliquer pour changer le statut"
                            className={`px-2.5 py-1 text-[11px] font-semibold rounded border cursor-pointer transition-opacity hover:opacity-80 ${getStatusClass(
                              sale.status,
                            )}`}
                          >
                            {sale.status}
                          </button>
                        </td>
                        <td className="py-3 px-3 text-right whitespace-nowrap">
                          {confirmDeleteId === sale.id ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeleteSale(sale.id)}
                                className="px-2 py-1 text-[11px] font-semibold rounded bg-[#991B1B] text-white cursor-pointer"
                              >
                                Supprimer
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2 py-1 text-[11px] font-medium rounded border border-hairline-strong text-ink-muted cursor-pointer"
                              >
                                Annuler
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(sale.id)}
                              aria-label={`Supprimer la vente ${sale.product}`}
                              className="text-ink-subtle hover:text-[#991B1B] transition-colors p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
